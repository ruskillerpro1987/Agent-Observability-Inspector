//! Тесты шага 5.2-A (телеметрия модели). Написаны tester по docs/tasks/step_5.2_tz.md (раздел 4).
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::{AtomicU32, Ordering};

use antigravity_inspector_lib::domain::{RawExecutorMetadataRow, RawGenMetadataRow};
use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::telemetry::{
    build_session_telemetry, decode_executor_row, decode_generator_row, ContextEvent,
    ContextWindow, ExecutionRun, ModelCall, ModelIdentity, ModelSummary, SessionTelemetry,
    TokenUsage,
};
use antigravity_inspector_lib::interfaces::{
    load_session_details_from_roots, open_session_db_from_path,
};
use serde_json::Value;

const AOI_DUMP_BIN: &str = env!("CARGO_BIN_EXE_aoi_dump");

fn repo_root() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("CARGO_MANIFEST_DIR parent")
        .to_path_buf()
}

fn load_telemetry_fixture() -> Value {
    let path = repo_root()
        .join("tests")
        .join("fixtures")
        .join("telemetry")
        .join("telemetry_rows.json");
    let raw = fs::read_to_string(&path).unwrap_or_else(|e| panic!("read {}: {e}", path.display()));
    serde_json::from_str(&raw).unwrap_or_else(|e| panic!("parse {}: {e}", path.display()))
}

fn decode_hex(hex: &str) -> Vec<u8> {
    assert_eq!(hex.len() % 2, 0, "hex length must be even");
    (0..hex.len())
        .step_by(2)
        .map(|i| u8::from_str_radix(&hex[i..i + 2], 16).expect("valid hex byte"))
        .collect()
}

fn expected_label(
    display_name: Option<&str>,
    response_model: Option<&str>,
    model_enum: Option<i64>,
) -> String {
    if let Some(d) = display_name.filter(|s| !s.is_empty()) {
        return d.to_string();
    }
    if let Some(r) = response_model.filter(|s| !s.is_empty()) {
        return r.to_string();
    }
    if let Some(e) = model_enum {
        return format!("unknown model (enum {e})");
    }
    "unknown model".to_string()
}

fn expected_usage(v: &Value) -> TokenUsage {
    TokenUsage {
        input_tokens: v["input_tokens"].as_u64().unwrap(),
        output_tokens: v["output_tokens"].as_u64().unwrap(),
        cache_read_tokens: v["cache_read_tokens"].as_u64().unwrap(),
        cache_write_tokens: v["cache_write_tokens"].as_u64().unwrap(),
        thinking_output_tokens: v["thinking_output_tokens"].as_u64().unwrap(),
        response_output_tokens: v["response_output_tokens"].as_u64().unwrap(),
    }
}

fn expected_call_from_fixture(row: &Value) -> ModelCall {
    let idx = row["origin"]["gen_metadata_idx"].as_i64().unwrap();
    let exp = &row["expected"];
    let display_name = exp["display_name"].as_str().map(str::to_string);
    let response_model = exp["response_model"].as_str().map(str::to_string);
    let model_enum = exp["model_enum"].as_i64();
    let label = expected_label(
        display_name.as_deref(),
        response_model.as_deref(),
        model_enum,
    );

    let step_indices = exp["step_indices"]
        .as_array()
        .unwrap()
        .iter()
        .map(|x| x.as_u64().unwrap() as u32)
        .collect();

    let usage = if exp["usage"].is_null() {
        None
    } else {
        Some(expected_usage(&exp["usage"]))
    };

    let context = if exp["context"].is_null() {
        None
    } else {
        let c = &exp["context"];
        Some(ContextWindow {
            estimated_tokens_used: c["estimated_tokens_used"].as_i64().unwrap(),
            max_context_tokens: c["max_context_tokens"].as_i64().unwrap(),
            truncation_reason: c["truncation_reason"].as_i64().unwrap(),
        })
    };

    ModelCall {
        gen_idx: idx,
        step_indices,
        model: ModelIdentity {
            display_name,
            response_model,
            model_enum,
            label,
        },
        usage,
        context,
        time_to_first_token_ms: exp["time_to_first_token_ms"].as_u64(),
        streaming_duration_ms: exp["streaming_duration_ms"].as_u64(),
        retries: exp["retries"].as_u64().unwrap() as u32,
        error: exp["error"].as_str().map(str::to_string),
    }
}

fn enum_map(fixture: &Value) -> BTreeMap<i64, String> {
    fixture["enums"]["termination_reason"]
        .as_object()
        .unwrap()
        .iter()
        .map(|(k, v)| (k.parse::<i64>().unwrap(), v.as_str().unwrap().to_string()))
        .collect()
}

// ---------- Вспомогательный кодировщик protobuf для синтетических тестов ----------

fn push_varint(out: &mut Vec<u8>, mut v: u64) {
    loop {
        let byte = (v & 0x7F) as u8;
        v >>= 7;
        if v == 0 {
            out.push(byte);
            break;
        } else {
            out.push(byte | 0x80);
        }
    }
}

fn push_tag(out: &mut Vec<u8>, field: u32, wire_type: u8) {
    push_varint(out, ((field as u64) << 3) | (wire_type as u64));
}

fn pb_varint(field: u32, v: u64) -> Vec<u8> {
    let mut out = Vec::new();
    push_tag(&mut out, field, 0);
    push_varint(&mut out, v);
    out
}

fn pb_bytes(field: u32, data: &[u8]) -> Vec<u8> {
    let mut out = Vec::new();
    push_tag(&mut out, field, 2);
    push_varint(&mut out, data.len() as u64);
    out.extend_from_slice(data);
    out
}

static TEMP_COUNTER: AtomicU32 = AtomicU32::new(0);

struct TempDir(PathBuf);

impl TempDir {
    fn new(tag: &str) -> Self {
        let n = TEMP_COUNTER.fetch_add(1, Ordering::SeqCst);
        let dir = std::env::temp_dir().join(format!(
            "agi_telemetry_test_{}_{}_{}",
            std::process::id(),
            tag,
            n
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).expect("mkdir");
        TempDir(dir)
    }
}

impl Drop for TempDir {
    fn drop(&mut self) {
        let _ = fs::remove_dir_all(&self.0);
    }
}

// ---------- 1. Реальные строки фикстур ----------

#[test]
fn t1_fixture_gen_metadata_rows_match_expected() {
    let fixture = load_telemetry_fixture();
    let rows = fixture["gen_metadata"].as_array().unwrap();
    assert_eq!(rows.len(), 7);

    for (pos, row) in rows.iter().enumerate() {
        let bytes = decode_hex(row["hex"].as_str().unwrap());
        let expected = expected_call_from_fixture(row);
        let actual = decode_generator_row(expected.gen_idx, Some(&bytes))
            .unwrap_or_else(|e| panic!("gen_metadata[{pos}] decode failed: {e}"));
        assert_eq!(actual, expected, "gen_metadata[{pos}] mismatch");
    }
}

#[test]
fn t2_fixture_executor_metadata_rows_match_expected() {
    let fixture = load_telemetry_fixture();
    let enums = enum_map(&fixture);
    let rows = fixture["executor_metadata"].as_array().unwrap();
    assert_eq!(rows.len(), 3);

    for (pos, row) in rows.iter().enumerate() {
        let idx = row["origin"]["executor_metadata_idx"].as_i64().unwrap();
        let bytes = decode_hex(row["hex"].as_str().unwrap());
        let exp = &row["expected"];
        let reason = exp["termination_reason"].as_i64().unwrap();
        let expected = ExecutionRun {
            exec_idx: idx,
            termination_reason: reason,
            termination_name: enums
                .get(&reason)
                .cloned()
                .unwrap_or_else(|| format!("UNKNOWN({reason})")),
            generator_invocations: exp["generator_invocations"].as_i64().unwrap(),
            last_step_idx: exp["last_step_idx"].as_i64().unwrap(),
            execution_error: exp["execution_error"].as_str().map(str::to_string),
        };
        let actual = decode_executor_row(idx, Some(&bytes))
            .unwrap_or_else(|e| panic!("executor_metadata[{pos}] decode failed: {e}"));
        assert_eq!(actual, expected, "executor_metadata[{pos}] mismatch");
    }
}

// ---------- 2. step_indices: упакованные и по одному ----------

#[test]
fn t3_step_indices_packed_and_unpacked() {
    // SYNTHETIC-FIXTURE: проверка packed (wire type 2) и unpacked repeated (wire type 0) step_indices и границ varint, спецификация: docs/tasks/step_5.2_tz.md п.0 и п.4
    let chat_model = pb_varint(3, 1525);

    // Unpacked repeated varints: field 2 wire type 0, включая значения >= 128
    let mut unpacked_row = pb_bytes(1, &chat_model);
    unpacked_row.extend(pb_varint(2, 5));
    unpacked_row.extend(pb_varint(2, 9));
    unpacked_row.extend(pb_varint(2, 128));
    unpacked_row.extend(pb_varint(2, 300));
    let call_unpacked = decode_generator_row(10, Some(&unpacked_row)).unwrap();
    assert_eq!(call_unpacked.step_indices, vec![5, 9, 128, 300]);

    // Packed repeated varints: field 2 wire type 2
    let mut packed_payload = Vec::new();
    for v in [0u64, 7, 129, 1024] {
        push_varint(&mut packed_payload, v);
    }
    let mut packed_row = pb_bytes(1, &chat_model);
    packed_row.extend(pb_bytes(2, &packed_payload));
    let call_packed = decode_generator_row(11, Some(&packed_row)).unwrap();
    assert_eq!(call_packed.step_indices, vec![0, 7, 129, 1024]);

    // Отсутствие поля 2 -> пустой вектор
    let empty_steps_row = pb_bytes(1, &chat_model);
    let call_empty = decode_generator_row(12, Some(&empty_steps_row)).unwrap();
    assert!(call_empty.step_indices.is_empty());
}

// ---------- 3. Длительность: seconds-only, nanos-only, отсутствующая ----------

#[test]
fn t4_duration_seconds_only_and_nanos_only_and_absent() {
    // SYNTHETIC-FIXTURE: проверка расчёта Google Duration (seconds-only, nanos-only, mixed, absent), спецификация: docs/tasks/step_5.2_tz.md п.0 и п.1.3.2
    let mut chat_model = pb_varint(3, 1318);
    // field 11 (time_to_first_token): только seconds = 3 -> 3000 ms
    let dur_sec_only = pb_varint(1, 3);
    chat_model.extend(pb_bytes(11, &dur_sec_only));
    // field 12 (streaming_duration): только nanos = 456_789_000 -> 456 ms (целочисленно)
    let dur_nanos_only = pb_varint(2, 456_789_000);
    chat_model.extend(pb_bytes(12, &dur_nanos_only));

    let row = pb_bytes(1, &chat_model);
    let call = decode_generator_row(0, Some(&row)).unwrap();
    assert_eq!(call.time_to_first_token_ms, Some(3000));
    assert_eq!(call.streaming_duration_ms, Some(456));

    // Оба поля Duration отсутствуют -> None
    let bare = pb_bytes(1, &pb_varint(3, 1318));
    let call_none = decode_generator_row(1, Some(&bare)).unwrap();
    assert_eq!(call_none.time_to_first_token_ms, None);
    assert_eq!(call_none.streaming_duration_ms, None);
}

// ---------- 4. Правила label (4 случая) ----------

#[test]
fn t5_model_identity_label_all_four_cases() {
    // SYNTHETIC-FIXTURE: проверка всех 4 правил ModelIdentity.label без угадывания модели, спецификация: docs/tasks/step_5.2_tz.md п.1.3.1
    // Случай 1: display_name непустое побеждает response_model и model_enum
    let mut cm1 = pb_varint(3, 1525);
    cm1.extend(pb_bytes(19, b"gemini-4-hydrogen"));
    cm1.extend(pb_bytes(21, b"Gemini 4 Hydrogen (High)"));
    let c1 = decode_generator_row(1, Some(&pb_bytes(1, &cm1))).unwrap();
    assert_eq!(c1.model.label, "Gemini 4 Hydrogen (High)");

    // Случай 2: display_name отсутствует (или пустое) -> response_model
    let mut cm2 = pb_varint(3, 1318);
    cm2.extend(pb_bytes(19, b"gemini-3.8-flash-n"));
    let c2 = decode_generator_row(2, Some(&pb_bytes(1, &cm2))).unwrap();
    assert_eq!(c2.model.display_name, None);
    assert_eq!(c2.model.label, "gemini-3.8-flash-n");

    let mut cm2_empty = pb_varint(3, 1318);
    cm2_empty.extend(pb_bytes(19, b"gemini-3.8-flash-n"));
    cm2_empty.extend(pb_bytes(21, b""));
    let c2_empty = decode_generator_row(20, Some(&pb_bytes(1, &cm2_empty))).unwrap();
    assert_eq!(c2_empty.model.label, "gemini-3.8-flash-n");

    // Случай 3: нет display_name и response_model (или пустое) -> unknown model (enum N)
    let cm3 = pb_varint(3, 1525);
    let c3 = decode_generator_row(3, Some(&pb_bytes(1, &cm3))).unwrap();
    assert_eq!(c3.model.label, "unknown model (enum 1525)");

    let mut cm3_empty = pb_varint(3, 1525);
    cm3_empty.extend(pb_bytes(19, b""));
    let c3_empty = decode_generator_row(30, Some(&pb_bytes(1, &cm3_empty))).unwrap();
    assert_eq!(c3_empty.model.label, "unknown model (enum 1525)");

    // Случай 4: нет display_name, response_model и model_enum -> unknown model
    let cm4: Vec<u8> = Vec::new();
    let c4 = decode_generator_row(4, Some(&pb_bytes(1, &cm4))).unwrap();
    assert_eq!(c4.model.model_enum, None);
    assert_eq!(c4.model.label, "unknown model");
}

// ---------- 5. 5 случаев undecoded (п.1.3.3), соседние строки разобраны ----------

#[test]
fn t6_undecoded_all_five_cases_preserve_neighboring_rows() {
    // SYNTHETIC-FIXTURE: проверка 5 случаев undecoded (NULL, битый protobuf, отсутствие поля 1 в gen_metadata, неверный wire type, ошибка в executor_metadata), спецификация: docs/tasks/step_5.2_tz.md п.1.3.3
    let fixture = load_telemetry_fixture();
    let valid_gen_a = decode_hex(fixture["gen_metadata"][0]["hex"].as_str().unwrap());
    let valid_gen_b = decode_hex(fixture["gen_metadata"][1]["hex"].as_str().unwrap());
    let valid_exec = decode_hex(fixture["executor_metadata"][0]["hex"].as_str().unwrap());

    // Случай 3: gen_metadata без поля 1 (chat_model) — только поле 2 (step_indices)
    let gen_no_field_1 = pb_bytes(2, &[1, 2]);
    // Случай 4: неверный тип провода у известного поля (usage=поле 4 внутри chat_model пришло Varint вместо LengthDelimited)
    let gen_wrong_wire_usage = pb_bytes(1, &pb_varint(4, 123));
    // Случай 2: битый protobuf (усечённый length-delimited)
    let bad_pb = vec![0x0A, 0x0A, 0x01, 0x02];
    // Случай 5 (executor_metadata): неверный wire type для поля 1 (LengthDelimited вместо Varint)
    let exec_wrong_wire = pb_bytes(1, b"not-a-varint");

    // Прямые вызовы decode_* обязаны вернуть Err с непустой причиной и без паники
    assert!(!decode_generator_row(1, None).unwrap_err().is_empty());
    assert!(!decode_generator_row(2, Some(&bad_pb))
        .unwrap_err()
        .is_empty());
    assert!(!decode_generator_row(3, Some(&gen_no_field_1))
        .unwrap_err()
        .is_empty());
    assert!(!decode_generator_row(4, Some(&gen_wrong_wire_usage))
        .unwrap_err()
        .is_empty());
    assert!(!decode_executor_row(1, None).unwrap_err().is_empty());
    assert!(!decode_executor_row(2, Some(&bad_pb))
        .unwrap_err()
        .is_empty());
    assert!(!decode_executor_row(3, Some(&exec_wrong_wire))
        .unwrap_err()
        .is_empty());

    let gen_rows = vec![
        RawGenMetadataRow {
            idx: 0,
            data: Some(valid_gen_a.clone()),
            size: valid_gen_a.len() as i64,
        },
        RawGenMetadataRow {
            idx: 1,
            data: None,
            size: 0,
        },
        RawGenMetadataRow {
            idx: 2,
            data: Some(bad_pb.clone()),
            size: bad_pb.len() as i64,
        },
        RawGenMetadataRow {
            idx: 3,
            data: Some(gen_no_field_1.clone()),
            size: gen_no_field_1.len() as i64,
        },
        RawGenMetadataRow {
            idx: 4,
            data: Some(gen_wrong_wire_usage.clone()),
            size: gen_wrong_wire_usage.len() as i64,
        },
        RawGenMetadataRow {
            idx: 5,
            data: Some(valid_gen_b.clone()),
            size: valid_gen_b.len() as i64,
        },
    ];
    let exec_rows = vec![
        RawExecutorMetadataRow {
            idx: 0,
            data: Some(valid_exec.clone()),
        },
        RawExecutorMetadataRow { idx: 1, data: None },
        RawExecutorMetadataRow {
            idx: 2,
            data: Some(exec_wrong_wire),
        },
    ];

    let tel = build_session_telemetry(&gen_rows, &exec_rows);

    // Соседние валидные строки разобраны
    assert_eq!(tel.calls.len(), 2);
    assert_eq!(tel.calls[0].gen_idx, 0);
    assert_eq!(tel.calls[1].gen_idx, 5);
    assert_eq!(tel.executions.len(), 1);
    assert_eq!(tel.executions[0].exec_idx, 0);

    // Все 6 проблемных строк попали в undecoded с непустой причиной
    assert_eq!(tel.undecoded.len(), 6);
    for u in &tel.undecoded {
        assert!(
            !u.reason.trim().is_empty(),
            "undecoded reason must be non-empty: {u:?}"
        );
    }
    let keys: Vec<(&str, i64)> = tel
        .undecoded
        .iter()
        .map(|u| (u.table.as_str(), u.idx))
        .collect();
    assert!(keys.contains(&("gen_metadata", 1)));
    assert!(keys.contains(&("gen_metadata", 2)));
    assert!(keys.contains(&("gen_metadata", 3)));
    assert!(keys.contains(&("gen_metadata", 4)));
    assert!(keys.contains(&("executor_metadata", 1)));
    assert!(keys.contains(&("executor_metadata", 2)));
}

// ---------- 6. UNKNOWN(N), таблица enum и execution_error ----------

#[test]
fn t7_executor_unknown_reason_all_enums_and_execution_error() {
    // SYNTHETIC-FIXTURE: проверка UNKNOWN(N), всех значений enums.termination_reason из фикстуры и execution_error (поле 12), спецификация: docs/tasks/step_5.2_tz.md п.0, п.1.3.7 и п.4
    let fixture = load_telemetry_fixture();
    for (k, v) in enum_map(&fixture) {
        let row = pb_varint(1, k as u64);
        let run = decode_executor_row(k, Some(&row)).unwrap();
        assert_eq!(run.termination_reason, k);
        assert_eq!(run.termination_name, v);
    }

    let mut unknown_row = pb_varint(1, 999);
    unknown_row.extend(pb_varint(2, 3));
    unknown_row.extend(pb_varint(3, 42));
    unknown_row.extend(pb_bytes(12, b"model rate limit"));
    let run = decode_executor_row(7, Some(&unknown_row)).unwrap();
    assert_eq!(run.exec_idx, 7);
    assert_eq!(run.termination_reason, 999);
    assert_eq!(run.termination_name, "UNKNOWN(999)");
    assert_eq!(run.generator_invocations, 3);
    assert_eq!(run.last_step_idx, 42);
    assert_eq!(run.execution_error.as_deref(), Some("model rate limit"));
}

// ---------- 7. Группировка моделей и compactions (7423b335 #28/#29 и 59203904 #45) ----------

#[test]
fn t8_model_grouping_order_and_compactions_on_fixture_rows() {
    let fixture = load_telemetry_fixture();
    let rows_json = fixture["gen_metadata"].as_array().unwrap();

    // Индексы в массиве gen_metadata: [2] = 59203904 #45, [3] = 7423b335 #28, [4] = 7423b335 #29
    let r45 = &rows_json[2];
    let r28 = &rows_json[3];
    let r29 = &rows_json[4];
    assert_eq!(r45["origin"]["gen_metadata_idx"], 45);
    assert_eq!(r28["origin"]["gen_metadata_idx"], 28);
    assert_eq!(r29["origin"]["gen_metadata_idx"], 29);

    let b45 = decode_hex(r45["hex"].as_str().unwrap());
    let b28 = decode_hex(r28["hex"].as_str().unwrap());
    let b29 = decode_hex(r29["hex"].as_str().unwrap());

    // Передаём не по порядку idx, чтобы проверить сортировку по idx (п.1.3.5 и п.1.3.6)
    let input = vec![
        RawGenMetadataRow {
            idx: 45,
            data: Some(b45.clone()),
            size: b45.len() as i64,
        },
        RawGenMetadataRow {
            idx: 29,
            data: Some(b29.clone()),
            size: b29.len() as i64,
        },
        RawGenMetadataRow {
            idx: 28,
            data: Some(b28.clone()),
            size: b28.len() as i64,
        },
    ];

    let tel = build_session_telemetry(&input, &[]);
    let c28 = expected_call_from_fixture(r28);
    let c29 = expected_call_from_fixture(r29);
    let c45 = expected_call_from_fixture(r45);
    let u28 = c28.usage.as_ref().unwrap();
    let u29 = c29.usage.as_ref().unwrap();
    let u45 = c45.usage.as_ref().unwrap();

    // Порядок вызовов по idx
    assert_eq!(
        tel.calls.iter().map(|c| c.gen_idx).collect::<Vec<_>>(),
        vec![28, 29, 45]
    );
    assert_eq!(tel.calls_with_usage, 3);

    // #28 (-p) и #29 (-n) имеют одинаковый display_name "Gemini 3.8 Flash (High)", поэтому объединяются в одну ModelSummary
    let flash_usage = TokenUsage {
        input_tokens: u28.input_tokens + u29.input_tokens,
        output_tokens: u28.output_tokens + u29.output_tokens,
        cache_read_tokens: u28.cache_read_tokens + u29.cache_read_tokens,
        cache_write_tokens: u28.cache_write_tokens + u29.cache_write_tokens,
        thinking_output_tokens: u28.thinking_output_tokens + u29.thinking_output_tokens,
        response_output_tokens: u28.response_output_tokens + u29.response_output_tokens,
    };
    assert_eq!(
        tel.models,
        vec![
            ModelSummary {
                label: "Gemini 3.8 Flash (High)".to_string(),
                calls: 2,
                usage: flash_usage.clone(),
            },
            ModelSummary {
                label: "Gemini 4 Hydrogen (High)".to_string(),
                calls: 1,
                usage: u45.clone(),
            },
        ]
    );

    assert_eq!(
        tel.totals,
        TokenUsage {
            input_tokens: flash_usage.input_tokens + u45.input_tokens,
            output_tokens: flash_usage.output_tokens + u45.output_tokens,
            cache_read_tokens: flash_usage.cache_read_tokens + u45.cache_read_tokens,
            cache_write_tokens: flash_usage.cache_write_tokens + u45.cache_write_tokens,
            thinking_output_tokens: flash_usage.thinking_output_tokens + u45.thinking_output_tokens,
            response_output_tokens: flash_usage.response_output_tokens + u45.response_output_tokens,
        }
    );

    // compactions: только #29 и #45 (в порядке idx), #28 с truncation_reason=0 не входит
    assert_eq!(
        tel.compactions,
        vec![
            ContextEvent {
                gen_idx: 29,
                step_indices: vec![81, 82],
                truncation_reason: 2,
                estimated_tokens_used: 42448,
            },
            ContextEvent {
                gen_idx: 45,
                step_indices: vec![155],
                truncation_reason: 2,
                estimated_tokens_used: 47880,
            },
        ]
    );
}

// ---------- 8. Вызов без usage (поле 4 отсутствует) ----------

#[test]
fn t9_calls_with_usage_excludes_call_without_usage() {
    // SYNTHETIC-FIXTURE: проверка вызова без поля 4 (usage) в chat_model — попадает в calls, но не в totals и calls_with_usage, спецификация: docs/tasks/step_5.2_tz.md п.1.3.4 и п.4
    let fixture = load_telemetry_fixture();
    let r0 = &fixture["gen_metadata"][6]; // 7363ff4a #0: label = "gemini-3.8-flash-n"
    let b0 = decode_hex(r0["hex"].as_str().unwrap());
    let exp0 = expected_call_from_fixture(r0);

    // Строка той же модели ("gemini-3.8-flash-n"), но без поля 4 (usage)
    let mut cm_no_usage = pb_varint(3, 1318);
    cm_no_usage.extend(pb_bytes(19, b"gemini-3.8-flash-n"));
    let mut row_no_usage = pb_bytes(1, &cm_no_usage);
    row_no_usage.extend(pb_bytes(2, &[99]));

    let tel = build_session_telemetry(
        &[
            RawGenMetadataRow {
                idx: 0,
                data: Some(b0.clone()),
                size: b0.len() as i64,
            },
            RawGenMetadataRow {
                idx: 1,
                data: Some(row_no_usage.clone()),
                size: row_no_usage.len() as i64,
            },
        ],
        &[],
    );

    assert_eq!(tel.calls.len(), 2);
    assert!(tel.calls[0].usage.is_some());
    assert_eq!(tel.calls[1].usage, None);
    assert_eq!(tel.calls_with_usage, 1);
    assert_eq!(tel.totals, exp0.usage.clone().unwrap());
    assert_eq!(
        tel.models,
        vec![ModelSummary {
            label: "gemini-3.8-flash-n".to_string(),
            calls: 2,
            usage: exp0.usage.unwrap(),
        }]
    );
}

// ---------- 9. База 7363ff4a: read_session_db, open_session_db_from_path, aoi_dump ----------

#[test]
fn t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths() {
    let fixture = load_telemetry_fixture();
    let exp = &fixture["fixture_db_7363ff4a"];
    let enums = enum_map(&fixture);
    let db_path = repo_root().join(exp["file"].as_str().unwrap());
    let db_str = db_path.to_str().expect("utf-8 path");

    // Путь 1: read_session_db + build_session_telemetry
    let raw = read_session_db(&db_path).expect("read_session_db");
    let tel_direct = build_session_telemetry(&raw.gen_metadata, &raw.executor_metadata);

    // Путь 2: open_session_db_from_path(...).telemetry
    let dto_open = open_session_db_from_path(db_str).expect("open_session_db_from_path");
    assert_eq!(dto_open.telemetry, tel_direct);

    // Путь 3: aoi_dump CLI JSON["telemetry"]
    let dump_out = Command::new(AOI_DUMP_BIN)
        .arg(db_str)
        .output()
        .expect("spawn aoi_dump");
    assert_eq!(
        dump_out.status.code(),
        Some(0),
        "aoi_dump stderr: {}",
        String::from_utf8_lossy(&dump_out.stderr)
    );
    let dump_val: Value = serde_json::from_slice(&dump_out.stdout).expect("aoi_dump json");
    let tel_dump: SessionTelemetry =
        serde_json::from_value(dump_val["telemetry"].clone()).expect("deserialize telemetry");
    assert_eq!(tel_dump, tel_direct);

    // Путь 4: load_session_details_from_roots (на копии во временной папке)
    let tmp = TempDir::new("7363ff4a");
    let conv = tmp.0.join("conversations");
    fs::create_dir_all(&conv).unwrap();
    fs::copy(
        &db_path,
        conv.join("7363ff4a-5f34-40b5-85c8-0b899c254816.db"),
    )
    .unwrap();
    let dto_roots = load_session_details_from_roots(
        std::slice::from_ref(&tmp.0),
        "7363ff4a-5f34-40b5-85c8-0b899c254816",
    )
    .expect("load_session_details_from_roots");
    assert_eq!(dto_roots.telemetry, tel_direct);

    // Сверка с fixture_db_7363ff4a
    assert_eq!(
        tel_direct.calls.len(),
        exp["gen_metadata_rows"].as_u64().unwrap() as usize
    );
    assert_eq!(
        tel_direct.calls_with_usage,
        exp["calls_with_usage"].as_u64().unwrap()
    );
    assert_eq!(tel_direct.totals, expected_usage(&exp["totals"]));
    assert!(tel_direct.compactions.is_empty());
    assert!(tel_direct.undecoded.is_empty());

    let exp_models = exp["models"].as_array().unwrap();
    assert_eq!(tel_direct.models.len(), exp_models.len());
    assert_eq!(
        tel_direct.models[0],
        ModelSummary {
            label: exp_models[0]["label"].as_str().unwrap().to_string(),
            calls: exp_models[0]["calls"].as_u64().unwrap(),
            usage: expected_usage(&exp["totals"]),
        }
    );

    let first = &tel_direct.calls[0];
    assert_eq!(
        first.gen_idx,
        exp["first_call"]["gen_idx"].as_i64().unwrap()
    );
    assert_eq!(
        first.step_indices,
        exp["first_call"]["step_indices"]
            .as_array()
            .unwrap()
            .iter()
            .map(|v| v.as_u64().unwrap() as u32)
            .collect::<Vec<_>>()
    );
    assert_eq!(
        first.time_to_first_token_ms,
        exp["first_call"]["time_to_first_token_ms"].as_u64()
    );
    assert_eq!(
        first.streaming_duration_ms,
        exp["first_call"]["streaming_duration_ms"].as_u64()
    );
    assert_eq!(
        first.model.display_name.as_deref(),
        exp_models[0]["display_name"].as_str()
    );
    assert_eq!(
        first.model.response_model.as_deref(),
        exp_models[0]["response_model"].as_str()
    );
    assert_eq!(first.model.model_enum, exp_models[0]["model_enum"].as_i64());

    let last = tel_direct.calls.last().unwrap();
    assert_eq!(last.gen_idx, exp["last_call"]["gen_idx"].as_i64().unwrap());
    assert_eq!(
        last.step_indices,
        exp["last_call"]["step_indices"]
            .as_array()
            .unwrap()
            .iter()
            .map(|v| v.as_u64().unwrap() as u32)
            .collect::<Vec<_>>()
    );
    assert_eq!(
        last.context,
        Some(ContextWindow {
            estimated_tokens_used: exp["last_call"]["context"]["estimated_tokens_used"]
                .as_i64()
                .unwrap(),
            truncation_reason: exp["last_call"]["context"]["truncation_reason"]
                .as_i64()
                .unwrap(),
            max_context_tokens: exp["last_call"]["context"]["max_context_tokens"]
                .as_i64()
                .unwrap(),
        })
    );

    let exp_execs = exp["executions"].as_array().unwrap();
    let expected_execs: Vec<ExecutionRun> = exp_execs
        .iter()
        .map(|e| {
            let reason = e["termination_reason"].as_i64().unwrap();
            ExecutionRun {
                exec_idx: e["exec_idx"].as_i64().unwrap(),
                termination_reason: reason,
                termination_name: enums
                    .get(&reason)
                    .cloned()
                    .unwrap_or_else(|| format!("UNKNOWN({reason})")),
                generator_invocations: e["generator_invocations"].as_i64().unwrap(),
                last_step_idx: e["last_step_idx"].as_i64().unwrap(),
                execution_error: e["execution_error"].as_str().map(str::to_string),
            }
        })
        .collect();
    assert_eq!(tel_direct.executions, expected_execs);
}
