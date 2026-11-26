import './_guard.mjs';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ICON_NAMES } from '../src/components/shell/Icon';

const ROOT = process.cwd();

const EXPECTED_VERSION = '0.0.46-24';
const EXPECTED_RESOLVED =
  'https://registry.npmjs.org/@vscode/codicons/-/codicons-0.0.46-24.tgz';
const EXPECTED_INTEGRITY =
  'sha512-KIDWUYxG6eh+DHRg+3G4bS487T+g1ZkLfB4HylOBbCcHsvLdfLMRM/m92DS1Ljhi8nglLr9ucwwWhHTEAC+DpA==';
const EXPECTED_LICENSE = 'CC-BY-4.0';

const EXPECTED_ICON_NAMES = [
  'layout-sidebar-left',
  'layout-sidebar-right',
  'refresh',
  'folder-opened',
  'chevron-up',
  'chevron-down',
  'list-flat',
  'checklist',
  'files',
  'type-hierarchy-sub',
  'info',
  'lightbulb',
  'tools',
  'output',
  'account',
  'sparkle',
  'mail',
  'question',
  'error',
  'circle-slash',
  'warning',
  'pass',
  'copy',
  'json',
  'inbox',
  'chrome-minimize',
  'chrome-maximize',
  'chrome-restore',
  'chrome-close',
  'arrow-up',
  'arrow-down',
  'filter',
] as const;

const CODICONS_DIR = resolve(ROOT, 'node_modules/@vscode/codicons');
const CODICONS_PKG_PATH = resolve(CODICONS_DIR, 'package.json');
const CODICONS_TTF_PATH = resolve(CODICONS_DIR, 'dist/codicon.ttf');
const CODICONS_CSS_PATH = resolve(CODICONS_DIR, 'dist/codicon.css');

const hasOwn = (obj: Record<string, unknown> | undefined, key: string): boolean =>
  obj !== undefined && Object.prototype.hasOwnProperty.call(obj, key);

describe('5.1: пакет @vscode/codicons', () => {
  it('package.json: dependencies["@vscode/codicons"] === "0.0.46-24", в devDependencies отсутствует', () => {
    const pkg = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };

    expect(pkg.dependencies?.['@vscode/codicons']).toBe(EXPECTED_VERSION);
    expect(hasOwn(pkg.devDependencies, '@vscode/codicons')).toBe(false);
  });

  it('package-lock.json: точные значения в корне и записи node_modules/@vscode/codicons без поля dev', () => {
    const lock = JSON.parse(readFileSync(resolve(ROOT, 'package-lock.json'), 'utf8')) as {
      packages?: Record<
        string,
        {
          dependencies?: Record<string, string>;
          devDependencies?: Record<string, string>;
          version?: string;
          resolved?: string;
          integrity?: string;
          license?: string;
          dev?: unknown;
        }
      >;
    };

    const rootPkg = lock.packages?.[''];
    expect(rootPkg, 'в package-lock.json должна быть корневая запись packages[""]').toBeDefined();
    expect(rootPkg?.dependencies?.['@vscode/codicons']).toBe(EXPECTED_VERSION);
    expect(hasOwn(rootPkg?.devDependencies, '@vscode/codicons')).toBe(false);

    const entry = lock.packages?.['node_modules/@vscode/codicons'];
    expect(
      entry,
      'в package-lock.json должна быть запись packages["node_modules/@vscode/codicons"]',
    ).toBeDefined();
    expect(entry?.version).toBe(EXPECTED_VERSION);
    expect(entry?.resolved).toBe(EXPECTED_RESOLVED);
    expect(entry?.integrity).toBe(EXPECTED_INTEGRITY);
    expect(entry?.license).toBe(EXPECTED_LICENSE);
    expect(hasOwn(entry as Record<string, unknown> | undefined, 'dev')).toBe(false);
    expect(entry?.dev).toBeUndefined();
  });

  it('node_modules/@vscode/codicons: версия 0.0.46-24, существует dist/codicon.ttf и font-family: "codicon" в dist/codicon.css', () => {
    expect(existsSync(CODICONS_PKG_PATH), 'файл node_modules/@vscode/codicons/package.json не найден').toBe(
      true,
    );
    const pkg = JSON.parse(readFileSync(CODICONS_PKG_PATH, 'utf8')) as { version?: string };
    expect(pkg.version).toBe(EXPECTED_VERSION);

    expect(existsSync(CODICONS_TTF_PATH), 'файл dist/codicon.ttf не найден').toBe(true);
    expect(statSync(CODICONS_TTF_PATH).size).toBeGreaterThan(0);

    expect(existsSync(CODICONS_CSS_PATH), 'файл dist/codicon.css не найден').toBe(true);
    const css = readFileSync(CODICONS_CSS_PATH, 'utf8');
    expect(css).toContain('font-family: "codicon"');
  });
});

describe('5.2: подключение стилей пакета', () => {
  it('src/App.tsx: строка import \'@vscode/codicons/dist/codicon.css\'; есть ровно один раз и стоит непосредственно перед import \'./App.css\';', () => {
    const src = readFileSync(resolve(ROOT, 'src/App.tsx'), 'utf8');
    const lines = src.split(/\r?\n/);

    const codiconMentions = src.match(/@vscode\/codicons/g) ?? [];
    expect(codiconMentions).toHaveLength(1);

    const codiconLineIdxs: number[] = [];
    const appCssLineIdxs: number[] = [];
    for (let i = 0; i < lines.length; i++) {
      const trimmed = lines[i].trim();
      if (trimmed === "import '@vscode/codicons/dist/codicon.css';") {
        codiconLineIdxs.push(i);
      }
      if (trimmed === "import './App.css';") {
        appCssLineIdxs.push(i);
      }
    }

    expect(codiconLineIdxs).toHaveLength(1);
    expect(appCssLineIdxs).toHaveLength(1);
    expect(codiconLineIdxs[0] + 1).toBe(appCssLineIdxs[0]);
  });

  it('src/main.tsx, src/demo/demoMain.ts, src/demo/index.html и index.html не содержат слова codicon', () => {
    for (const rel of [
      'src/main.tsx',
      'src/demo/demoMain.ts',
      'src/demo/index.html',
      'index.html',
    ]) {
      const full = resolve(ROOT, rel);
      expect(existsSync(full), `${rel} должен существовать`).toBe(true);
      const content = readFileSync(full, 'utf8');
      expect(content, `${rel} не должен содержать слово codicon`).not.toMatch(/codicon/i);
    }
  });
});

describe('5.3: список значков ICON_NAMES и авторство', () => {
  it('ICON_NAMES равен списку (32 имени по порядку: 25 из шага 8.4, четыре кнопки окна шага 8.9 и три кнопки перехода по проблемам шага 8.10)', () => {
    expect([...ICON_NAMES]).toEqual([...EXPECTED_ICON_NAMES]);
    expect(ICON_NAMES).toHaveLength(32);
  });

  it('для каждого имени из ICON_NAMES в node_modules/@vscode/codicons/dist/codicon.css есть .codicon-<имя>:before {', () => {
    expect(existsSync(CODICONS_CSS_PATH), 'файл dist/codicon.css не найден').toBe(true);
    const css = readFileSync(CODICONS_CSS_PATH, 'utf8');

    const missing: string[] = [];
    for (const name of ICON_NAMES) {
      const selector = `.codicon-${name}:before {`;
      if (!css.includes(selector)) {
        missing.push(name);
      }
    }
    expect(missing).toEqual([]);
  });

  it('docs/THIRD_PARTY_NOTICES.md содержит обязательные сведения об авторстве, а src/components/shell/Icon.tsx ссылается на него', () => {
    const noticesPath = resolve(ROOT, 'docs/THIRD_PARTY_NOTICES.md');
    expect(existsSync(noticesPath), 'файл docs/THIRD_PARTY_NOTICES.md не найден').toBe(true);
    const notices = readFileSync(noticesPath, 'utf8');

    for (const required of [
      '@vscode/codicons',
      '0.0.46-24',
      'Microsoft Corporation',
      'https://github.com/microsoft/vscode-codicons',
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'не изменялись',
    ]) {
      expect(notices, `docs/THIRD_PARTY_NOTICES.md должен содержать "${required}"`).toContain(
        required,
      );
    }

    const iconSrc = readFileSync(resolve(ROOT, 'src/components/shell/Icon.tsx'), 'utf8');
    expect(iconSrc).toContain('docs/THIRD_PARTY_NOTICES.md');
  });
});
