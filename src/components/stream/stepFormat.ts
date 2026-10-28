export const RESULT_PREVIEW_LIMIT = 300;
export const PRE_MAX_HEIGHT = 240;

export function formatArgument(value: unknown): string {
  return typeof value === 'string' ? value : JSON.stringify(value, null, 2);
}
