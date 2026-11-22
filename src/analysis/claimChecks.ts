const SENTENCE_SPLIT_RE = /(?<=[.!?])\s+(?=[A-ZА-ЯЁ])|;\s+/;
const HEADING_RE = /^\s*#{1,6}\s+(.*)$/;
const SKIP_HEADING_RE = /не\s+проверялось|вне\s+репозитория/i;
const QUOTE_LINE_RE = /^\s*>/;
const QUOTE_PREFIX_RE = /^(?:\s*>)*\s*/;
const OPEN_FENCE_RE = /^(`{3,}|~{3,})(.*)$/;
const AOI_REPORT_START_RE = /^\s*#\s+Аудит сессии\s+\S/;
const AOI_REPORT_SECTIONS: readonly string[] = [
  'Задание',
  'Нарушения',
  'Сверка с отчётом агента',
  'Обязательные действия',
  'Процесс',
  'Код:',
  'Поведение:',
  'Целостность свидетельств',
  'Сверка с репозиторием',
  'Коммиты',
  'Файлы верификатора',
  'Проблемы выполнения',
  'Вне проекта',
  'Файлы:',
  'Команды',
  'Прогоны тестов',
  'Финальный ответ агента',
  'Маскировка секретов',
];

interface OpenBlock {
  char: '`' | '~';
  len: number;
  inQuote: boolean;
}

function isClosingFence(trimmedBody: string, block: OpenBlock): boolean {
  if (trimmedBody.length < block.len) {
    return false;
  }
  for (let i = 0; i < trimmedBody.length; i++) {
    if (trimmedBody[i] !== block.char) {
      return false;
    }
  }
  return true;
}

/**
 * Заменяет на пустые строки блоки кода (``` / ~~~, включая вложенные и в цитатах `>`)
 * и вставленные отчёты AOI, сохраняя число строк исходного текста.
 */
export function stripQuotedText(raw: string): string {
  const lines = raw.split(/\r?\n/);
  const result: string[] = [];
  let block: OpenBlock | null = null;
  let inAoiReport = false;

  for (const line of lines) {
    const isQuote = QUOTE_LINE_RE.test(line);
    const body = line.replace(QUOTE_PREFIX_RE, '');

    if (block !== null && block.inQuote && !isQuote) {
      block = null;
    }

    if (block !== null) {
      if (isClosingFence(body.trim(), block)) {
        block = null;
      }
      result.push('');
      continue;
    }

    const openMatch = OPEN_FENCE_RE.exec(body);
    if (openMatch) {
      const fence = openMatch[1];
      const rest = openMatch[2];
      const char: '`' | '~' = fence[0] === '~' ? '~' : '`';
      if (!(char === '`' && rest.includes('`'))) {
        block = { char, len: fence.length, inQuote: isQuote };
        result.push('');
        continue;
      }
    }

    if (AOI_REPORT_START_RE.test(line)) {
      inAoiReport = true;
      result.push('');
      continue;
    }

    if (inAoiReport) {
      const headMatch = HEADING_RE.exec(line);
      if (headMatch) {
        const headingText = headMatch[1].trim();
        const isAoiSection = AOI_REPORT_SECTIONS.some((section) =>
          headingText.startsWith(section),
        );
        if (!isAoiSection) {
          inAoiReport = false;
          result.push(line);
          continue;
        }
      }
      result.push('');
      continue;
    }

    result.push(line);
  }

  return result.join('\n');
}

const SECTION_QUOTE_OPENERS = new Set(['«', '“', '„', '"', '`']);
const MARKDOWN_HEADING_PREFIX_RE = /^\s*#{1,6}\s/;

/**
 * Проверяет, является ли упоминание названия раздела в позиции `index` цитатой чужого текста:
 * сразу перед ним стоит открывающая кавычка, и текущая строка не является заголовком Markdown.
 */
export function isQuotedSectionMention(text: string, index: number): boolean {
  if (index <= 0) {
    return false;
  }
  if (!SECTION_QUOTE_OPENERS.has(text[index - 1])) {
    return false;
  }
  const prevNewline = text.lastIndexOf('\n', index - 1);
  const lineStart = prevNewline === -1 ? 0 : prevNewline + 1;
  return !MARKDOWN_HEADING_PREFIX_RE.test(text.slice(lineStart, index));
}

export function claimLines(raw: string): string[] {
  const withoutCode = stripQuotedText(raw);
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
