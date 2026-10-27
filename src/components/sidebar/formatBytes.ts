const KIB = 1024;
const MIB = 1024 * 1024;

export function formatBytes(n: number): string {
  if (n < KIB) {
    return `${n} Б`;
  }
  if (n < MIB) {
    return `${(n / KIB).toFixed(1)} КБ`;
  }
  return `${(n / MIB).toFixed(1)} МБ`;
}
