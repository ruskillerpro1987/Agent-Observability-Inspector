use std::fmt;

pub const MAX_FIELD_NUMBER: u32 = 536_870_911;

#[repr(u8)]
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum WireType {
    Varint = 0,
    Fixed64 = 1,
    LengthDelimited = 2,
    Fixed32 = 5,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum WireValue<'a> {
    Varint(u64),
    Fixed64(u64),
    LengthDelimited(&'a [u8]),
    Fixed32(u32),
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct WireField<'a> {
    pub number: u32,
    pub wire_type: WireType,
    pub value: WireValue<'a>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct WireMessage<'a> {
    pub fields: Vec<WireField<'a>>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DelimitedView<'a> {
    CleanText(&'a str),
    Nested(WireMessage<'a>),
    Ambiguous {
        text: &'a str,
        nested: WireMessage<'a>,
    },
    Binary(&'a [u8]),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WireError {
    UnexpectedEof {
        offset: usize,
    },
    VarintOverflow {
        offset: usize,
    },
    ZeroFieldNumber {
        offset: usize,
    },
    FieldNumberTooLarge {
        offset: usize,
    },
    InvalidWireType {
        offset: usize,
        wire_type: u8,
    },
    LengthExceedsBuffer {
        offset: usize,
        length: u64,
        available: usize,
    },
    NotLengthDelimited {
        wire_type: u8,
    },
    InvalidUtf8 {
        valid_up_to: usize,
    },
}

impl fmt::Display for WireError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            WireError::UnexpectedEof { offset } => {
                write!(f, "unexpected end of buffer at offset {offset}")
            }
            WireError::VarintOverflow { offset } => {
                write!(f, "varint overflows 64 bits at offset {offset}")
            }
            WireError::ZeroFieldNumber { offset } => {
                write!(f, "invalid field number 0 at offset {offset}")
            }
            WireError::FieldNumberTooLarge { offset } => {
                write!(f, "field number exceeds 536870911 at offset {offset}")
            }
            WireError::InvalidWireType { offset, wire_type } => {
                write!(f, "unsupported wire type {wire_type} at offset {offset}")
            }
            WireError::LengthExceedsBuffer {
                offset,
                length,
                available,
            } => {
                write!(
                    f,
                    "length-delimited payload of {length} bytes exceeds remaining {available} bytes at offset {offset}"
                )
            }
            WireError::NotLengthDelimited { wire_type } => {
                write!(f, "field is not length-delimited (wire type {wire_type})")
            }
            WireError::InvalidUtf8 { valid_up_to } => {
                write!(f, "invalid UTF-8: valid up to byte {valid_up_to}")
            }
        }
    }
}

impl std::error::Error for WireError {}

fn read_varint(buf: &[u8], start_offset: usize) -> Result<(u64, usize), WireError> {
    let mut value: u64 = 0;
    let mut shift: u32 = 0;
    let mut pos = start_offset;

    for _ in 0..10 {
        let Some(&byte) = buf.get(pos) else {
            return Err(WireError::UnexpectedEof {
                offset: start_offset,
            });
        };
        pos += 1;

        let low = byte & 0x7F;
        if shift == 63 && low > 1 {
            return Err(WireError::VarintOverflow {
                offset: start_offset,
            });
        }

        value |= u64::from(low).wrapping_shl(shift);
        if (byte & 0x80) == 0 {
            return Ok((value, pos));
        }
        shift += 7;
    }

    Err(WireError::VarintOverflow {
        offset: start_offset,
    })
}

impl<'a> WireMessage<'a> {
    pub fn parse(buf: &'a [u8]) -> Result<Self, WireError> {
        let mut fields = Vec::new();
        let mut offset = 0usize;

        while offset < buf.len() {
            let tag_offset = offset;
            let (tag, after_tag) = read_varint(buf, tag_offset)?;
            offset = after_tag;

            let raw_field_number = tag >> 3;
            if raw_field_number == 0 {
                return Err(WireError::ZeroFieldNumber { offset: tag_offset });
            }
            if raw_field_number > u64::from(MAX_FIELD_NUMBER) {
                return Err(WireError::FieldNumberTooLarge { offset: tag_offset });
            }
            let number = raw_field_number as u32;

            let wire_type_raw = (tag & 0x07) as u8;
            let wire_type = match wire_type_raw {
                0 => WireType::Varint,
                1 => WireType::Fixed64,
                2 => WireType::LengthDelimited,
                5 => WireType::Fixed32,
                other => {
                    return Err(WireError::InvalidWireType {
                        offset: tag_offset,
                        wire_type: other,
                    });
                }
            };

            let value = match wire_type {
                WireType::Varint => {
                    let (v, next) = read_varint(buf, offset)?;
                    offset = next;
                    WireValue::Varint(v)
                }
                WireType::Fixed64 => {
                    let Some(slice) = buf.get(offset..offset + 8) else {
                        return Err(WireError::UnexpectedEof { offset });
                    };
                    let mut arr = [0u8; 8];
                    arr.copy_from_slice(slice);
                    offset += 8;
                    WireValue::Fixed64(u64::from_le_bytes(arr))
                }
                WireType::LengthDelimited => {
                    let (len_u64, payload_offset) = read_varint(buf, offset)?;
                    offset = payload_offset;
                    let available = buf.len() - offset;
                    if len_u64 > available as u64 {
                        return Err(WireError::LengthExceedsBuffer {
                            offset,
                            length: len_u64,
                            available,
                        });
                    }
                    let len = len_u64 as usize;
                    let slice = &buf[offset..offset + len];
                    offset += len;
                    WireValue::LengthDelimited(slice)
                }
                WireType::Fixed32 => {
                    let Some(slice) = buf.get(offset..offset + 4) else {
                        return Err(WireError::UnexpectedEof { offset });
                    };
                    let mut arr = [0u8; 4];
                    arr.copy_from_slice(slice);
                    offset += 4;
                    WireValue::Fixed32(u32::from_le_bytes(arr))
                }
            };

            fields.push(WireField {
                number,
                wire_type,
                value,
            });
        }

        Ok(WireMessage { fields })
    }

    pub fn field(&self, number: u32) -> Option<&WireField<'a>> {
        self.fields.iter().find(|f| f.number == number)
    }

    pub fn fields_with_number(&self, number: u32) -> impl Iterator<Item = &WireField<'a>> {
        self.fields.iter().filter(move |f| f.number == number)
    }
}

impl<'a> WireField<'a> {
    pub fn as_str(&self) -> Result<&'a str, WireError> {
        match self.value {
            WireValue::LengthDelimited(bytes) => {
                std::str::from_utf8(bytes).map_err(|e| WireError::InvalidUtf8 {
                    valid_up_to: e.valid_up_to(),
                })
            }
            _ => Err(WireError::NotLengthDelimited {
                wire_type: self.wire_type as u8,
            }),
        }
    }

    pub fn as_nested(&self) -> Result<WireMessage<'a>, WireError> {
        match self.value {
            WireValue::LengthDelimited(bytes) => WireMessage::parse(bytes),
            _ => Err(WireError::NotLengthDelimited {
                wire_type: self.wire_type as u8,
            }),
        }
    }

    pub fn inspect_delimited(&self) -> Result<DelimitedView<'a>, WireError> {
        let bytes = match self.value {
            WireValue::LengthDelimited(bytes) => bytes,
            _ => {
                return Err(WireError::NotLengthDelimited {
                    wire_type: self.wire_type as u8,
                });
            }
        };

        let clean_text = match std::str::from_utf8(bytes) {
            Ok(s)
                if !s
                    .chars()
                    .any(|c| c.is_control() && c != '\n' && c != '\r' && c != '\t') =>
            {
                Some(s)
            }
            _ => None,
        };

        let nested = match WireMessage::parse(bytes) {
            Ok(msg) if !msg.fields.is_empty() => Some(msg),
            _ => None,
        };

        match (clean_text, nested) {
            (Some(text), Some(nested)) => Ok(DelimitedView::Ambiguous { text, nested }),
            (Some(text), None) => Ok(DelimitedView::CleanText(text)),
            (None, Some(nested)) => Ok(DelimitedView::Nested(nested)),
            (None, None) => Ok(DelimitedView::Binary(bytes)),
        }
    }
}
