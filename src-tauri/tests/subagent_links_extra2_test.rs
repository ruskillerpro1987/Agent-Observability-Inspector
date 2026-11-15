// Доп. тест верификатора к шагу 9.2 (после мутаций по коду агента 7f1921f). Написан верификатором; агент не имеет права его менять.
// SYNTHETIC-FIXTURE: собранные вручную шаги, спецификация: docs/tasks/step_9.2_tz.md п.2.4 (пробельные: ` `, `\t`, `\r`, `\n`).
// X5 — каждый из четырёх пробельных символов допустим и до `:`, и после него (мутант «без \t после двоеточия» выживал).
use antigravity_inspector_lib::domain::{DecodedStep, StepType, ToolCallInfo, ToolResultInfo};
use antigravity_inspector_lib::engine::subagent_links::link_subagents;
use serde_json::json;

fn steps(text: &str) -> Vec<DecodedStep> {
    let base = |idx: i64| DecodedStep {
        idx,
        step_type: StepType::ModelTurn,
        status: 3,
        user_prompt: None,
        thoughts: None,
        final_response: None,
        tool_calls: Vec::new(),
        tool_result: None,
    };
    let mut call = base(1);
    call.tool_calls.push(ToolCallInfo {
        call_id: "c1".to_string(),
        tool_name: "invoke_subagent".to_string(),
        arguments: json!({"Prompt": "p"}).as_object().unwrap().clone(),
    });
    let mut result = base(2);
    result.step_type = StepType::ToolResult;
    result.tool_result = Some(ToolResultInfo {
        call_id: "c1".to_string(),
        tool_name: "invoke_subagent".to_string(),
        status: 3,
        text: text.to_string(),
        exit_code: None,
        file_range: None,
    });
    vec![call, result]
}

#[test]
fn x5_each_whitespace_before_and_after_colon() {
    for ws in [" ", "\t", "\r", "\n", " \t\r\n"] {
        for (before, after) in [(ws, ""), ("", ws), (ws, ws)] {
            let text = format!("{{\"conversationId\"{before}:{after}\"abc-1\"}}");
            let out = link_subagents(&steps(&text), &[], None);
            assert!(out.problems.is_empty(), "{text:?}: {:?}", out.problems);
            assert_eq!(out.subagents.len(), 1, "{text:?}");
            assert_eq!(out.subagents[0].conversation_id, "abc-1", "{text:?}");
        }
    }
}
