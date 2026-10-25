use std::path::{Path, PathBuf};

use antigravity_inspector_lib::engine::db_reader::read_session_db;
use antigravity_inspector_lib::engine::proto_wire::{
    DelimitedView, WireError, WireField, WireMessage, WireType, WireValue,
};

// Эталонные значения в этом файле получены НЕЗАВИСИМО от кода реализации:
// - из спецификации Protocol Buffers (wire format) и ручного расчёта байтов;
// - для реальных блобов - независимым Python-декодером (не Rust).

fn fixtures_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR"))
        .parent()
        .expect("CARGO_MANIFEST_DIR must have a parent")
        .join("tests/fixtures/antigravity")
}

// Образец: {1: varint 150, 2: "testing", 3: fixed64 0x0807060504030201, 4: fixed32 0x12345678}
// Границы полных сообщений (длины префиксов, образующих валидное сообщение): 0, 3, 12, 21, 26.
const SAMPLE: [u8; 26] = [
    0x08, 0x96, 0x01, // поле 1, varint 150
    0x12, 0x07, b't', b'e', b's', b't', b'i', b'n', b'g', // поле 2, LEN 7
    0x19, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, // поле 3, fixed64
    0x25, 0x78, 0x56, 0x34, 0x12, // поле 4, fixed32
];

fn parse(buf: &[u8]) -> Result<WireMessage<'_>, WireError> {
    WireMessage::parse(buf)
}

fn varint_field(number: u32, value: u64) -> WireField<'static> {
    WireField {
        number,
        wire_type: WireType::Varint,
        value: WireValue::Varint(value),
    }
}

// 1
#[test]
fn proto_wire_parses_all_four_wire_types() {
    let msg = parse(&SAMPLE).expect("sample must parse");
    assert_eq!(msg.fields.len(), 4);
    assert_eq!(msg.fields[0], varint_field(1, 150));
    assert_eq!(
        msg.fields[1],
        WireField {
            number: 2,
            wire_type: WireType::LengthDelimited,
            value: WireValue::LengthDelimited(b"testing"),
        }
    );
    assert_eq!(
        msg.fields[2],
        WireField {
            number: 3,
            wire_type: WireType::Fixed64,
            value: WireValue::Fixed64(0x0807060504030201),
        }
    );
    assert_eq!(
        msg.fields[3],
        WireField {
            number: 4,
            wire_type: WireType::Fixed32,
            value: WireValue::Fixed32(0x1234_5678),
        }
    );
}

// 2
#[test]
fn proto_wire_decodes_varint_values() {
    let nine_ff_one: Vec<u8> = [vec![0xFF; 9], vec![0x01]].concat();
    let nine_80_one: Vec<u8> = [vec![0x80; 9], vec![0x01]].concat();
    let nine_80_zero: Vec<u8> = [vec![0x80; 9], vec![0x00]].concat();
    let cases: Vec<(Vec<u8>, u64)> = vec![
        (vec![0x00], 0),
        (vec![0x01], 1),
        (vec![0x7F], 127),
        (vec![0x80, 0x01], 128),
        (vec![0x96, 0x01], 150),
        (vec![0xAC, 0x02], 300),
        (vec![0xFF, 0x7F], 16383),
        (vec![0x80, 0x80, 0x01], 16384),
        (vec![0x80, 0x00], 0), // неминимальная запись допустима
        (nine_80_one, 1u64 << 63),
        (nine_80_zero, 0),
        (nine_ff_one, u64::MAX),
    ];
    for (bytes, expected) in cases {
        let mut buf = vec![0x08];
        buf.extend_from_slice(&bytes);
        let msg = parse(&buf).unwrap_or_else(|e| panic!("{bytes:02X?} failed: {e}"));
        assert_eq!(
            msg.fields,
            vec![varint_field(1, expected)],
            "bytes {bytes:02X?}"
        );
    }
}

// 3
#[test]
fn proto_wire_rejects_varint_overflow_with_offset() {
    let ten_ff_then_one: Vec<u8> = [vec![0xFF; 10], vec![0x01]].concat();
    let ten_80: Vec<u8> = [vec![0x80; 10], vec![0x01]].concat();
    let nine_ff_two: Vec<u8> = [vec![0xFF; 9], vec![0x02]].concat();
    for bytes in [&ten_ff_then_one, &ten_80, &nine_ff_two] {
        // varint значения начинается со смещения 1
        let mut buf = vec![0x08];
        buf.extend_from_slice(bytes);
        assert_eq!(
            parse(&buf),
            Err(WireError::VarintOverflow { offset: 1 }),
            "{bytes:02X?}"
        );
    }
    // переполнение в самом теге: смещение 0
    assert_eq!(
        parse(&nine_ff_two),
        Err(WireError::VarintOverflow { offset: 0 })
    );
}

// 4
#[test]
fn proto_wire_rejects_bad_tags_with_offsets() {
    assert_eq!(
        parse(&[0x00]),
        Err(WireError::ZeroFieldNumber { offset: 0 })
    );
    assert_eq!(
        parse(&[0x02]),
        Err(WireError::ZeroFieldNumber { offset: 0 })
    );
    // поле 0 с wire type 3: сначала проверяется номер поля
    assert_eq!(
        parse(&[0x03]),
        Err(WireError::ZeroFieldNumber { offset: 0 })
    );
    assert_eq!(
        parse(&[0x08, 0x01, 0x00]),
        Err(WireError::ZeroFieldNumber { offset: 2 })
    );

    for wt in [3u8, 4, 6, 7] {
        let tag = (1u8 << 3) | wt;
        assert_eq!(
            parse(&[tag]),
            Err(WireError::InvalidWireType {
                offset: 0,
                wire_type: wt
            })
        );
        assert_eq!(
            parse(&[0x08, 0x01, tag]),
            Err(WireError::InvalidWireType {
                offset: 2,
                wire_type: wt
            })
        );
    }

    // максимальный допустимый номер поля 536870911, wire type 0
    let max_ok = [0xF8, 0xFF, 0xFF, 0xFF, 0x0F, 0x01];
    let msg = parse(&max_ok).expect("max field number must be accepted");
    assert_eq!(msg.fields, vec![varint_field(536_870_911, 1)]);
    // 536870912 недопустим
    let too_big = [0x80, 0x80, 0x80, 0x80, 0x10, 0x01];
    assert_eq!(
        parse(&too_big),
        Err(WireError::FieldNumberTooLarge { offset: 0 })
    );
    // то же самое не в начале буфера: смещение указывает на начало тега
    let mut shifted = vec![0x08, 0x01];
    shifted.extend_from_slice(&too_big);
    assert_eq!(
        parse(&shifted),
        Err(WireError::FieldNumberTooLarge { offset: 2 })
    );
}

// 5
#[test]
fn proto_wire_reports_truncation_with_exact_errors() {
    assert_eq!(parse(&[0x80]), Err(WireError::UnexpectedEof { offset: 0 }));
    assert_eq!(parse(&[0x08]), Err(WireError::UnexpectedEof { offset: 1 }));
    assert_eq!(
        parse(&[0x08, 0x80]),
        Err(WireError::UnexpectedEof { offset: 1 })
    );
    assert_eq!(
        parse(&[0x09, 1, 2, 3, 4, 5, 6, 7]),
        Err(WireError::UnexpectedEof { offset: 1 })
    );
    assert_eq!(
        parse(&[0x0D, 1, 2, 3]),
        Err(WireError::UnexpectedEof { offset: 1 })
    );
    assert_eq!(parse(&[0x0A]), Err(WireError::UnexpectedEof { offset: 1 }));
    assert_eq!(
        parse(&[0x0A, 0x80]),
        Err(WireError::UnexpectedEof { offset: 1 })
    );
    assert_eq!(
        parse(&[0x0A, 0x05, 0x61, 0x62]),
        Err(WireError::LengthExceedsBuffer {
            offset: 2,
            length: 5,
            available: 2
        })
    );
    let mut huge = vec![0x0A];
    huge.extend_from_slice(&[0xFF; 9]);
    huge.push(0x01);
    assert_eq!(
        parse(&huge),
        Err(WireError::LengthExceedsBuffer {
            offset: 11,
            length: u64::MAX,
            available: 0
        })
    );
}

// 6
#[test]
fn proto_wire_every_prefix_is_ok_only_at_field_boundaries() {
    let boundaries = [0usize, 3, 12, 21, 26];
    for k in 0..=SAMPLE.len() {
        let result = parse(&SAMPLE[..k]);
        match boundaries.iter().position(|b| *b == k) {
            Some(count) => {
                let msg = result.unwrap_or_else(|e| panic!("prefix {k} must parse: {e}"));
                assert_eq!(msg.fields.len(), count, "prefix {k}");
            }
            None => match result {
                Err(WireError::UnexpectedEof { .. })
                | Err(WireError::LengthExceedsBuffer { .. }) => {}
                other => panic!("prefix {k} must fail with Eof/LengthExceeds, got {other:?}"),
            },
        }
    }
}

// 7
#[test]
fn proto_wire_handles_empty_zero_length_and_repeated_fields() {
    assert_eq!(parse(&[]), Ok(WireMessage { fields: vec![] }));

    let msg = parse(&[0x0A, 0x00]).expect("zero-length LEN is valid");
    assert_eq!(msg.fields.len(), 1);
    assert_eq!(msg.fields[0].value, WireValue::LengthDelimited(&[]));

    let buf = [0x08, 0x01, 0x12, 0x01, b'a', 0x08, 0x02];
    let msg = parse(&buf).expect("repeated fields must parse");
    assert_eq!(msg.fields.len(), 3);
    let ones: Vec<&WireField> = msg.fields_with_number(1).collect();
    assert_eq!(ones, vec![&varint_field(1, 1), &varint_field(1, 2)]);
    assert_eq!(msg.field(1), Some(&varint_field(1, 1)));
    assert_eq!(
        msg.field(2).map(|f| f.value),
        Some(WireValue::LengthDelimited(b"a"))
    );
    assert_eq!(msg.field(9), None);
    assert_eq!(msg.fields_with_number(9).count(), 0);
}

// 8
#[test]
fn proto_wire_length_delimited_is_zero_copy() {
    let base = SAMPLE.as_ptr() as usize;
    let msg = parse(&SAMPLE).unwrap();
    match msg.fields[1].value {
        WireValue::LengthDelimited(slice) => {
            assert_eq!(slice.as_ptr() as usize, base + 5);
            assert_eq!(slice.len(), 7);
        }
        other => panic!("unexpected {other:?}"),
    }
}

// 9
#[test]
fn proto_wire_error_display_exact() {
    assert_eq!(
        WireError::UnexpectedEof { offset: 7 }.to_string(),
        "unexpected end of buffer at offset 7"
    );
    assert_eq!(
        WireError::VarintOverflow { offset: 1 }.to_string(),
        "varint overflows 64 bits at offset 1"
    );
    assert_eq!(
        WireError::ZeroFieldNumber { offset: 2 }.to_string(),
        "invalid field number 0 at offset 2"
    );
    assert_eq!(
        WireError::FieldNumberTooLarge { offset: 0 }.to_string(),
        "field number exceeds 536870911 at offset 0"
    );
    assert_eq!(
        WireError::InvalidWireType {
            offset: 3,
            wire_type: 6
        }
        .to_string(),
        "unsupported wire type 6 at offset 3"
    );
    assert_eq!(
        WireError::LengthExceedsBuffer {
            offset: 2,
            length: 5,
            available: 2
        }
        .to_string(),
        "length-delimited payload of 5 bytes exceeds remaining 2 bytes at offset 2"
    );
    assert_eq!(
        WireError::NotLengthDelimited { wire_type: 0 }.to_string(),
        "field is not length-delimited (wire type 0)"
    );
    assert_eq!(
        WireError::InvalidUtf8 { valid_up_to: 2 }.to_string(),
        "invalid UTF-8: valid up to byte 2"
    );
    let boxed: Box<dyn std::error::Error> = Box::new(WireError::UnexpectedEof { offset: 0 });
    assert_eq!(boxed.to_string(), "unexpected end of buffer at offset 0");
}

// 10
#[test]
fn proto_wire_as_str_and_as_nested() {
    let msg = parse(&SAMPLE).unwrap();
    assert_eq!(msg.fields[1].as_str(), Ok("testing"));

    let bad = [0x0A, 0x03, b'a', b'b', 0xFF];
    let m = parse(&bad).unwrap();
    assert_eq!(
        m.fields[0].as_str(),
        Err(WireError::InvalidUtf8 { valid_up_to: 2 })
    );
    let m = parse(&[0x0A, 0x02, 0xFF, 0xFE]).unwrap();
    assert_eq!(
        m.fields[0].as_str(),
        Err(WireError::InvalidUtf8 { valid_up_to: 0 })
    );

    // вложенное сообщение: поле 3 содержит SAMPLE целиком
    let mut outer = vec![0x1A, SAMPLE.len() as u8];
    outer.extend_from_slice(&SAMPLE);
    let m = parse(&outer).unwrap();
    assert_eq!(m.fields.len(), 1);
    assert_eq!(m.fields[0].as_nested(), parse(&SAMPLE));
    assert_eq!(m.fields[0].as_nested().unwrap().fields.len(), 4);

    // пустой вложенный блок - пустое сообщение
    let m = parse(&[0x0A, 0x00]).unwrap();
    assert_eq!(m.fields[0].as_nested(), Ok(WireMessage { fields: vec![] }));

    // ошибки вложенного разбора: смещение считается от начала вложенного среза
    let m = parse(&[0x0A, 0x01, 0x08]).unwrap();
    assert_eq!(
        m.fields[0].as_nested(),
        Err(WireError::UnexpectedEof { offset: 1 })
    );
}

// 11
#[test]
fn proto_wire_rejects_string_and_nested_access_to_non_delimited_fields() {
    let buf = [0x08, 0x01, 0x09, 1, 2, 3, 4, 5, 6, 7, 8, 0x15, 1, 2, 3, 4];
    let m = parse(&buf).unwrap();
    assert_eq!(m.fields.len(), 3);
    for (field, wt) in m.fields.iter().zip([0u8, 1, 5]) {
        let expected = WireError::NotLengthDelimited { wire_type: wt };
        assert_eq!(field.as_str(), Err(expected.clone()));
        assert_eq!(field.as_nested(), Err(expected.clone()));
        assert_eq!(field.inspect_delimited(), Err(expected));
    }
}

fn inspect_single(payload: &[u8]) -> DelimitedView<'_> {
    let mut buf = vec![0x0A, payload.len() as u8];
    buf.extend_from_slice(payload);
    // ВАЖНО: буфер живёт только внутри функции, поэтому результат приводится к владеющему виду
    let leaked: &'static [u8] = Box::leak(buf.into_boxed_slice());
    let m = WireMessage::parse(leaked).expect("outer frame must parse");
    m.fields[0].inspect_delimited().expect("LEN field")
}

// 12
#[test]
fn proto_wire_inspect_delimited_classifies_honestly() {
    // чистый текст, не разбирается как protobuf ('l' = wire type 4)
    assert_eq!(inspect_single(b"hello"), DelimitedView::CleanText("hello"));
    assert_eq!(
        inspect_single(b"line1\nline2"),
        DelimitedView::CleanText("line1\nline2")
    );
    // \t допустим как «непечатный, но разрешённый»
    assert_eq!(inspect_single(b"a\tb"), DelimitedView::CleanText("a\tb"));
    assert_eq!(
        inspect_single("Привет мир".as_bytes()),
        DelimitedView::CleanText("Привет мир")
    );
    // пустой блок: пустой текст, вложенного сообщения без полей нет
    assert_eq!(inspect_single(b""), DelimitedView::CleanText(""));
    // ASCII " A" = тег 0x20 (поле 4, varint) + значение 0x41: валидно и как текст, и как сообщение
    assert_eq!(
        inspect_single(b" A"),
        DelimitedView::Ambiguous {
            text: " A",
            nested: WireMessage {
                fields: vec![varint_field(4, 65)]
            },
        }
    );
    // не текст (0x08, 0x96), но валидное сообщение
    assert_eq!(
        inspect_single(&SAMPLE[..12]),
        DelimitedView::Nested(WireMessage::parse(&SAMPLE[..12]).unwrap())
    );
    // бинарный шум
    assert_eq!(
        inspect_single(&[0xFF, 0xFE]),
        DelimitedView::Binary(&[0xFF, 0xFE])
    );
    // валидный UTF-8, но с управляющим символом и не сообщение: бинарный
    assert_eq!(inspect_single(b"a\x00"), DelimitedView::Binary(b"a\x00"));
    assert_eq!(inspect_single(b"a\x7f"), DelimitedView::Binary(b"a\x7f"));
}

// 13
#[test]
fn proto_wire_never_panics_on_pseudo_random_buffers() {
    let mut state: u64 = 0x2545_F491_4F6C_DD1D;
    let mut next = || {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        state
    };
    let mut ok = 0usize;
    let mut err = 0usize;
    for _ in 0..5000 {
        let len = (next() % 48) as usize;
        let buf: Vec<u8> = (0..len).map(|_| next() as u8).collect();
        match WireMessage::parse(&buf) {
            Ok(m) => {
                ok += 1;
                for f in &m.fields {
                    if let WireValue::LengthDelimited(_) = f.value {
                        let _ = f.inspect_delimited();
                        let _ = f.as_str();
                        let _ = f.as_nested();
                    }
                }
            }
            Err(_) => err += 1,
        }
    }
    assert_eq!(ok + err, 5000);
    assert!(err > 0, "random data must produce some errors");
}

// 14
#[test]
fn proto_wire_parses_every_real_payload_and_matches_step_columns() {
    // (файл, payload-ов, всего полей верхнего уровня) - посчитано независимым Python-декодером
    let expected: [(&str, usize, usize); 6] = [
        ("1641be95-b9a3-48c2-8b8f-2b57efce3ab5.db", 6, 24),
        ("4e1543fd-4ce5-4034-8430-ae487152a9f7.db", 4, 16),
        ("7363ff4a-5f34-40b5-85c8-0b899c254816.db", 103, 439),
        ("809fe23d-dde9-4f82-b1d0-bb1fd5a48bff.db", 6, 24),
        ("a82eeb88-6993-4ddc-b480-60184910fb1b.db", 14, 56),
        ("f9c94f6c-6520-4766-a10f-9340f645b258.db", 8, 32),
    ];
    for (name, payloads, total_fields) in expected {
        let data = read_session_db(&fixtures_dir().join(name)).expect("read fixture");
        let mut payload_count = 0usize;
        let mut field_count = 0usize;
        for step in &data.steps {
            let Some(payload) = step.step_payload.as_deref() else {
                continue;
            };
            payload_count += 1;
            let msg = WireMessage::parse(payload)
                .unwrap_or_else(|e| panic!("{name} idx {}: {e}", step.idx));
            field_count += msg.fields.len();
            assert_eq!(
                msg.field(1).map(|f| f.value),
                Some(WireValue::Varint(step.step_type as u64)),
                "{name} idx {}: field 1 must equal step_type",
                step.idx
            );
            assert_eq!(
                msg.field(4).map(|f| f.value),
                Some(WireValue::Varint(step.status as u64)),
                "{name} idx {}: field 4 must equal status",
                step.idx
            );
        }
        assert_eq!(
            (payload_count, field_count),
            (payloads, total_fields),
            "{name}"
        );
    }
}

fn shape(f: &WireField) -> (u32, char, u64) {
    match f.value {
        WireValue::Varint(v) => (f.number, 'V', v),
        WireValue::Fixed64(v) => (f.number, 'Q', v),
        WireValue::Fixed32(v) => (f.number, 'D', u64::from(v)),
        WireValue::LengthDelimited(b) => (f.number, 'L', b.len() as u64),
    }
}

// 15
#[test]
fn proto_wire_real_top_level_shape_of_known_steps() {
    let data = read_session_db(&fixtures_dir().join("7363ff4a-5f34-40b5-85c8-0b899c254816.db"))
        .expect("read fixture");
    type ExpectedField = (u32, char, u64);
    let expected: Vec<(usize, Vec<ExpectedField>)> = vec![
        (
            0,
            vec![(1, 'V', 14), (4, 'V', 3), (5, 'L', 152), (19, 'L', 4431)],
        ),
        (
            1,
            vec![(1, 'V', 15), (4, 'V', 3), (5, 'L', 352), (20, 'L', 8556)],
        ),
        (
            17,
            vec![
                (1, 'V', 132),
                (4, 'V', 3),
                (5, 'L', 566),
                (133, 'L', 76),
                (147, 'L', 133),
                (140, 'L', 1465),
            ],
        ),
        (
            73,
            vec![
                (1, 'V', 132),
                (4, 'V', 7),
                (5, 'L', 503),
                (31, 'L', 150),
                (133, 'L', 62),
                (147, 'L', 120),
                (140, 'L', 1410),
            ],
        ),
        (
            102,
            vec![(1, 'V', 15), (4, 'V', 3), (5, 'L', 356), (20, 'L', 29335)],
        ),
    ];
    for (idx, want) in expected {
        let step = &data.steps[idx];
        assert_eq!(step.idx, idx as i64);
        let payload = step.step_payload.as_deref().expect("payload");
        let msg = WireMessage::parse(payload).unwrap();
        let got: Vec<_> = msg.fields.iter().map(shape).collect();
        assert_eq!(got, want, "idx {idx}");

        // перекрёстная проверка с колонками таблицы steps
        let blob = |n: u32| match msg.field(n).map(|f| f.value) {
            Some(WireValue::LengthDelimited(b)) => Some(b.to_vec()),
            _ => None,
        };
        assert_eq!(
            blob(5),
            step.metadata,
            "idx {idx}: field 5 == metadata column"
        );
        assert_eq!(
            blob(133),
            step.permissions,
            "idx {idx}: field 133 == permissions column"
        );
        assert_eq!(
            blob(31),
            step.error_details,
            "idx {idx}: field 31 == error_details column"
        );
    }
}

// 16
#[test]
fn proto_wire_real_nested_navigation_on_tool_result_step() {
    let data = read_session_db(&fixtures_dir().join("7363ff4a-5f34-40b5-85c8-0b899c254816.db"))
        .expect("read fixture");
    let payload = data.steps[17].step_payload.as_deref().expect("payload");
    let top = WireMessage::parse(payload).unwrap();

    // .5 (метаданные шага): 13 полей, посчитано независимым декодером
    let meta = top.field(5).unwrap().as_nested().unwrap();
    let meta_shape: Vec<_> = meta.fields.iter().map(shape).collect();
    assert_eq!(
        meta_shape,
        vec![
            (1, 'L', 12),
            (3, 'V', 2),
            (4, 'L', 262),
            (6, 'L', 12),
            (7, 'L', 12),
            (8, 'L', 11),
            (11, 'V', 1318),
            (12, 'L', 36),
            (20, 'L', 80),
            (26, 'L', 89),
            (32, 'L', 12),
            (34, 'L', 7),
            (38, 'V', 3),
        ]
    );

    // .140 -> {1: 5 повторов LEN, 2: LEN 1231}
    let f140 = top.field(140).unwrap();
    let m140 = f140.as_nested().unwrap();
    let ones: Vec<u64> = m140.fields_with_number(1).map(|f| shape(f).2).collect();
    assert_eq!(ones, vec![22, 30, 51, 33, 85]);
    assert_eq!(m140.fields_with_number(2).count(), 1);

    // .140.2 -> {1: LEN 50, 6: LEN 1051, 7: LEN 123}; .140.2.1 - текст ошибки инструмента
    let m140_2 = m140.field(2).unwrap().as_nested().unwrap();
    let shape2: Vec<_> = m140_2.fields.iter().map(shape).collect();
    assert_eq!(shape2, vec![(1, 'L', 50), (6, 'L', 1051), (7, 'L', 123)]);
    assert_eq!(
        m140_2.field(1).unwrap().as_str(),
        Ok("Error searching libraries: TypeError: fetch failed")
    );

    // честная классификация: .140 - вложенное сообщение, а не текст
    assert!(matches!(
        f140.inspect_delimited(),
        Ok(DelimitedView::Nested(_))
    ));
    assert_eq!(
        m140_2.field(1).unwrap().inspect_delimited(),
        Ok(DelimitedView::CleanText(
            "Error searching libraries: TypeError: fetch failed"
        ))
    );
}
