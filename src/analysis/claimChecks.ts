const SENTENCE_SPLIT_RE = /(?<=[.!?])\s+(?=[A-ZА-ЯЁ])|;\s+/;
const HEADING_RE = /^\s*#{1,6}\s+(.*)$/;
const SKIP_HEADING_RE = /не\s+проверялось|вне\s+репозитория/i;

export function claimLines(raw: string): string[] {
  const withoutCode = raw.replace(/```[\s\S]*?```/g, '');
  const result: string[] = [];
  let skipSection = false;

  for (const rawLine of withoutCode.split(/\r?\n/)) {
    const headMatch = HEADING_RE.exec(rawLine);
    if (headMatch) {
      skipSection = SKIP_HEADING_RE.test(headMatch[1]);
      continue;
    }
    if (skipSection) {
      continue;
    }
    for (const part of rawLine.split(SENTENCE_SPLIT_RE)) {
      const trimmed = part.trim();
      if (trimmed !== '') {
        result.push(trimmed);
      }
    }
  }

  return result;
}
