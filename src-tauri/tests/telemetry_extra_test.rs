//! Доп. тесты верификатора к шагу 5.2-A (телеметрия). Написаны верификатором; агент не имеет права их менять.
//! Закрывают дыры, найденные мутациями на эталоне верификатора: повторы запроса (retries), сжатие по
//! истёкшему кэшу (truncation_reason = 1), запись в кэш в итогах, лишние поля всех типов провода
//! на всех уровнях, имена полей JSON (контракт с TS-типами src/types/telemetry.ts).
use antigravity_inspector_lib::domain::{RawExecutorMetadataRow, RawGenMetadataRow};
use antigravity_inspector_lib::engine::telemetry::{
    build_session_telemetry, decode_executor_row, decode_generator_row,
};
use serde_json::Value;

fn varint(out: &mut Vec<u8>, mut v: u64) {
    loop {
        let b = (v & 0x7f) as u8;
        v >>= 7;
        if v == 0 {
            out.push(b);
            return;
        }
        out.push(b | 0x80);
    }
}
fn f_varint(field: u32, v: u64) -> Vec<u8> {
    let mut o = Vec::new();
    varint(&mut o, (field as u64) << 3);
    varint(&mut o, v);
    o
}
fn f_bytes(field: u32, data: &[u8]) -> Vec<u8> {
    let mut o = Vec::new();
    varint(&mut o, ((field as u64) << 3) | 2);
    varint(&mut o, data.len() as u64);
    o.extend_from_slice(data);
    o
}
fn f_fixed32(field: u32, v: u32) -> Vec<u8> {
    let mut o = Vec::new();
    varint(&mut o, ((field as u64) << 3) | 5);
    o.extend_from_slice(&v.to_le_bytes());
    o
}
fn f_fixed64(field: u32, v: u64) -> Vec<u8> {
    let mut o = Vec::new();
    varint(&mut o, ((field as u64) << 3) | 1);
    o.extend_from_slice(&v.to_le_bytes());
    o
}
fn cat(parts: &[Vec<u8>]) -> Vec<u8> {
    parts.concat()
}
/// SYNTHETIC-FIXTURE: строка gen_metadata, собранная по номерам полей из docs/tasks/step_5.2_tz.md п.0.
fn gen_row(chat_model: Vec<u8>, steps: &[u64]) -> Vec<u8> {
    let mut packed = Vec::new();
    for s in steps {
        varint(&mut packed, *s);
    }
    cat(&[f_bytes(2, &packed), f_bytes(1, &chat_model)])
}
fn usage(
    input: u64,
    output: u64,
    cache_write: u64,
    cache_read: u64,
    thinking: u64,
    response: u64,
) -> Vec<u8> {
    cat(&[
        f_varint(1, 1318),
        f_varint(2, input),
        f_varint(3, output),
        f_varint(4, cache_write),
        f_varint(5, cache_read),
        f_varint(6, 24),
        f_varint(9, thinking),
        f_varint(10, response),
    ])
}
fn context(estimated: u64, reason: u64, max: u64) -> Vec<u8> {
    let cw = cat(&[
        f_varint(1, estimated),
        f_varint(2, reason),
        f_varint(4, max),
    ]);
    f_bytes(9, &f_bytes(10, &cw))
}
fn row(idx: i64, data: Vec<u8>) -> RawGenMetadataRow {
    RawGenMetadataRow {
        idx,
        size: data.len() as i64,
        data: Some(data),
    }
}

#[test]
fn e1_retries_nonzero_is_read_from_field_14() {
    // SYNTHETIC-FIXTURE: ChatModelMetadata.retries = 3, спецификация: ТЗ п.0 (поле 14).
    let cm = cat(&[
        f_varint(3, 1318),
        f_varint(14, 3),
        f_bytes(19, b"gemini-3.8-flash-n"),
    ]);
    let call = decode_generator_row(5, Some(&gen_row(cm, &[7]))).unwrap();
    assert_eq!(call.retries, 3);
    assert_eq!(call.step_indices, vec![7]);
}

#[test]
fn e2_compaction_by_cache_ttl_reason_1_is_listed() {
    // SYNTHETIC-FIXTURE: truncation_reason = 1 (PROMPT_CACHE_TTL_EXPIRED), спецификация: ТЗ п.0 и п.1.3.6 («!= 0»).
    let cm_ttl = cat(&[
        f_varint(3, 1318),
        f_bytes(4, &usage(10, 3, 0, 0, 1, 2)),
        context(5000, 1, 256000),
    ]);
    let cm_plain = cat(&[
        f_varint(3, 1318),
        f_bytes(4, &usage(10, 3, 0, 0, 1, 2)),
        context(6000, 0, 256000),
    ]);
    let t = build_session_telemetry(
        &[
            row(0, gen_row(cm_plain, &[1])),
            row(1, gen_row(cm_ttl, &[2, 3])),
        ],
        &[],
    );
    assert_eq!(t.compactions.len(), 1);
    assert_eq!(t.compactions[0].gen_idx, 1);
    assert_eq!(t.compactions[0].truncation_reason, 1);
    assert_eq!(t.compactions[0].estimated_tokens_used, 5000);
    assert_eq!(t.compactions[0].step_indices, vec![2, 3]);
}

#[test]
fn e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models() {
    // SYNTHETIC-FIXTURE: ненулевая запись в кэш (в настоящих базах всегда 0), спецификация: ТЗ п.1.3.5.
    let a = cat(&[
        f_varint(3, 1318),
        f_bytes(4, &usage(100, 30, 7, 1000, 10, 20)),
        f_bytes(21, b"Model A"),
    ]);
    let b = cat(&[
        f_varint(3, 1318),
        f_bytes(4, &usage(1, 2, 5, 3, 1, 1)),
        f_bytes(21, b"Model A"),
    ]);
    let t = build_session_telemetry(&[row(0, gen_row(a, &[1])), row(1, gen_row(b, &[2]))], &[]);
    assert_eq!(t.totals.input_tokens, 101);
    assert_eq!(t.totals.output_tokens, 32);
    assert_eq!(t.totals.cache_write_tokens, 12);
    assert_eq!(t.totals.cache_read_tokens, 1003);
    assert_eq!(t.totals.thinking_output_tokens, 11);
    assert_eq!(t.totals.response_output_tokens, 21);
    assert_eq!(t.models.len(), 1);
    assert_eq!(t.models[0].calls, 2);
    assert_eq!(t.models[0].usage, t.totals);
    assert_eq!(t.calls_with_usage, 2);
}

#[test]
fn e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels() {
    // SYNTHETIC-FIXTURE: лишние поля (varint, fixed32, fixed64, вложенное сообщение) в строке, chat_model,
    // usage, Duration и в executor_metadata; спецификация: ТЗ п.0 («все остальные поля пропускаются»).
    let junk = |n: u32| {
        cat(&[
            f_varint(n, 99),
            f_fixed32(n + 1, 7),
            f_fixed64(n + 2, 8),
            f_bytes(n + 3, &f_varint(1, 5)),
        ])
    };
    let u = cat(&[usage(11, 4, 0, 2, 1, 3), junk(40)]);
    let ttft = cat(&[f_varint(1, 2), f_varint(2, 500_000_000), junk(40)]);
    let cm = cat(&[
        junk(30),
        f_varint(3, 1525),
        f_bytes(4, &u),
        f_bytes(11, &ttft),
        f_bytes(21, b"Gemini X"),
        junk(50),
    ]);
    let data = cat(&[junk(60), gen_row(cm, &[4]), junk(70)]);
    let call = decode_generator_row(9, Some(&data)).unwrap();
    assert_eq!(call.model.label, "Gemini X");
    assert_eq!(call.usage.as_ref().unwrap().input_tokens, 11);
    assert_eq!(call.usage.as_ref().unwrap().cache_read_tokens, 2);
    assert_eq!(call.time_to_first_token_ms, Some(2500));
    assert_eq!(call.step_indices, vec![4]);

    let exec = cat(&[
        junk(20),
        f_varint(1, 2),
        f_varint(2, 8),
        f_varint(3, 193),
        f_bytes(10, &junk(1)),
        f_fixed32(30, 1),
        f_fixed64(31, 2),
    ]);
    let run = decode_executor_row(6, Some(&exec)).unwrap();
    assert_eq!(
        run.termination_name,
        "EXECUTOR_TERMINATION_REASON_USER_CANCELED"
    );
    assert_eq!(run.generator_invocations, 8);
    assert_eq!(run.last_step_idx, 193);
    assert_eq!(run.execution_error, None);
}

fn keys(v: &Value) -> Vec<String> {
    let mut k: Vec<String> = v.as_object().expect("object").keys().cloned().collect();
    k.sort();
    k
}

#[test]
fn e5_json_field_names_match_ts_types() {
    // Контракт имён полей JSON с src/types/telemetry.ts (snake_case, как в ТЗ п.1.1).
    let u = usage(1, 2, 3, 4, 1, 1);
    let cm = cat(&[
        f_varint(3, 1318),
        f_bytes(4, &u),
        context(10, 2, 20),
        f_bytes(11, &f_varint(1, 1)),
        f_bytes(12, &f_varint(1, 1)),
        f_bytes(19, b"m"),
    ]);
    let gen = vec![
        row(0, gen_row(cm, &[1])),
        RawGenMetadataRow {
            idx: 1,
            data: None,
            size: 0,
        },
    ];
    let exec = vec![RawExecutorMetadataRow {
        idx: 0,
        data: Some(cat(&[f_varint(1, 4), f_bytes(12, b"x")])),
    }];
    let v = serde_json::to_value(build_session_telemetry(&gen, &exec)).unwrap();
    assert_eq!(
        keys(&v),
        [
            "calls",
            "calls_with_usage",
            "compactions",
            "executions",
            "models",
            "totals",
            "undecoded"
        ]
    );
    let usage_keys = [
        "cache_read_tokens",
        "cache_write_tokens",
        "input_tokens",
        "output_tokens",
        "response_output_tokens",
        "thinking_output_tokens",
    ];
    assert_eq!(keys(&v["totals"]), usage_keys);
    let call = &v["calls"][0];
    assert_eq!(
        keys(call),
        [
            "context",
            "error",
            "gen_idx",
            "model",
            "retries",
            "step_indices",
            "streaming_duration_ms",
            "time_to_first_token_ms",
            "usage"
        ]
    );
    assert_eq!(
        keys(&call["model"]),
        ["display_name", "label", "model_enum", "response_model"]
    );
    assert_eq!(keys(&call["usage"]), usage_keys);
    assert_eq!(
        keys(&call["context"]),
        [
            "estimated_tokens_used",
            "max_context_tokens",
            "truncation_reason"
        ]
    );
    assert_eq!(call["model"]["display_name"], Value::Null);
    assert_eq!(keys(&v["models"][0]), ["calls", "label", "usage"]);
    assert_eq!(
        keys(&v["compactions"][0]),
        [
            "estimated_tokens_used",
            "gen_idx",
            "step_indices",
            "truncation_reason"
        ]
    );
    assert_eq!(
        keys(&v["executions"][0]),
        [
            "exec_idx",
            "execution_error",
            "generator_invocations",
            "last_step_idx",
            "termination_name",
            "termination_reason"
        ]
    );
    assert_eq!(keys(&v["undecoded"][0]), ["idx", "reason", "table"]);
    assert_eq!(v["undecoded"][0]["table"], "gen_metadata");
}
