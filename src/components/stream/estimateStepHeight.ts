import type { DecodedStep } from '../../types/domain';
import { formatArgument, PRE_MAX_HEIGHT, RESULT_PREVIEW_LIMIT } from './stepFormat';

export const LINE_HEIGHT = 18;
export const PRE_PADDING = 16;
export const CARD_BASE = 56;
export const CARD_GAP = 8;
export const SECTION_BASE = 24;
export const CALL_BASE = 80;
export const ARG_BASE = 32;
export const NO_ARGS = 24;
export const RESULT_BASE = 120;
export const NOTE_ROW = 24;

function block(text: string): number {
  return Math.min(PRE_MAX_HEIGHT, text.split('\n').length * LINE_HEIGHT + PRE_PADDING);
}

export function estimateStepHeight(step: DecodedStep): number {
  let h = CARD_BASE + CARD_GAP;

  if (step.user_prompt !== null) {
    h += SECTION_BASE + block(step.user_prompt);
  }

  if (step.final_response !== null) {
    h += SECTION_BASE + block(step.final_response);
  }

  for (const call of step.tool_calls) {
    h += CALL_BASE;
    const values = Object.values(call.arguments);
    if (values.length === 0) {
      h += NO_ARGS;
    } else {
      for (const value of values) {
        h += ARG_BASE + block(formatArgument(value));
      }
    }
  }

  if (step.tool_result !== null) {
    const r = step.tool_result;
    const truncated = r.text.length > RESULT_PREVIEW_LIMIT;
    const shown = truncated ? r.text.slice(0, RESULT_PREVIEW_LIMIT) : r.text;
    h += RESULT_BASE + block(shown);
    if (truncated) {
      h += NOTE_ROW;
    }
    if (r.exit_code !== null) {
      h += NOTE_ROW;
    }
    if (r.file_range !== null) {
      h += NOTE_ROW;
    }
  }

  return h;
}
