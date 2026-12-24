// Шаг 9.74 (тесты верификатора): база, в которой есть ещё работающая команда, читается целиком.
// ТЗ — docs/tasks/step_9.74_tz.md §6.
// SYNTHETIC-FIXTURE: кадры собраны вручную по форме настоящего шага 723 сессии f9daa2d7 (2026-12, run_command
// IsDaemon=true, статус 2): `.140.2.3` = {.5 "Running", .6/.7 "terminal", .9 подпись, .10 {.3 {.1 команда, .2 папка, .4 вывод}}},
// поля `.140.2.1` и `.31.2` в шаге нет; спецификация: docs/ANTIGRAVITY_DB_PARSING_SPEC.md §7.2.
use antigravity_inspector_lib::domain::{RawStepRow, ToolResultInfo};
use antigravity_inspector_lib::engine::step_decoder::{decode_steps, StepDecoderError};

fn enc_varint(mut v: u64) -> Vec<u8> {
    let mut out = Vec::new();
    loop {
        let b = (v & 0x7F) as u8;
        v >>= 7;
        if v == 0 {
            out.push(b);
            return out;
        }
        out.push(b | 0x80);
    }
}

fn enc_len(number: u32, bytes: &[u8]) -> Vec<u8> {
    let mut out = enc_varint((u64::from(number) << 3) | 2);
    out.extend(enc_varint(bytes.len() as u64));
    out.extend_from_slice(bytes);
    out
}

fn enc_var(number: u32, v: u64) -> Vec<u8> {
    let mut out = enc_varint(u64::from(number) << 3);
    out.extend(enc_varint(v));
    out
}

fn cat(parts: &[Vec<u8>]) -> Vec<u8> {
    parts.iter().flatten().copied().collect()
}

fn call_msg(id: &str, name: &str, args: &str) -> Vec<u8> {
    cat(&[
        enc_len(1, id.as_bytes()),
        enc_len(2, name.as_bytes()),
        enc_len(3, args.as_bytes()),
    ])
}

fn row(idx: i64, step_type: i64, status: i64, payload: Vec<u8>) -> RawStepRow {
    RawStepRow {
        idx,
        step_type,
        status,
        has_subtrajectory: false,
        metadata: None,
        error_details: None,
        permissions: None,
        task_details: None,
        render_info: None,
        step_payload: Some(payload),
        step_format: 0,
    }
}

fn model_step(idx: i64, calls: &[Vec<u8>]) -> RawStepRow {
    let inner: Vec<Vec<u8>> = calls.iter().map(|c| enc_len(7, c)).collect();
    row(
        idx,
        15,
        3,
        cat(&[enc_var(1, 15), enc_var(4, 3), enc_len(20, &cat(&inner))]),
    )
}

fn result_step(idx: i64, status: i64, call: &[u8], tail: &[Vec<u8>]) -> RawStepRow {
    let meta = cat(&[enc_len(4, call), enc_var(3, 2)]);
    let mut parts = vec![
        enc_var(1, 132),
        enc_var(4, status as u64),
        enc_len(5, &meta),
    ];
    parts.extend(tail.iter().cloned());
    row(idx, 132, status, cat(&parts))
}

/// Запись о процессе `.140.2.3.10` у работающей команды.
fn process_record(output: &str) -> Vec<u8> {
    enc_len(
        3,
        &cat(&[
            enc_len(
                1,
                br#"Set-Location "C:\Eco\Server"; .\EcoServer.exe -qamode"#,
            ),
            enc_len(2, br"f:\AI\proj"),
            enc_len(4, output.as_bytes()),
        ]),
    )
}

/// Поле `.140` работающей команды; `text` — необязательный `.140.2.1`.
fn running_140(record: &[u8], text: Option<&str>) -> Vec<u8> {
    let state = cat(&[
        enc_len(5, b"Running"),
        enc_len(6, b"terminal"),
        enc_len(7, b"terminal"),
        enc_len(9, b"\n*start final EcoServer.exe -qamode instance"),
        enc_len(10, record),
    ]);
    let mut result = Vec::new();
    if let Some(t) = text {
        result.extend(enc_len(1, t.as_bytes()));
    }
    result.extend(enc_len(3, &state));
    enc_len(140, &cat(&[enc_len(1, b"args"), enc_len(2, &result)]))
}

fn decode_one(status: i64, tail: &[Vec<u8>]) -> Result<ToolResultInfo, StepDecoderError> {
    let call = call_msg("c_run", "run_command", r#"{"IsDaemon":true}"#);
    let steps = vec![
        model_step(1, std::slice::from_ref(&call)),
        result_step(2, status, &call, tail),
    ];
    decode_steps(&steps).map(|mut v| v.remove(1).tool_result.expect("tool_result"))
}

/// Вывод длиннее 127 байт: длина кадра занимает два байта, и запись перестаёт быть строкой UTF-8.
fn long_output() -> String {
    "[04:35:01] Eco Server: сервер запущен, мир загружен.\r\n".repeat(40)
}

fn assert_empty(res: &ToolResultInfo, status: i64, what: &str) {
    assert_eq!(res.text, "", "{what}, статус {status}: текст");
    assert_eq!(res.status, status, "{what}: статус");
    assert_eq!(res.exit_code, None, "{what}, статус {status}: код выхода");
    assert_eq!(res.call_id, "c_run", "{what}: call_id");
    assert_eq!(res.tool_name, "run_command", "{what}: инструмент");
}

#[test]
fn r0_record_with_long_output_is_not_utf8_and_short_one_is() {
    assert!(std::str::from_utf8(&process_record(&long_output())).is_err());
    assert!(std::str::from_utf8(&process_record("ok")).is_ok());
}

#[test]
fn r1_running_command_with_long_output_reads_as_empty_text() {
    for status in [1, 2] {
        let field = running_140(&process_record(&long_output()), None);
        let res = decode_one(status, &[field])
            .unwrap_or_else(|e| panic!("статус {status}: база не читается: {e}"));
        assert_empty(&res, status, "длинный вывод");
    }
}

#[test]
fn r2_running_command_with_short_output_does_not_leak_record_bytes() {
    for status in [1, 2] {
        let field = running_140(&process_record("ok"), None);
        let res = decode_one(status, &[field]).expect("decode");
        assert_empty(&res, status, "короткий вывод");
    }
}

#[test]
fn r3_steps_around_running_command_are_decoded() {
    let c_before = call_msg("c_before", "run_command", r#"{"CommandLine":"echo 1"}"#);
    let c_run = call_msg("c_run", "run_command", r#"{"IsDaemon":true}"#);
    let c_after = call_msg("c_after", "run_command", r#"{"CommandLine":"echo 2"}"#);
    let done = |code: i32, word: &str| {
        let text = format!("\nCommand exited with code {code}.\nOutput:\n{word}");
        enc_len(140, &enc_len(2, &enc_len(1, text.as_bytes())))
    };
    let steps = vec![
        model_step(1, &[c_before.clone(), c_run.clone(), c_after.clone()]),
        result_step(2, 3, &c_before, &[done(0, "first")]),
        result_step(
            3,
            2,
            &c_run,
            &[running_140(&process_record(&long_output()), None)],
        ),
        result_step(4, 3, &c_after, &[done(7, "third")]),
    ];

    let decoded = decode_steps(&steps).expect("вся база читается");
    let results: Vec<_> = decoded
        .iter()
        .filter_map(|s| s.tool_result.as_ref())
        .map(|r| (r.call_id.as_str(), r.status, r.exit_code))
        .collect();
    assert_eq!(
        results,
        vec![
            ("c_before", 3, Some(0)),
            ("c_run", 2, None),
            ("c_after", 3, Some(7)),
        ]
    );
    let texts: Vec<_> = decoded
        .iter()
        .filter_map(|s| s.tool_result.as_ref())
        .map(|r| r.text.lines().last().unwrap_or("").to_string())
        .collect();
    assert_eq!(texts, ["first", "", "third"]);
}

#[test]
fn r4_own_text_of_running_command_wins_over_record() {
    for status in [1, 2] {
        let record = process_record(&long_output());
        let with_text = running_140(&record, Some("task-723 started"));
        assert_eq!(
            decode_one(status, &[with_text]).expect("decode").text,
            "task-723 started"
        );
        let with_31 = [
            running_140(&record, None),
            enc_len(31, &enc_len(2, b"from 31.2")),
        ];
        assert_eq!(
            decode_one(status, &with_31).expect("decode").text,
            "from 31.2"
        );
    }
}

#[test]
fn r5_finished_steps_still_take_plain_text_and_reject_broken_text() {
    for status in [3, 5, 7] {
        let plain = running_140("Таймер сработал".as_bytes(), None);
        assert_eq!(
            decode_one(status, &[plain]).expect("decode").text,
            "Таймер сработал",
            "статус {status}"
        );
        let broken = running_140(&process_record(&long_output()), None);
        assert!(
            decode_one(status, &[broken]).is_err(),
            "статус {status}: битый текст завершённого шага — ошибка, а не пустая строка"
        );
    }
}
