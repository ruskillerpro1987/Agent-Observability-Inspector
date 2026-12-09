// Документация AOI: README.md, docs/guide/**, docs/architecture.md, LICENSE (задача «Документация», тест верификатора).
// Тест сверяет тексты с кодом: инструменты MCP берутся из src/analysis/mcpServer.ts, команды npm — из package.json,
// пути и ссылки — с диском. Новый инструмент или переименованный файл без правки документации делает тест красным.
import './_guard.mjs';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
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

describe('сверка с диском', () => {
  for (const f of DOCS) {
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
});
