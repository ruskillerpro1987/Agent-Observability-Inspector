// Документация AOI: README.md, docs/guide/**, docs/architecture.md, LICENSE (задача «Документация», тест верификатора).
// Тест сверяет тексты с кодом: инструменты MCP берутся из src/analysis/mcpServer.ts, команды npm — из package.json,
// пути и ссылки — с диском. Новый инструмент или переименованный файл без правки документации делает тест красным.
// DOCS-2: карта файлов кода в architecture.md (список файлов — с диска), записи решений docs/decisions (список —
// docs/tasks/docs_2_decisions.md), описание формата базы (таблицы — из SQL-запросов кода на Rust).
import './_guard.mjs';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = process.cwd();
const read = (p: string) => readFileSync(resolve(ROOT, p), 'utf8');

const DOCS = [
  'README.md',
  'docs/guide/install.md',
  'docs/guide/install_agent.md',
  'docs/guide/usage.md',
  'docs/architecture.md',
];
const INSTALLS = ['docs/guide/install.md', 'docs/guide/install_agent.md'];

// Файлы кода для карты: всё .ts/.tsx/.rs/.mjs в src, src-tauri/src, scripts, кроме тестов и объявлений типов.
const CODE_ROOTS = ['src', 'src-tauri/src', 'scripts'];
const CODE_EXT = /\.(ts|tsx|rs|mjs)$/;
const NOT_IN_MAP = /(\.test\.|\.spec\.|_tests\.rs$|\/tests?\/|\.d\.ts$)/;
function walk(dir: string): string[] {
  const out: string[] = [];
  for (const e of readdirSync(resolve(ROOT, dir), { withFileTypes: true })) {
    const p = `${dir}/${e.name}`;
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}
const CODE_FILES = CODE_ROOTS.flatMap(walk)
  .filter((p) => CODE_EXT.test(p) && !NOT_IN_MAP.test(p))
  .sort();

// Записи решений: номер-имя и файл кода, где решение сделано (docs/tasks/docs_2_decisions.md).
const ADRS: ReadonlyArray<readonly [file: string, code: string | null]> = [
  ['0001-read-only-session-db.md', 'src-tauri/src/engine/db_reader.rs'],
  ['0002-mcp-first-product.md', 'src/analysis/mcpServer.ts'],
  ['0003-aoi-report-contract.md', 'src/analysis/subagentCheck.ts'],
  ['0004-not-accepted-verdict.md', 'src/analysis/subagentCheck.ts'],
  ['0005-unverified-over-false-alarm.md', 'src/analysis/subagentCheck.ts'],
  ['0006-needs-attention-rule.md', 'src/analysis/subagentSummary.ts'],
  ['0007-btw-branches-no-db-rules.md', 'src/analysis/auditCli.ts'],
  ['0008-failed-file-access-not-counted.md', 'src/analysis/audit.ts'],
  ['0009-process-checks-need-evidence-script.md', 'src/analysis/processChecks.ts'],
  ['0010-mcp-audit-defaults.md', 'src/analysis/mcpServer.ts'],
  ['0011-protected-write-without-role-warning.md', 'src/analysis/audit.ts'],
  ['0012-capture-lines-confirm-test-count.md', 'src/analysis/audit.ts'],
  ['0013-fork-not-supported.md', 'src-tauri/src/engine/db_reader.rs'],
  ['0014-measure-driven-development.md', null],
  ['0015-build-claim-without-build-command.md', 'src/analysis/audit.ts'],
];
const ADR_DIR = 'docs/decisions';
const ADR_HEADINGS = ['## Контекст и проблема', '## Рассмотренные варианты', '## Принятое решение', '## Последствия'];

const SPEC = 'docs/ANTIGRAVITY_DB_PARSING_SPEC.md';
// Таблицы, которые код на Rust читает из баз Antigravity (FROM в SQL-запросах, без тестов).
const DB_TABLES = [
  ...new Set(
    walk('src-tauri/src')
      .filter((p) => p.endsWith('.rs') && !NOT_IN_MAP.test(p))
      .flatMap((p) => [...read(p).matchAll(/\bFROM\s+([a-z_]+)/g)].map((m) => m[1])),
  ),
].sort();

// Все тексты, которые сверяются с диском (ссылки, пути, npm run).
const DISK_DOCS = [
  ...DOCS,
  SPEC,
  `${ADR_DIR}/README.md`,
  // Без отбора по наличию на диске: число проверок до и после появления записи одинаково (красный гейт verify_task).
  ...ADRS.map(([f]) => `${ADR_DIR}/${f}`),
];

// Имена инструментов MCP — из кода, а не списком в тесте.
const TOOLS = [...read('src/analysis/mcpServer.ts').matchAll(/^\s*name: '([a-z_]+)',/gm)].map((m) => m[1]);

// SHA-256 текста LICENSE шаблона aoi-starter (ec58d3f), строки через \n.
const LICENSE_SHA256 = '45dd20b528deae9c39b236ea2569f688930e51ca1ede4237e41908b78c8ea73a';

const BUILD_CMD = 'cargo build --release --bin aoi_dump --manifest-path src-tauri/Cargo.toml';
const DUMP_TIMEOUT_MSG = 'aoi_dump не ответил за 120 с';

function existing(p: string): string {
  expect(existsSync(resolve(ROOT, p)), `нет файла ${p}`).toBe(true);
  return read(p);
}

// Пути проекта в `коде` и в блоках ```…```: каждое слово, начинающееся с папки проекта.
function repoPaths(text: string): string[] {
  const chunks = [
    ...[...text.matchAll(/```[^\n]*\n([\s\S]*?)```/g)].map((m) => m[1]),
    ...[...text.replace(/```[\s\S]*?```/g, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1]),
  ];
  const out = new Set<string>();
  for (const c of chunks) {
    for (const raw of c.split(/[\s"'(),=]+/)) {
      const w = raw.replace(/[.,;:)]+$/, '').replace(/:\d+$/, '').replace(/\/$/, '');
      if (!/^(src|src-tauri|scripts|docs|tests)\//.test(w)) continue;
      if (/[*<>{}$]/.test(w)) continue;
      if (w.startsWith('src-tauri/target/')) continue; // папка сборки, в репозитории её нет
      out.add(w);
    }
  }
  return [...out];
}

// Относительные ссылки и картинки: ](путь), src="путь", srcset="путь".
function relLinks(text: string): string[] {
  const all = [
    ...[...text.matchAll(/\]\(([^)\s]+)/g)].map((m) => m[1]),
    ...[...text.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((m) => m[1]),
  ];
  return all
    .filter((l) => !/^(https?:|mailto:|#)/.test(l))
    .map((l) => l.split('#')[0])
    .filter(Boolean);
}

describe('документация: файлы на месте', () => {
  it('инструменты MCP найдены в mcpServer.ts (иначе тест ничего не сверяет)', () => {
    expect(TOOLS.length).toBeGreaterThanOrEqual(6);
    expect(TOOLS).toContain('audit_session');
    expect(TOOLS).toContain('check_all_subagents');
  });

  it('LICENSE — MIT, текст как у шаблона aoi-starter', () => {
    const text = existing('LICENSE').replace(/\r\n/g, '\n');
    expect(createHash('sha256').update(text, 'utf8').digest('hex')).toBe(LICENSE_SHA256);
  });

  it('свой логотип AOI, не логотип шаблона', () => {
    const svg = existing('docs/assets/logo.svg');
    expect(svg).toContain('<svg');
    expect(svg).not.toContain('aria-label="aoi-starter"');
  });
});

describe('README.md', () => {
  it('ссылается на руководства, лицензию и логотип; называет все инструменты MCP', () => {
    const md = existing('README.md');
    for (const link of [
      '](docs/guide/install.md)',
      '](docs/guide/install_agent.md)',
      '](docs/guide/usage.md)',
      '](docs/VERIFIER_GUIDE.md)',
      '](docs/architecture.md)',
      '](LICENSE)',
      'docs/assets/logo.svg',
      'img.shields.io',
    ]) {
      expect(md, link).toContain(link);
    }
    for (const t of TOOLS) expect(md, t).toContain(`\`${t}\``);
  });

  it('нет устаревших обещаний «инициализируется на Шаге 0.1»', () => {
    expect(existing('README.md')).not.toMatch(/Шаге 0\.1|инициализируется на/);
  });
});

describe('инструкции установки (для человека и для агента)', () => {
  for (const f of INSTALLS) {
    it(`${f}: команды, конфиг и все инструменты — как в коде`, () => {
      const md = existing(f);
      for (const s of ['npm ci', BUILD_CMD, 'scripts/aoi_mcp.mjs', '~/.gemini/config/mcp_config.json', 'mcpServers', 'AOI_DUMP_BIN']) {
        expect(md, s).toContain(s);
      }
      for (const t of TOOLS) expect(md, t).toContain(`\`${t}\``);
      expect(md, 'версия Node.js').toMatch(/Node\.js 24/);
    });
  }

  it('install.md: текст ошибки при отсутствии aoi_dump и папка сессий — дословно из aoi_mcp.mjs', () => {
    const src = read('scripts/aoi_mcp.mjs');
    expect(src).toContain(DUMP_TIMEOUT_MSG);
    expect(src).toContain("join(homedir(), '.gemini', 'antigravity', 'conversations')");
    const md = existing('docs/guide/install.md');
    expect(md).toContain(DUMP_TIMEOUT_MSG);
    expect(md).toContain('.gemini/antigravity/conversations');
  });

  it('install_agent.md: пробный вызов list_sessions', () => {
    expect(existing('docs/guide/install_agent.md')).toMatch(/list_sessions[\s\S]{0,400}(пробн|проверк|провер)/i);
  });
});

describe('usage.md', () => {
  it('ссылается на подробное руководство и называет главный инструмент оркестратора', () => {
    const md = existing('docs/guide/usage.md');
    expect(md).toContain('](../VERIFIER_GUIDE.md)');
    expect(md).toContain('`check_all_subagents`');
  });
});

describe('architecture.md', () => {
  it('описывает настоящие части AOI', () => {
    const md = existing('docs/architecture.md');
    for (const p of ['src-tauri/src/engine', 'src/analysis', 'scripts/aoi_mcp.mjs', 'scripts/aoi_audit.mjs']) {
      expect(md, p).toContain(p);
    }
  });
});

describe('architecture.md: карта файлов кода', () => {
  it('файлы кода найдены на диске (иначе тест ничего не сверяет)', () => {
    expect(CODE_FILES.length).toBeGreaterThanOrEqual(100);
    expect(CODE_FILES).toContain('src/analysis/audit.ts');
    expect(CODE_FILES).toContain('src-tauri/src/engine/db_reader.rs');
    expect(CODE_FILES).toContain('scripts/aoi_mcp.mjs');
    expect(CODE_FILES.filter((p) => NOT_IN_MAP.test(p))).toEqual([]);
  });

  it('есть раздел «Карта файлов»', () => {
    expect(existing('docs/architecture.md')).toMatch(/^## .*Карта файлов/m);
  });

  it('каждый файл кода упомянут в `обратных кавычках` полным путём', () => {
    const md = existing('docs/architecture.md');
    expect(CODE_FILES.filter((p) => !md.includes(`\`${p}\``))).toEqual([]);
  });
});

describe('docs/decisions: записи решений', () => {
  it('все записи из списка верификатора на месте, других записей нет', () => {
    const onDisk = readdirSync(resolve(ROOT, ADR_DIR))
      .filter((f) => /^\d{4}-/.test(f) && f !== '0000-template.md')
      .sort();
    expect(onDisk).toEqual(ADRS.map(([f]) => f));
  });

  for (const [f, code] of ADRS) {
    it(`${f}: номер в заголовке, статус Accepted, разделы шаблона${code ? `, ссылка на ${code}` : ''}`, () => {
      const md = existing(`${ADR_DIR}/${f}`);
      expect(md.startsWith(`# ${f.slice(0, 4)}. `), 'заголовок «# NNNN. Название»').toBe(true);
      expect(md).toMatch(/\*\*Статус:\*\* Accepted\b/);
      expect(md).toMatch(/\*\*Дата:\*\* \d{4}-\d{2}-\d{2}/);
      for (const h of ADR_HEADINGS) expect(md, h).toContain(h);
      if (code) expect(md, code).toContain(`\`${code}\``);
    });
  }

  it('README.md папки ссылается на каждую запись', () => {
    const md = existing(`${ADR_DIR}/README.md`);
    for (const [f] of ADRS) expect(md, f).toContain(`](${f})`);
  });

  it('architecture.md ссылается на папку решений', () => {
    expect(existing('docs/architecture.md')).toContain('](decisions/README.md)');
  });
});

describe('описание формата базы Antigravity', () => {
  it('таблицы найдены в коде (иначе тест ничего не сверяет)', () => {
    expect(DB_TABLES).toContain('steps');
    expect(DB_TABLES).toContain('trajectory_meta');
    expect(DB_TABLES.length).toBeGreaterThanOrEqual(5);
  });

  it('описаны все таблицы, которые читает код', () => {
    const md = existing(SPEC);
    expect(DB_TABLES.filter((t) => !md.includes(`\`${t}\``) && !new RegExp(`^${t}\\(`, 'm').test(md))).toEqual([]);
  });

  it('ветки btw (trajectory_type 22), правила user_rules, Fork и parent_references', () => {
    const md = existing(SPEC);
    expect(md).toMatch(/trajectory_type[^\n]{0,200}\b22\b/);
    expect(md).toMatch(/btw/);
    expect(md).toContain('user_rules');
    expect(md).toMatch(/parent_references[\s\S]{0,600}Fork|Fork[\s\S]{0,600}parent_references/);
  });

  it('architecture.md ссылается на описание формата базы', () => {
    expect(existing('docs/architecture.md')).toContain('](ANTIGRAVITY_DB_PARSING_SPEC.md)');
  });
});

describe('сверка с диском', () => {
  for (const f of DISK_DOCS) {
    it(`${f}: все относительные ссылки и картинки существуют`, () => {
      const md = existing(f);
      const missing = relLinks(md).filter((l) => !existsSync(resolve(ROOT, dirname(f), l)));
      expect(missing).toEqual([]);
    });

    it(`${f}: все пути проекта в \`коде\` существуют`, () => {
      const md = existing(f);
      const missing = repoPaths(md).filter((p) => !existsSync(resolve(ROOT, p)));
      expect(missing).toEqual([]);
    });

    it(`${f}: каждая команда npm run есть в package.json`, () => {
      const md = existing(f);
      const scripts = Object.keys(JSON.parse(read('package.json')).scripts ?? {});
      const used = [...md.matchAll(/npm run ([A-Za-z0-9:_-]+)/g)].map((m) => m[1]);
      expect(used.filter((s) => !scripts.includes(s))).toEqual([]);
    });
  }
});

describe('PROJECT_RULES.md: правило документации', () => {
  it('раздел 9 «Документация» с путями README.md и docs/guide/**', () => {
    const rules = read('PROJECT_RULES.md');
    const sec = rules.split(/^## /m).find((s) => s.startsWith('9. Документация'));
    expect(sec, 'нет раздела «## 9. Документация»').toBeDefined();
    expect(sec).toContain('README.md');
    expect(sec).toContain('docs/guide/**');
    expect(sec).toContain('tests/docs_guide.test.ts');
  });

  it('раздел 9: карта файлов в docs/architecture.md и записи решений в docs/decisions', () => {
    const sec = read('PROJECT_RULES.md').split(/^## /m).find((s) => s.startsWith('9. Документация')) ?? '';
    expect(sec).toContain('docs/architecture.md');
    expect(sec).toContain('docs/decisions');
    expect(sec).toContain('docs/ANTIGRAVITY_DB_PARSING_SPEC.md');
  });
});
