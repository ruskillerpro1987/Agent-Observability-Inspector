// Доп. тест верификатора к шагу 9.1 (после мутаций по коду агента). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную нагрузки, спецификация: docs/tasks/step_9.1_tz.md п.4 (таблица «Знакомое»).
// X4 — списки знакомых полей ровно такие, как в таблице: каждое поле 1..=200 вне списка попадает в отчёт,
// каждое из списка — нет (мутант: лишний номер 13 в списке .114.4 выживал).
use antigravity_inspector_lib::domain::RawStepRow;
use antigravity_inspector_lib::engine::extras_decoder::decode_extras;

fn varint(mut v: u64) -> Vec<u8> {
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

fn var_field(n: u32, v: u64) -> Vec<u8> {
    let mut out = varint(u64::from(n) << 3);
    out.extend(varint(v));
    out
}

fn len_field(n: u32, bytes: &[u8]) -> Vec<u8> {
    let mut out = varint((u64::from(n) << 3) | 2);
    out.extend(varint(bytes.len() as u64));
    out.extend_from_slice(bytes);
    out
}

fn row(idx: i64, step_type: i64, payload: Vec<u8>) -> RawStepRow {
    RawStepRow {
        idx,
        step_type,
        status: 3,
        has_subtrajectory: false,
        metadata: None,
        error_details: None,
        permissions: None,
        task_details: None,
        render_info: None,
        step_payload: Some(payload),
        step_format: 1,
    }
}

/// Сообщение 101 вида agent_message с корректными .114.4.2/.3/.4 и пробным полем `probe` (varint).
fn message(probe_114: Option<u32>, probe_114_4: Option<u32>) -> Vec<u8> {
    let mut m4 = [
        len_field(2, b"rec"),
        len_field(3, b"snd"),
        len_field(4, b"body"),
    ]
    .concat();
    if let Some(n) = probe_114_4 {
        m4.extend(var_field(n, 1));
    }
    let mut m114 = [len_field(3, b"agent_message"), len_field(4, &m4)].concat();
    if let Some(n) = probe_114 {
        m114.extend(var_field(n, 1));
    }
    len_field(114, &m114)
}

fn whats(step: RawStepRow) -> Vec<String> {
    decode_extras(&[step])
        .unwrap_or_else(|e| panic!("decode: {e}"))
        .decode_report
        .unknown
        .into_iter()
        .map(|u| u.what)
        .collect()
}

fn check(
    label: &str,
    known: &[u32],
    make: impl Fn(u32) -> RawStepRow,
    expect_what: impl Fn(u32) -> String,
) {
    for n in 1..=200u32 {
        let got = whats(make(n));
        if known.contains(&n) {
            assert!(
                got.is_empty(),
                "{label}: поле {n} знакомое, а в отчёте {got:?}"
            );
        } else {
            assert_eq!(got, vec![expect_what(n)], "{label}: поле {n}");
        }
    }
}

#[test]
fn x4_top_level_allowlists_are_exact() {
    // Поле 2 под пробой — varint; для типов 17/23/101 обязательные поля добавлены как сообщения.
    let base = |t: i64| -> Vec<u8> {
        match t {
            17 => len_field(24, &len_field(3, &len_field(2, b"n"))),
            23 => len_field(30, &len_field(5, b"s")),
            101 => message(None, None),
            _ => Vec::new(),
        }
    };
    let table: [(i64, &[u32]); 6] = [
        (14, &[1, 4, 5, 19]),
        (15, &[1, 4, 5, 20]),
        (17, &[1, 4, 5, 24]),
        (23, &[1, 4, 5, 30]),
        (101, &[1, 4, 5, 114]),
        (132, &[1, 4, 5, 31, 56, 133, 140, 147, 148]),
    ];
    for (t, known) in table {
        // Пробное поле совпадает с обязательным (24/30/114) — проверяем его отдельно ниже.
        let make = |n: u32| {
            let mut p = base(t);
            if !(t == 17 && n == 24 || t == 23 && n == 30 || t == 101 && n == 114) {
                p.extend(var_field(n, 1));
            }
            row(1, t, p)
        };
        check(&format!("type {t}"), known, make, |n| {
            format!("step_type {t} field .{n}")
        });
    }
}

#[test]
fn x4_nested_allowlists_are_exact() {
    check(
        "15 .20",
        &[1, 3, 6, 7, 8, 11, 12, 13, 14],
        |n| row(1, 15, len_field(20, &var_field(n, 1))),
        |n| format!("step_type 15 field .20.{n}"),
    );
    check(
        "132 .140",
        &[1, 2],
        |n| row(1, 132, len_field(140, &var_field(n, 1))),
        |n| format!("step_type 132 field .140.{n}"),
    );
    // Внутри .114 поля 1 и 3 читаются как строки, 4 — сообщение (varint в них — ошибка разбора);
    // пробуем все номера, кроме 1, 3 и 4.
    let known_114: &[u32] = &[1, 2, 3, 4];
    for n in (1..=200u32).filter(|n| ![1, 3, 4].contains(n)) {
        let got = whats(row(1, 101, message(Some(n), None)));
        if known_114.contains(&n) {
            assert!(
                got.is_empty(),
                ".114: поле {n} знакомое, а в отчёте {got:?}"
            );
        } else {
            assert_eq!(
                got,
                vec![format!("step_type 101 field .114.{n}")],
                ".114: поле {n}"
            );
        }
    }
    // Внутри .114.4 поля 2/3/4 — обязательные строки, 10 и 12 — сообщения (varint в них — ошибка разбора).
    let known_114_4: &[u32] = &[1, 2, 3, 4, 5, 6, 10, 11, 12];
    for n in (1..=200u32).filter(|n| ![2, 3, 4, 10, 12].contains(n)) {
        let got = whats(row(1, 101, message(None, Some(n))));
        if known_114_4.contains(&n) {
            assert!(
                got.is_empty(),
                ".114.4: поле {n} знакомое, а в отчёте {got:?}"
            );
        } else {
            assert_eq!(
                got,
                vec![format!("step_type 101 field .114.4.{n}")],
                ".114.4: поле {n}"
            );
        }
    }
}
