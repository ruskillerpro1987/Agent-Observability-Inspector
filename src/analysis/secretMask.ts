export const SECRET_MARK = '[скрыто]';

const R1_PRIVATE_KEY_RE =
  /-----BEGIN [A-Z ]*PRIVATE KEY-----(?:[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----|[\s\S]*)/g;

const R2_URL_PASSWORD_RE =
  /(?<![A-Za-z0-9_])([a-zA-Z][a-zA-Z0-9+.-]*:\/\/[^\s/:@]+:)([^\s/@]+)(@)/g;

const R3_BEARER_RE = /(?<![A-Za-z0-9_])((?:Bearer|bearer)\s+)([A-Za-z0-9._~+/=-]{8,})/g;

const R4_KNOWN_KEY_RE =
  /(?<![A-Za-z0-9_])(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|sk-(?=[A-Za-z0-9_-]*[0-9])[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{35}|AKIA[0-9A-Z]{16}|xox[abprs]-[0-9A-Za-z-]{10,}|eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}|ya29\.[0-9A-Za-z_-]{20,}|npm_[A-Za-z0-9]{36})/g;

const R5_NAME_SUFFIX =
  '(?:api_key|api-key|apikey|secret|token|password|passwd|pwd|private_key|private-key)';
const R5_NAMED_VALUE_RE = new RegExp(
  `((?<![A-Za-z0-9_.-])[A-Za-z0-9_.-]*${R5_NAME_SUFFIX}(?![A-Za-z0-9_])["']?[ \\t]*[:=][ \\t]*)(?:"([^"\\r\\n]{8,})"|'([^'\\r\\n]{8,})'|((?=[^\\s"'\`,;()\\[\\]{}<>]*[0-9])[^\\s"'\`,;()\\[\\]{}<>]{8,}))`,
  'gi',
);

export function maskSecrets(text: string): { text: string; count: number } {
  let count = 0;

  // R1: закрытые ключи
  let out = text.replace(R1_PRIVATE_KEY_RE, () => {
    count += 1;
    return SECRET_MARK;
  });

  // R2: пароль в URL (уже скрытый SECRET_MARK не трогаем)
  out = out.replace(R2_URL_PASSWORD_RE, (full, prefix: string, pass: string, at: string) => {
    if (pass === SECRET_MARK) {
      return full;
    }
    count += 1;
    return `${prefix}${SECRET_MARK}${at}`;
  });

  // R3: Bearer-токен
  out = out.replace(R3_BEARER_RE, (_full, prefix: string) => {
    count += 1;
    return `${prefix}${SECRET_MARK}`;
  });

  // R4: известные форматы ключей и токенов
  out = out.replace(R4_KNOWN_KEY_RE, () => {
    count += 1;
    return SECRET_MARK;
  });

  // R5: именованные значения (уже скрытый SECRET_MARK не трогаем)
  out = out.replace(
    R5_NAMED_VALUE_RE,
    (full, head: string, dq: string | undefined, sq: string | undefined, bare: string | undefined) => {
      if (dq !== undefined) {
        if (dq === SECRET_MARK) {
          return full;
        }
        count += 1;
        return `${head}"${SECRET_MARK}"`;
      }
      if (sq !== undefined) {
        if (sq === SECRET_MARK) {
          return full;
        }
        count += 1;
        return `${head}'${SECRET_MARK}'`;
      }
      if (bare !== undefined) {
        if (bare === SECRET_MARK) {
          return full;
        }
        count += 1;
        return `${head}${SECRET_MARK}`;
      }
      return full;
    },
  );

  return { text: out, count };
}

export function maskDeep<T>(value: T): { value: T; count: number } {
  let total = 0;

  const visit = (node: unknown): unknown => {
    if (typeof node === 'string') {
      const res = maskSecrets(node);
      total += res.count;
      return res.text;
    }
    if (Array.isArray(node)) {
      return node.map((item) => visit(item));
    }
    if (node !== null && typeof node === 'object') {
      const proto = Object.getPrototypeOf(node);
      if (proto === Object.prototype || proto === null) {
        const record = node as Record<string, unknown>;
        const cloned: Record<string, unknown> = {};
        for (const key of Object.keys(record)) {
          cloned[key] = visit(record[key]);
        }
        return cloned;
      }
    }
    return node;
  };

  return { value: visit(value) as T, count: total };
}
