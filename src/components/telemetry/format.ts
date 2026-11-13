/** Форматирует целое неотрицательное число с неразрывным пробелом U+00A0 между группами по 3 цифры. */
export function formatCount(n: number): string {
  if (!Number.isInteger(n) || n < 0) {
    return String(n);
  }
  const digits = String(n);
  if (digits.length <= 3) {
    return digits;
  }
  const parts: string[] = [];
  for (let end = digits.length; end > 0; end -= 3) {
    const start = Math.max(0, end - 3);
    parts.push(digits.slice(start, end));
  }
  return parts.reverse().join('\u00A0');
}
