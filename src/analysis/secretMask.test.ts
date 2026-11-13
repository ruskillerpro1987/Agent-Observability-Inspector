// SYNTHETIC-FIXTURE: выдуманные тестовые секреты (повторы символов/счётчики) для проверки контракта maskSecrets/maskDeep, спецификация: docs/tasks/step_6.1_tz.md (п.1, п.5).
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { SECRET_MARK, maskDeep, maskSecrets } from './secretMask';

const MARK = '[скрыто]';

const GH_P = `ghp_${'A1'.repeat(15)}`; // 4 + 30
const GH_O = `gho_${'B2'.repeat(15)}`;
const GH_U = `ghu_${'C3'.repeat(15)}`;
const GH_S = `ghs_${'D4'.repeat(15)}`;
const GH_R = `ghr_${'E5'.repeat(15)}`;
const GH_PAT = `github_pat_${'Ab_1'.repeat(5)}`; // 11 + 20
const OPENAI_SK = `sk-${'ab12'.repeat(5)}`; // 3 + 20 (with digits)
const GOOGLE_API = `AIza${'A1_b-'.repeat(7)}`; // 4 + 35
const AWS_KEY = `AKIA${'0A1B'.repeat(4)}`; // 4 + 16
const SLACK_A = `xoxa-${'12ab-'.repeat(2)}`; // 5 + 10
const SLACK_B = `xoxb-${'12ab-'.repeat(2)}`;
const SLACK_P = `xoxp-${'12ab-'.repeat(2)}`;
const SLACK_R = `xoxr-${'12ab-'.repeat(2)}`;
const SLACK_S = `xoxs-${'12ab-'.repeat(2)}`;
const JWT_TOK = `eyJ${'A1_b-c2D'}.eyJ${'E3_f-g4H'}.${'I5_j-k6L'}`; // 8, 8, 8
const GOOGLE_OAUTH = `ya29.${'aB1_c-D2eF'.repeat(2)}`; // 5 + 20
const NPM_TOK = `npm_${'aB12'.repeat(9)}`; // 4 + 36
const BEARER_TOK = 'aB1._~+/=-'.repeat(2); // 20

describe('secretMask: SECRET_MARK и базовые правила R1–R3', () => {
  it('SECRET_MARK равен "[скрыто]"', () => {
    expect(SECRET_MARK).toBe(MARK);
  });

  it('R1: закрытый ключ с BEGIN и END заменяется целиком; ближайший END ограничивает блок', () => {
    const single = `до\n-----BEGIN RSA PRIVATE KEY-----\n${'ABCD'.repeat(8)}\n-----END RSA PRIVATE KEY-----\nпосле`;
    expect(maskSecrets(single)).toEqual({ text: `до\n${MARK}\nпосле`, count: 1 });

    const two =
      `-----BEGIN RSA PRIVATE KEY-----\n${'AA11'.repeat(4)}\n-----END RSA PRIVATE KEY-----\n` +
      `между\n` +
      `-----BEGIN EC PRIVATE KEY-----\n${'BB22'.repeat(4)}\n-----END EC PRIVATE KEY-----`;
    expect(maskSecrets(two)).toEqual({ text: `${MARK}\nмежду\n${MARK}`, count: 2 });
  });

  it('R1: закрытый ключ без строки END скрывается до конца текста', () => {
    const noEnd = `ключ:\n-----BEGIN EC PRIVATE KEY-----\n${'XYZ1'.repeat(6)}\nхвост`;
    expect(maskSecrets(noEnd)).toEqual({ text: `ключ:\n${MARK}`, count: 1 });
  });

  it('R2: пароль в URL скрывается, схема, логин и хост остаются', () => {
    expect(maskSecrets('git clone https://bob:MySecr3tPass@host/repo.git')).toEqual({
      text: `git clone https://bob:${MARK}@host/repo.git`,
      count: 1,
    });
    expect(maskSecrets('postgres://admin:PgPass123@db.local:5432/app')).toEqual({
      text: `postgres://admin:${MARK}@db.local:5432/app`,
      count: 1,
    });
    expect(maskSecrets('https://bob@host:8080/path')).toEqual({
      text: 'https://bob@host:8080/path',
      count: 0,
    });
  });

  it('R3: Bearer и bearer с токеном 8+ скрывают только токен; 7 символов и без границы слева — не скрываются', () => {
    expect(maskSecrets(`Authorization: Bearer ${BEARER_TOK}`)).toEqual({
      text: `Authorization: Bearer ${MARK}`,
      count: 1,
    });
    expect(maskSecrets('bearer 12345678')).toEqual({
      text: `bearer ${MARK}`,
      count: 1,
    });
    expect(maskSecrets('Authorization: Bearer 1234567')).toEqual({
      text: 'Authorization: Bearer 1234567',
      count: 0,
    });
    expect(maskSecrets('xBearer 12345678')).toEqual({
      text: 'xBearer 12345678',
      count: 0,
    });
  });
});

describe('secretMask: R4 — все форматы таблицы и граничные отрицательные случаи', () => {
  it.each([
    ['GitHub ghp_', `t=${GH_P}`, `t=${MARK}`],
    ['GitHub gho_', `t ${GH_O}`, `t ${MARK}`],
    ['GitHub ghu_', `t ${GH_U}`, `t ${MARK}`],
    ['GitHub ghs_', `t ${GH_S}`, `t ${MARK}`],
    ['GitHub ghr_', `t ${GH_R}`, `t ${MARK}`],
    ['GitHub fine-grained', `pat: ${GH_PAT}`, `pat: ${MARK}`],
    ['OpenAI / Anthropic', `use ${OPENAI_SK}!`, `use ${MARK}!`],
    ['Google API', `key ${GOOGLE_API}`, `key ${MARK}`],
    ['AWS', `aws ${AWS_KEY}`, `aws ${MARK}`],
    ['Slack xoxa-', `s ${SLACK_A}`, `s ${MARK}`],
    ['Slack xoxb-', `s ${SLACK_B}`, `s ${MARK}`],
    ['Slack xoxp-', `s ${SLACK_P}`, `s ${MARK}`],
    ['Slack xoxr-', `s ${SLACK_R}`, `s ${MARK}`],
    ['Slack xoxs-', `s ${SLACK_S}`, `s ${MARK}`],
    ['JWT', `jwt ${JWT_TOK}`, `jwt ${MARK}`],
    ['Google OAuth', `oauth ${GOOGLE_OAUTH}`, `oauth ${MARK}`],
    ['npm', `npm ${NPM_TOK}`, `npm ${MARK}`],
  ])('R4 положительный пример (%s)', (_name, input, expected) => {
    expect(maskSecrets(input)).toEqual({ text: expected, count: 1 });
  });

  it.each([
    ['GitHub длина - 1 (29)', `ghp_${'A1'.repeat(14)}A`],
    ['GitHub без границы слева', `x${GH_P}`],
    ['GitHub fine-grained длина - 1 (19)', `github_pat_${'Ab_1'.repeat(4)}Ab_`],
    ['GitHub fine-grained без границы слева', `a${GH_PAT}`],
    ['OpenAI sk- длина - 1 (19)', `sk-${'ab12'.repeat(4)}ab1`],
    ['OpenAI sk- без границы слева', `x${OPENAI_SK}`],
    ['OpenAI sk- без цифры', 'sk-abcd_efgh-ijklm_nopq'],
    ['Google API длина - 1 (34)', `AIza${'A1_b-'.repeat(6)}A1_b`],
    ['Google API без границы слева', `1${GOOGLE_API}`],
    ['AWS длина - 1 (15)', `AKIA${'0A1B'.repeat(3)}0A1`],
    ['AWS без границы слева', `x${AWS_KEY}`],
    ['Slack длина - 1 (9)', 'xoxb-12ab-12ab'],
    ['Slack без границы слева', `a${SLACK_B}`],
    ['JWT часть 1 длина - 1 (7)', `eyJA1_b-c2.eyJE3_f-g4H.I5_j-k6L`],
    ['JWT часть 2 длина - 1 (7)', `eyJA1_b-c2D.eyJE3_f-g4.I5_j-k6L`],
    ['JWT часть 3 длина - 1 (7)', `eyJA1_b-c2D.eyJE3_f-g4H.I5_j-k6`],
    ['JWT без границы слева', `x${JWT_TOK}`],
    ['Google OAuth длина - 1 (19)', `ya29.${'aB1_c-D2eF'}aB1_c-D2e`],
    ['Google OAuth без границы слева', `a${GOOGLE_OAUTH}`],
    ['npm длина - 1 (35)', `npm_${'aB12'.repeat(8)}aB1`],
    ['npm без границы слева', `_${NPM_TOK}`],
  ])('R4 граница НЕ срабатывает (%s)', (_name, input) => {
    expect(maskSecrets(input)).toEqual({ text: input, count: 0 });
  });
});

describe('secretMask: R5 — именованные значения и свойства (п.1.2)', () => {
  it('R5: три вида значения (двойные кавычки, одинарные, без кавычек с цифрой)', () => {
    expect(maskSecrets('"api_key": "sec_val_a"')).toEqual({
      text: `"api_key": "${MARK}"`,
      count: 1,
    });
    expect(maskSecrets("$env:X_TOKEN = 'val_abcd'")).toEqual({
      text: `$env:X_TOKEN = '${MARK}'`,
      count: 1,
    });
    expect(maskSecrets('API_KEY=val12345')).toEqual({
      text: `API_KEY=${MARK}`,
      count: 1,
    });
    expect(maskSecrets('password="abcdefgh"')).toEqual({
      text: `password="${MARK}"`,
      count: 1,
    });
  });

  it('R5: прочие суффиксы имён и составное имя с точкой/дефисом', () => {
    expect(maskSecrets('x-api-key: "my_key_12"')).toEqual({
      text: `x-api-key: "${MARK}"`,
      count: 1,
    });
    expect(maskSecrets('apikey=key12345')).toEqual({ text: `apikey=${MARK}`, count: 1 });
    expect(maskSecrets('client_secret="sec_value"')).toEqual({
      text: `client_secret="${MARK}"`,
      count: 1,
    });
    expect(maskSecrets('db.password=pass1234')).toEqual({
      text: `db.password=${MARK}`,
      count: 1,
    });
    expect(maskSecrets('passwd=pass1234')).toEqual({ text: `passwd=${MARK}`, count: 1 });
    expect(maskSecrets('pwd=pass1234')).toEqual({ text: `pwd=${MARK}`, count: 1 });
    expect(maskSecrets('private_key="priv_val"')).toEqual({
      text: `private_key="${MARK}"`,
      count: 1,
    });
    expect(maskSecrets('private-key="priv_val"')).toEqual({
      text: `private-key="${MARK}"`,
      count: 1,
    });
  });

  it('R5: значение из 7 символов не скрывается ни в одном виде', () => {
    for (const s of ['API_KEY=val1234', 'API_KEY="1234567"', "$env:X_TOKEN = '1234567'"]) {
      expect(maskSecrets(s), s).toEqual({ text: s, count: 0 });
    }
  });

  it('R5: значение без кавычек и без цифры не скрывается; max_tokens / TOKEN_LIMIT / tokens не срабатывают', () => {
    for (const s of [
      'API_KEY=abcdefgh',
      'max_tokens: 123456789',
      'TOKEN_LIMIT = 123456789',
      'tokens=123456789',
    ]) {
      expect(maskSecrets(s), s).toEqual({ text: s, count: 0 });
    }
  });

  it.each([
    'const name = eqIdx === -1 ? token : token.slice(0, eqIdx);',
    'const token = candidateTokens[0];',
    'max_tokens: 123456789',
    'password: string;',
    'task-1234567890abcdefghijk',
  ])('п.1.2: нет ложного совпадения для «%s»', (line) => {
    expect(maskSecrets(line)).toEqual({ text: line, count: 0 });
  });

  it('п.1.2: повторный вызов даёт тот же текст и count: 0 для всех правил R1–R5', () => {
    const samples = [
      `-----BEGIN RSA PRIVATE KEY-----\n${'ABCD'.repeat(8)}\n-----END RSA PRIVATE KEY-----`,
      'https://bob:MySecr3tPass@host',
      `Authorization: Bearer ${BEARER_TOK}`,
      `token=${GH_P}`,
      '"api_key": "sec_val_a"',
      "$env:X_TOKEN = 'val_abcd'",
      'API_KEY=val12345',
    ];
    for (const s of samples) {
      const first = maskSecrets(s);
      expect(first.count).toBe(1);
      const second = maskSecrets(first.text);
      expect(second).toEqual({ text: first.text, count: 0 });
    }
  });

  it('п.1.2: один секрет под двумя правилами считается 1 раз (count: 1)', () => {
    expect(maskSecrets(`GITHUB_TOKEN=${GH_P}`)).toEqual({
      text: `GITHUB_TOKEN=${MARK}`,
      count: 1,
    });
    expect(maskSecrets(`Authorization: Bearer ${OPENAI_SK}`)).toEqual({
      text: `Authorization: Bearer ${MARK}`,
      count: 1,
    });
    expect(maskSecrets(`https://bob:${GH_P}@host`)).toEqual({
      text: `https://bob:${MARK}@host`,
      count: 1,
    });
  });

  it('п.1.2: два разных секрета в одной строке дают count: 2', () => {
    const input = `API_KEY=val12345 && curl -H "Authorization: Bearer ${BEARER_TOK}"`;
    expect(maskSecrets(input)).toEqual({
      text: `API_KEY=${MARK} && curl -H "Authorization: Bearer ${MARK}"`,
      count: 2,
    });
  });

  it('п.1.2: текст без секретов возвращается без изменений с count: 0', () => {
    const clean = 'Обычный лог: Tests 30 passed (30), commit abc1234';
    expect(maskSecrets(clean)).toEqual({ text: clean, count: 0 });
  });
});

describe('secretMask: maskDeep', () => {
  it('маскирует строки во вложенных объектах и массивах, сохраняя ключи, их порядок и примитивы, без мутации входа', () => {
    const secretKey = GH_P;
    const input = {
      [secretKey]: 'clean',
      num: 42,
      zero: 0,
      flagFalse: false,
      flagTrue: true,
      nil: null,
      undef: undefined,
      nested: [
        'ok',
        {
          cmd: `curl -H "Authorization: Bearer ${BEARER_TOK}"`,
          inner: ['API_KEY=val12345', 7, null],
        },
        `https://bob:Pass1234@host`,
      ],
    };
    const snapshot = structuredClone(input);

    const res = maskDeep(input);

    expect(res.count).toBe(3);
    expect(res.value).not.toBe(input);
    expect(res.value.nested).not.toBe(input.nested);
    expect(Object.keys(res.value)).toEqual(Object.keys(input));
    expect(res.value[secretKey]).toBe('clean');
    expect(res.value.num).toBe(42);
    expect(res.value.zero).toBe(0);
    expect(res.value.flagFalse).toBe(false);
    expect(res.value.flagTrue).toBe(true);
    expect(res.value.nil).toBeNull();
    expect(res.value.undef).toBeUndefined();
    expect(res.value.nested).toEqual([
      'ok',
      {
        cmd: `curl -H "Authorization: Bearer ${MARK}"`,
        inner: [`API_KEY=${MARK}`, 7, null],
      },
      `https://bob:${MARK}@host`,
    ]);

    // Исходный объект не изменился
    expect(input).toEqual(snapshot);
  });
});
