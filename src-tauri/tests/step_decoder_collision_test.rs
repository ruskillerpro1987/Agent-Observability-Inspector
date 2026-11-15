//! Тесты шага TD-03: повторяющиеся `call_id` в одной сессии. Написаны верификатором; агент не имеет права их менять.
//!
//! Основание — реальная сессия 55a0438d (1259 шагов, 561 вызов). В ней два идентификатора встретились
//! дважды у РАЗНЫХ вызовов: `call_49779` (edit_file на шаге 329 и search_web на шаге 379) и `call_85304`
//! (run_command на шаге 439 и read_file на шаге 810). Результаты у каждого свои (шаги 330, 380, 440, 811),
//! и в копии вызова внутри результата совпадают и имя инструмента, и аргументы. Раньше декодер отвергал
//! всю сессию из-за «дубликата», и аудит не мог её прочитать (код 66).
//! Короткие случайные идентификаторы иногда совпадают просто по случайности, а не из-за ошибки данных.
//!
//! Правило: вызовы с одним id различаются по паре (имя инструмента, аргументы); результат привязывается
//! к вызову, у которого совпали id, имя и аргументы. Отказ остаётся только там, где различить нельзя.
use antigravity_inspector_lib::domain::{FileReadRange, RawStepRow, StepType};
use antigravity_inspector_lib::engine::step_decoder::{
    decode_steps, decode_tool_calls, DecodedToolCall, StepDecoderError,
};

// ---------- синтетические кадры (по спецификации protobuf) ----------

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

fn step(idx: i64, step_type: i64, status: i64, payload: Option<Vec<u8>>) -> RawStepRow {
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
        step_payload: payload,
        step_format: 0,
    }
}

fn model_step(idx: i64, calls: &[Vec<u8>]) -> RawStepRow {
    let inner: Vec<Vec<u8>> = calls.iter().map(|c| enc_len(7, c)).collect();
    let payload = cat(&[enc_var(1, 15), enc_var(4, 3), enc_len(20, &cat(&inner))]);
    step(idx, 15, 3, Some(payload))
}

// результат: .5.4 — копия вызова; текст вывода кладём в .140.2.1, чтобы decode_steps мог его прочитать
fn result_step(idx: i64, status: i64, call: &[u8], text: &str) -> RawStepRow {
    let meta = cat(&[enc_len(4, call), enc_var(3, 2)]);
    let out = enc_len(140, &enc_len(2, &enc_len(1, text.as_bytes())));
    let payload = cat(&[
        enc_var(1, 132),
        enc_var(4, status as u64),
        enc_len(5, &meta),
        out,
    ]);
    step(idx, 132, status, Some(payload))
}

type Row = (String, String, i64, Option<i64>, Option<i64>);

fn summary(d: &[DecodedToolCall]) -> Vec<Row> {
    d.iter()
        .map(|c| {
            (
                c.call.call_id.clone(),
                c.call.tool_name.clone(),
                c.call_step_idx,
                c.result_step_idx,
                c.result_status,
            )
        })
        .collect()
}

fn s(x: &str) -> String {
    x.to_string()
}

// ---------- основной случай: один id, разные инструменты ----------

// 1: точное повторение реальной ситуации из сессии 55a0438d (индексы шагов реальные)
#[test]
fn collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool() {
    let edit = call_msg("call_49779", "edit_file", r#"{"Path":"a.rs"}"#);
    let web = call_msg("call_49779", "search_web", r#"{"query":"q"}"#);
    let run = call_msg(
        "call_85304",
        "run_command",
        r#"{"CommandLine":"git status"}"#,
    );
    let read = call_msg("call_85304", "read_file", r#"{"Path":"b.rs"}"#);
    let steps = vec![
        model_step(329, std::slice::from_ref(&edit)),
        result_step(330, 3, &edit, "edited"),
        model_step(379, std::slice::from_ref(&web)),
        result_step(380, 3, &web, "found"),
        model_step(439, std::slice::from_ref(&run)),
        result_step(
            440,
            3,
            &run,
            "\nThe command exited with code 0.\nOutput:\nx",
        ),
        model_step(810, std::slice::from_ref(&read)),
        result_step(811, 7, &read, "boom"),
    ];
    let got = decode_tool_calls(&steps).expect("столкновение id не должно ронять сессию");
    assert_eq!(
        summary(&got),
        vec![
            (s("call_49779"), s("edit_file"), 329, Some(330), Some(3)),
            (s("call_49779"), s("search_web"), 379, Some(380), Some(3)),
            (s("call_85304"), s("run_command"), 439, Some(440), Some(3)),
            (s("call_85304"), s("read_file"), 810, Some(811), Some(7)),
        ]
    );
    // и полное декодирование шагов тоже проходит
    let dec = decode_steps(&steps).expect("decode_steps");
    assert_eq!(dec.len(), 8);
}

// 2: результаты приходят в обратном порядке — привязка не зависит от позиции
#[test]
fn collision_results_in_reverse_order_still_pair_correctly() {
    let a = call_msg("dup", "view_file", r#"{"AbsolutePath":"a"}"#);
    let b = call_msg("dup", "run_command", r#"{"CommandLine":"ls"}"#);
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
        result_step(3, 7, &b, "second"),
        result_step(4, 3, &a, "first"),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("view_file"), 1, Some(4), Some(3)),
            (s("dup"), s("run_command"), 2, Some(3), Some(7)),
        ]
    );
}

// 3: один id, один инструмент, разные аргументы — различаются по аргументам
#[test]
fn collision_same_tool_different_arguments_pair_by_arguments() {
    let a = call_msg("dup", "view_file", r#"{"AbsolutePath":"a"}"#);
    let b = call_msg("dup", "view_file", r#"{"AbsolutePath":"b"}"#);
    let steps = vec![
        model_step(1, &[a.clone(), b.clone()]),
        result_step(2, 3, &b, "for b"),
        result_step(3, 7, &a, "for a"),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("view_file"), 1, Some(3), Some(7)),
            (s("dup"), s("view_file"), 1, Some(2), Some(3)),
        ]
    );
    assert_eq!(
        (got[0].call_index_in_step, got[1].call_index_in_step),
        (0, 1)
    );
    // порядок ключей в аргументах различием не считается
    let c = call_msg("k", "t", r#"{"a":1,"b":2}"#);
    let c_swapped = call_msg("k", "t", r#"{"b":2,"a":1}"#);
    let d = call_msg("k", "t", r#"{"a":1,"b":3}"#);
    let steps = vec![
        model_step(1, &[c, d.clone()]),
        result_step(2, 3, &c_swapped, "x"),
        result_step(3, 3, &d, "y"),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(got[0].result_step_idx, Some(2));
    assert_eq!(got[1].result_step_idx, Some(3));
}

// 4: столкновение внутри одного шага модели
#[test]
fn collision_inside_one_model_step_is_allowed() {
    let a = call_msg("dup", "view_file", "{}");
    let b = call_msg("dup", "run_command", "{}");
    let steps = vec![
        model_step(5, &[a.clone(), b.clone()]),
        result_step(6, 3, &a, "a"),
        result_step(7, 3, &b, "b"),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("view_file"), 5, Some(6), Some(3)),
            (s("dup"), s("run_command"), 5, Some(7), Some(3)),
        ]
    );
    assert_eq!(
        got.iter().map(|c| c.call_index_in_step).collect::<Vec<_>>(),
        vec![0, 1]
    );
}

// 5: тройное столкновение
#[test]
fn collision_three_calls_with_one_id() {
    let a = call_msg("dup", "t1", "{}");
    let b = call_msg("dup", "t2", "{}");
    let c = call_msg("dup", "t3", "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
        model_step(3, std::slice::from_ref(&c)),
        result_step(4, 3, &c, ""),
        result_step(5, 3, &a, ""),
        result_step(6, 7, &b, ""),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("t1"), 1, Some(5), Some(3)),
            (s("dup"), s("t2"), 2, Some(6), Some(7)),
            (s("dup"), s("t3"), 3, Some(4), Some(3)),
        ]
    );
}

// 6: у одного из столкнувшихся вызовов результата нет (живая сессия) — у другого он на месте
#[test]
fn collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result() {
    let a = call_msg("dup", "view_file", "{}");
    let b = call_msg("dup", "run_command", "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
        result_step(3, 3, &b, "only b"),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("view_file"), 1, None, None),
            (s("dup"), s("run_command"), 2, Some(3), Some(3)),
        ]
    );
}

// ---------- decode_steps: результат несёт свой вызов, а не соседний ----------

// 7: разбор текста зависит от инструмента: код выхода — только у run_command, диапазон — только у view_file
#[test]
fn collision_decode_steps_gives_each_result_its_own_tool_semantics() {
    let run = call_msg("dup", "run_command", r#"{"CommandLine":"x"}"#);
    let view = call_msg("dup", "view_file", r#"{"AbsolutePath":"f"}"#);
    let run_text = "\nThe command exited with code 3.\nOutput:\nx";
    let view_text =
        "File Path: `file:///f`\nTotal Lines: 8\nTotal Bytes: 1\nShowing lines 1 to 4\nbody\n";
    // результаты приходят в порядке, обратном вызовам
    let steps = vec![
        model_step(1, std::slice::from_ref(&run)),
        model_step(2, std::slice::from_ref(&view)),
        result_step(3, 3, &view, view_text),
        result_step(4, 3, &run, run_text),
    ];
    let out = decode_steps(&steps).expect("decode");
    let r_view = out[2].tool_result.as_ref().expect("result 3");
    assert_eq!(
        (r_view.call_id.as_str(), r_view.tool_name.as_str()),
        ("dup", "view_file")
    );
    assert_eq!(r_view.text, view_text);
    assert_eq!(r_view.exit_code, None);
    assert_eq!(
        r_view.file_range,
        Some(FileReadRange {
            start_line: 1,
            end_line: 4,
            total_lines: 8
        })
    );
    let r_run = out[3].tool_result.as_ref().expect("result 4");
    assert_eq!(
        (r_run.call_id.as_str(), r_run.tool_name.as_str()),
        ("dup", "run_command")
    );
    assert_eq!(r_run.text, run_text);
    assert_eq!(r_run.exit_code, Some(3));
    assert_eq!(r_run.file_range, None);
    // вызовы остаются на своих шагах модели
    assert_eq!(out[0].step_type, StepType::ModelTurn);
    assert_eq!(out[0].tool_calls.len(), 1);
    assert_eq!(out[0].tool_calls[0].tool_name, "run_command");
    assert_eq!(out[1].tool_calls[0].tool_name, "view_file");
}

// ---------- отказы остаются там, где различить нельзя ----------

// 8: полностью одинаковые вызовы (id, имя и аргументы) — привязать результаты нельзя, это ошибка
#[test]
fn indistinguishable_duplicate_calls_are_still_an_error() {
    let a = call_msg("dup", "run_command", r#"{"CommandLine":"ls"}"#);
    // в разных шагах
    assert_eq!(
        decode_tool_calls(&[
            model_step(3, std::slice::from_ref(&a)),
            model_step(7, std::slice::from_ref(&a))
        ]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: s("dup"),
            first_step_idx: 3,
            second_step_idx: 7
        })
    );
    // в одном шаге
    assert_eq!(
        decode_tool_calls(&[model_step(4, &[a.clone(), a.clone()])]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: s("dup"),
            first_step_idx: 4,
            second_step_idx: 4
        })
    );
    // двойник находится и среди нескольких столкнувшихся: «первый» — именно тот, что совпал
    let other = call_msg("dup", "view_file", "{}");
    assert_eq!(
        decode_tool_calls(&[
            model_step(1, std::slice::from_ref(&other)),
            model_step(2, std::slice::from_ref(&a)),
            model_step(9, std::slice::from_ref(&a)),
        ]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: s("dup"),
            first_step_idx: 2,
            second_step_idx: 9
        })
    );
    // порядок ключей в аргументах двойником не мешает быть двойником
    let x = call_msg("k", "t", r#"{"a":1,"b":2}"#);
    let y = call_msg("k", "t", r#"{"b":2,"a":1}"#);
    assert_eq!(
        decode_tool_calls(&[
            model_step(1, std::slice::from_ref(&x)),
            model_step(2, std::slice::from_ref(&y))
        ]),
        Err(StepDecoderError::DuplicateCallId {
            call_id: s("k"),
            first_step_idx: 1,
            second_step_idx: 2
        })
    );
}

// 9: результат, не совпавший ни с одним вызовом этого id, — расхождение (с указанием поля)
#[test]
fn collision_result_matching_no_call_reports_mismatch_with_the_right_field() {
    let a = call_msg("dup", "view_file", r#"{"AbsolutePath":"a"}"#);
    let b = call_msg("dup", "run_command", r#"{"CommandLine":"ls"}"#);
    let calls = [
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
    ];
    // имя инструмента не совпало ни с одним
    let alien = call_msg("dup", "write_to_file", r#"{"AbsolutePath":"a"}"#);
    let mut steps = calls.to_vec();
    steps.push(result_step(3, 3, &alien, ""));
    assert_eq!(
        decode_tool_calls(&steps),
        Err(StepDecoderError::ResultCallMismatch {
            call_id: s("dup"),
            call_step_idx: 1,
            result_step_idx: 3,
            field: "tool_name"
        })
    );
    // имя совпало с одним из вызовов, а аргументы нет
    let wrong_args = call_msg("dup", "run_command", r#"{"CommandLine":"pwd"}"#);
    let mut steps = calls.to_vec();
    steps.push(result_step(3, 3, &wrong_args, ""));
    assert_eq!(
        decode_tool_calls(&steps),
        Err(StepDecoderError::ResultCallMismatch {
            call_id: s("dup"),
            call_step_idx: 1,
            result_step_idx: 3,
            field: "arguments"
        })
    );
}

// 10: второй результат на тот же вызов — ошибка, даже когда у id есть другие вызовы
#[test]
fn collision_second_result_for_the_same_call_is_a_duplicate_result() {
    let a = call_msg("dup", "view_file", "{}");
    let b = call_msg("dup", "run_command", "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
        result_step(3, 3, &b, ""),
        result_step(4, 3, &a, ""),
        result_step(5, 3, &b, ""),
    ];
    assert_eq!(
        decode_tool_calls(&steps),
        Err(StepDecoderError::DuplicateResultCallId {
            call_id: s("dup"),
            first_result_step_idx: 3,
            second_result_step_idx: 5
        })
    );
}

// 11: неизвестный id по-прежнему «осиротевший», даже если другие id столкнулись
#[test]
fn collision_does_not_hide_orphan_results() {
    let a = call_msg("dup", "view_file", "{}");
    let b = call_msg("dup", "run_command", "{}");
    let ghost = call_msg("ghost", "view_file", "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&a)),
        model_step(2, std::slice::from_ref(&b)),
        result_step(3, 3, &ghost, ""),
    ];
    assert_eq!(
        decode_tool_calls(&steps),
        Err(StepDecoderError::OrphanResult {
            result_step_idx: 3,
            call_id: s("ghost")
        })
    );
}

// 12: разные id по-прежнему не путаются, а набор вызовов сохраняет порядок появления
#[test]
fn collision_mixed_with_unique_ids_keeps_order_and_pairing() {
    let a = call_msg("dup", "view_file", "{}");
    let u = call_msg("uniq", "run_command", "{}");
    let b = call_msg("dup", "run_command", "{}");
    let steps = vec![
        model_step(1, &[a.clone(), u.clone()]),
        result_step(2, 3, &u, ""),
        model_step(3, std::slice::from_ref(&b)),
        result_step(4, 3, &b, ""),
        result_step(5, 7, &a, ""),
    ];
    let got = decode_tool_calls(&steps).unwrap();
    assert_eq!(
        summary(&got),
        vec![
            (s("dup"), s("view_file"), 1, Some(5), Some(7)),
            (s("uniq"), s("run_command"), 1, Some(2), Some(3)),
            (s("dup"), s("run_command"), 3, Some(4), Some(3)),
        ]
    );
}

// ---------- отменённый вызов без текста вывода (та же сессия 55a0438d: шаги 1114 и 1127) ----------
//
// В реальной сессии два результата run_command со статусом 6 («отменён») не содержат ни .140.2.1, ни .31.2:
// команду прервали до первого байта вывода. В .140.2 есть только описание действия (.3). Раньше декодер
// отвергал из-за этого всю сессию (MissingField .140.2 .1). Для отменённого вызова пустой текст — честное
// значение; для завершённого (3) и ошибочного (7) отсутствие текста остаётся ошибкой, как и раньше.

// результат с произвольным «хвостом» полей и заданным статусом
fn result_with_tail(idx: i64, status: i64, call: &[u8], tail: &[Vec<u8>]) -> RawStepRow {
    let meta = cat(&[enc_len(4, call), enc_var(3, 2)]);
    let mut parts = vec![
        enc_var(1, 132),
        enc_var(4, status as u64),
        enc_len(5, &meta),
    ];
    parts.extend(tail.iter().cloned());
    step(idx, 132, status, Some(cat(&parts)))
}

// реальная форма: .140 = { .1 (аргументы), .2 = { .3 = описание } }, ни .140.2.1, ни .31
fn real_cancelled_tail() -> Vec<Vec<u8>> {
    let note = cat(&[
        enc_len(5, b"Running"),
        enc_len(6, b"description"),
        enc_len(7, b"files"),
        enc_len(9, &enc_len(2, b"\n/file:///f:/AI/Antigravity/x")),
    ]);
    let args = cat(&[enc_len(1, b"CommandLine"), enc_len(2, b"npm test")]);
    vec![enc_len(
        140,
        &cat(&[enc_len(1, &args), enc_len(2, &enc_len(3, &note))]),
    )]
}

fn decode_one(
    tool: &str,
    status: i64,
    tail: &[Vec<u8>],
) -> Result<antigravity_inspector_lib::domain::ToolResultInfo, StepDecoderError> {
    let call = call_msg("c1", tool, "{}");
    let steps = vec![
        model_step(1, std::slice::from_ref(&call)),
        result_with_tail(2, status, &call, tail),
    ];
    decode_steps(&steps).map(|mut v| v.remove(1).tool_result.expect("result"))
}

// 13: реальная форма отменённого результата читается, текст пустой
#[test]
fn cancelled_result_without_any_output_text_decodes_with_empty_text() {
    let r = decode_one("run_command", 6, &real_cancelled_tail())
        .expect("отменённый вызов без вывода не должен ронять сессию");
    assert_eq!(r.text, "");
    assert_eq!(r.status, 6);
    assert_eq!(r.exit_code, None);
    assert_eq!(r.file_range, None);
    assert_eq!(
        (r.call_id.as_str(), r.tool_name.as_str()),
        ("c1", "run_command")
    );
    // совсем без .140 и без .31
    let r = decode_one("run_command", 6, &[]).expect("нет ни .140, ни .31");
    assert_eq!(r.text, "");
    // у другого инструмента тоже пусто и без разбора заголовка / кода выхода
    let r = decode_one("view_file", 6, &real_cancelled_tail()).expect("view_file");
    assert_eq!(
        (r.text.as_str(), r.file_range.clone(), r.exit_code),
        ("", None, None)
    );
}

// 14: если текст есть, он главнее пустого значения (и из .140.2.1, и из .31.2)
#[test]
fn cancelled_result_keeps_real_text_when_present() {
    let r = decode_one(
        "run_command",
        6,
        &[enc_len(
            140,
            &enc_len(
                2,
                &enc_len(
                    1,
                    b"\nEncountered error in step execution: context canceled\n",
                ),
            ),
        )],
    )
    .unwrap();
    assert_eq!(
        r.text,
        "\nEncountered error in step execution: context canceled\n"
    );
    assert_eq!(r.exit_code, None);
    let from_31 = enc_len(31, &cat(&[enc_len(2, b"boom"), enc_len(3, b"boom")]));
    let mut tail = real_cancelled_tail();
    tail.push(from_31.clone());
    assert_eq!(decode_one("run_command", 6, &tail).unwrap().text, "boom");
    assert_eq!(
        decode_one("run_command", 6, &[from_31]).unwrap().text,
        "boom"
    );
    // пустой текст в .140.2.1 — это валидный пустой вывод, как и раньше
    assert_eq!(
        decode_one(
            "run_command",
            6,
            &[enc_len(140, &enc_len(2, &enc_len(1, b"")))]
        )
        .unwrap()
        .text,
        ""
    );
}

// 15: для других статусов (контракт TD-04): .140.2 без текста нигде — пустой текст, а полное отсутствие .140 и .31 — по-прежнему ошибка
#[test]
fn missing_result_text_for_non_cancelled_statuses_follows_td04_contract() {
    for status in [0, 1, 2, 3, 5, 7, 8] {
        assert_eq!(
            decode_one("run_command", status, &real_cancelled_tail()).map(|r| r.text),
            Ok(String::new()),
            "status {status}: есть .140.2 без .1, .31.2 и .140.2.3.10"
        );
        assert_eq!(
            decode_one("run_command", status, &[]).map(|r| r.text),
            if matches!(status, 1 | 2) {
                Ok(String::new())
            } else {
                Err(StepDecoderError::MissingToolResultText {
                    step_idx: 2,
                    call_id: "c1".to_string(),
                })
            },
            "status {status}: нет ни .140, ни .31"
        );
    }
}

// 16: отменённый результат без вывода рядом с обычными шагами не портит соседей
#[test]
fn cancelled_result_does_not_break_neighbouring_steps() {
    let a = call_msg("a", "run_command", r#"{"CommandLine":"x"}"#);
    let b = call_msg("b", "run_command", r#"{"CommandLine":"y"}"#);
    let steps = vec![
        model_step(1, &[a.clone(), b.clone()]),
        result_with_tail(2, 6, &a, &real_cancelled_tail()),
        result_step(3, 3, &b, "\nThe command exited with code 0.\nOutput:\nok"),
    ];
    let out = decode_steps(&steps).expect("decode");
    let r_a = out[1].tool_result.as_ref().unwrap();
    let r_b = out[2].tool_result.as_ref().unwrap();
    assert_eq!(
        (r_a.text.as_str(), r_a.status, r_a.exit_code),
        ("", 6, None)
    );
    assert_eq!((r_b.status, r_b.exit_code), (3, Some(0)));
    assert!(r_b.text.ends_with("ok"));
}
