// @vitest-environment jsdom
import '../../tests/_guard.mjs';
// Тесты верификатора шага 8.12: демо-стенд отвечает на read_project_rules записанными ответами настоящего Rust
// (ТЗ docs/tasks/step_8.12_tz.md §3). Данные — tests/fixtures/demo/aoi_demo.json, раздел project_rules.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { clearMocks, mockIPC } from '@tauri-apps/api/mocks';
import { afterEach, describe, expect, it } from 'vitest';
import { autoLoadedRulePaths, isAlwaysOnRule, ruleReaderFromFiles } from '../analysis/autoRules';
import { IpcCommandError, loadProjectRules } from '../services/ipcClient';
import { createDemoBackend, parseDemoData, type DemoData } from './demoBackend';

const RAW = readFileSync(resolve(process.cwd(), 'tests/fixtures/demo/aoi_demo.json'), 'utf8');
const fresh = (): DemoData => JSON.parse(RAW) as DemoData;
const MARKER = fresh().redaction.marker;

const caught = (fn: () => unknown): unknown => {
  try {
    fn();
  } catch (e) {
    return e;
  }
  throw new Error('ожидалась ошибка');
};

describe('8.12 демо: read_project_rules', () => {
  it('D1 записаны ответы ровно для корней демо-сессий: f:/AI/Antigravity и f:/AI/aoi_bench', () => {
    expect(Object.keys(fresh().project_rules).sort()).toEqual(['f:/AI/Antigravity', 'f:/AI/aoi_bench']);
  });

  it('D2 известный корень — записанный ответ как есть', () => {
    const data = fresh();
    const backend = createDemoBackend(data);
    for (const root of Object.keys(data.project_rules)) {
      expect(backend('read_project_rules', { root })).toEqual(data.project_rules[root]);
    }
  });

  it('D3 незаписанный корень — ошибка demo_rules с корнем в тексте; без корня — пустые кавычки', () => {
    const backend = createDemoBackend(fresh());
    expect(caught(() => backend('read_project_rules', { root: 'F:/AI/Antigravity' }))).toEqual({
      code: 'demo_rules',
      message: 'демо: правила проекта для «F:/AI/Antigravity» не записаны',
    });
    expect(caught(() => backend('read_project_rules', { root: 'f:/AI/aoi_bench/' }))).toEqual({
      code: 'demo_rules',
      message: 'демо: правила проекта для «f:/AI/aoi_bench/» не записаны',
    });
    expect(caught(() => backend('read_project_rules', {}))).toEqual({
      code: 'demo_rules',
      message: 'демо: правила проекта для «» не записаны',
    });
    expect(caught(() => backend('read_project_rules', { root: 7 }))).toEqual({
      code: 'demo_rules',
      message: 'демо: правила проекта для «7» не записаны',
    });
    expect(caught(() => backend('read_project_rules', { root: 'toString' }))).toEqual({
      code: 'demo_rules',
      message: 'демо: правила проекта для «toString» не записаны',
    });
  });

  it('D4 без раздела project_rules (или не объект) данные не принимаются', () => {
    for (const bad of [undefined, null, [], 'x']) {
      const data = fresh() as unknown as Record<string, unknown>;
      if (bad === undefined) {
        delete data.project_rules;
      } else {
        data.project_rules = bad;
      }
      expect(() => parseDemoData(data)).toThrow('демо: нет project_rules');
    }
  });

  it('D5 тексты скрыты: правила в папках — шапка --- … --- (если есть) и маркер; прочее — маркер; evidence.config.json — целиком', () => {
    const data = fresh();
    const config = readFileSync(resolve(process.cwd(), 'scripts/evidence.config.json'), 'utf8');
    for (const rules of Object.values(data.project_rules)) {
      const dirs = new Set(rules.dirs.map((d) => d.path));
      for (const f of rules.files) {
        const parent = f.path.slice(0, f.path.lastIndexOf('/'));
        if (dirs.has(parent)) {
          const head = /^---\r?\n[\s\S]*?\n---\r?\n/.exec(f.text);
          const withHeader = head !== null && f.text.slice(head[0].length) === MARKER;
          expect(withHeader || f.text === MARKER, f.path).toBe(true);
        } else if (f.path.endsWith('/scripts/evidence.config.json')) {
          expect(f.text).toBe(config);
        } else {
          expect(f.text, f.path).toBe(MARKER);
        }
      }
    }
  });

  it('D6 Antigravity: правила проекта, evidence.mjs и config есть; aoi_bench — только домашние правила', () => {
    const data = fresh();
    const ag = ruleReaderFromFiles(data.project_rules['f:/AI/Antigravity']);
    expect(ag.readText('f:/AI/Antigravity/scripts/evidence.mjs')).not.toBeNull();
    expect(ag.readText('f:/AI/Antigravity/scripts/evidence.config.json')).not.toBeNull();
    const bench = ruleReaderFromFiles(data.project_rules['f:/AI/aoi_bench']);
    expect(bench.readText('f:/AI/aoi_bench/scripts/evidence.mjs')).toBeNull();
    expect(data.project_rules['f:/AI/aoi_bench'].files.every((f) => !f.path.startsWith('f:/AI/aoi_bench'))).toBe(true);
    expect(data.project_rules['f:/AI/aoi_bench'].home_dir).toBe(data.project_rules['f:/AI/Antigravity'].home_dir);
    const auto = autoLoadedRulePaths('f:/AI/Antigravity', ag);
    expect(auto.length).toBeGreaterThan(2);
    for (const p of auto.filter((x) => x.includes('/rules/'))) {
      expect(isAlwaysOnRule(ag.readText(p)!)).toBe(true);
    }
  });
});

describe('8.12 ipcClient.loadProjectRules', () => {
  afterEach(() => clearMocks());

  it('I1 команда read_project_rules с аргументом root; ответ как есть', async () => {
    const data = fresh();
    const backend = createDemoBackend(data);
    const calls: [string, unknown][] = [];
    mockIPC((cmd, args) => {
      calls.push([cmd, args]);
      return backend(cmd, args);
    });
    await expect(loadProjectRules('f:/AI/aoi_bench')).resolves.toEqual(data.project_rules['f:/AI/aoi_bench']);
    expect(calls).toEqual([['read_project_rules', { root: 'f:/AI/aoi_bench' }]]);
  });

  it('I2 ошибка команды — IpcCommandError с текстом и кодом', async () => {
    const backend = createDemoBackend(fresh());
    mockIPC((cmd, args) => backend(cmd, args));
    const err = await loadProjectRules('x:/нет').catch((e: unknown) => e);
    expect(err).toBeInstanceOf(IpcCommandError);
    expect((err as IpcCommandError).message).toBe('демо: правила проекта для «x:/нет» не записаны');
    expect((err as IpcCommandError).code).toBe('demo_rules');
  });
});
