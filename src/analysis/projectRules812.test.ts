import '../../tests/_guard.mjs';
// Тесты верификатора шага 8.12: файлы правил проекта для окна (ruleReaderFromFiles) и общая сборка входов
// проверки applySessionInputs — окно и aoi_audit собирают их одной функцией (ТЗ docs/tasks/step_8.12_tz.md §3).
// SYNTHETIC-FIXTURE: пути и тексты файлов правил придуманы, спецификация: docs/tasks/step_8.12_tz.md §1.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import type { AuditConfig } from './audit';
import { applySessionInputs, type SessionAuditInputs } from './auditCli';
import {
  autoLoadedRulePaths,
  ruleReaderFromFiles,
  type ProjectRuleFiles,
  type RuleReader,
} from './autoRules';
import { parseProcessRules } from './processChecks';

const ROOT = 'f:/AI/Proj';
const HOME = 'C:\\Users\\Tester';
const CONFIG_TEXT = readFileSync(resolve(process.cwd(), 'scripts/evidence.config.json'), 'utf8');

const FILES: ProjectRuleFiles = {
  home_dir: HOME,
  files: [
    { path: `${ROOT}/.agents/rules/always.md`, text: '---\ntrigger: always_on\n---\nA' },
    { path: `${ROOT}/.agents/rules/model.md`, text: '---\ntrigger: model_decision\n---\nM' },
    { path: `${ROOT}/AGENTS.md`, text: 'agents' },
    { path: `${ROOT}/scripts/evidence.mjs`, text: '' },
    { path: `${ROOT}/scripts/evidence.config.json`, text: CONFIG_TEXT },
    { path: `${HOME}/.gemini/GEMINI.md`, text: 'global' },
  ],
  dirs: [{ path: `${ROOT}/.agents/rules`, entries: ['always.md', 'model.md', 'sub'] }],
};

const NO_EVIDENCE: ProjectRuleFiles = {
  home_dir: null,
  files: [{ path: `${ROOT}/scripts/evidence.config.json`, text: CONFIG_TEXT }],
  dirs: [],
};

const base = (): AuditConfig => ({ workspaceRoot: ROOT, processChecks: true });
const inputs = (over: Partial<SessionAuditInputs> = {}): SessionAuditInputs => ({
  ruleReader: ruleReaderFromFiles(FILES),
  sessionRules: null,
  trajectoryType: 4,
  parentCascadeId: null,
  ...over,
});
const RULES = { injected: ['f:/AI/Proj/GEMINI.md', 'user_global'], excluded: ['x.md'], conditional: ['y.md'] };

describe('8.12 ruleReaderFromFiles', () => {
  let reader: RuleReader;
  beforeEach(() => {
    reader = ruleReaderFromFiles(FILES);
  });

  it('R1 текст файла по пути; пустой текст — есть файл (""), а не null', () => {
    expect(reader.readText(`${ROOT}/AGENTS.md`)).toBe('agents');
    expect(reader.readText(`${ROOT}/scripts/evidence.mjs`)).toBe('');
    expect(reader.readText(`${HOME}/.gemini/GEMINI.md`)).toBe('global');
  });

  it('R2 путь сверяется без учёта регистра и вида косой черты', () => {
    expect(reader.readText('F:/ai/PROJ/agents.md')).toBe('agents');
    expect(reader.readText('f:\\AI\\Proj\\AGENTS.md')).toBe('agents');
    expect(reader.readText('c:/users/tester/.gemini/gemini.md')).toBe('global');
    expect(reader.listDir('F:\\AI\\PROJ\\.agents\\rules')).toEqual(['always.md', 'model.md', 'sub']);
  });

  it('R3 чего нет в ответе — null (файл, папка, папка вместо файла и наоборот)', () => {
    expect(reader.readText(`${ROOT}/GEMINI.md`)).toBeNull();
    expect(reader.readText(`${ROOT}/.agents/rules`)).toBeNull();
    expect(reader.listDir(`${ROOT}/.agent/rules`)).toBeNull();
    expect(reader.listDir(`${ROOT}/AGENTS.md`)).toBeNull();
    expect(reader.readText(`${ROOT}/AGENTS.md/`)).toBeNull();
  });

  it('R4 listDir отдаёт копию: правка результата не меняет ответ', () => {
    const first = reader.listDir(`${ROOT}/.agents/rules`)!;
    first.push('extra.md');
    first.sort().reverse();
    expect(reader.listDir(`${ROOT}/.agents/rules`)).toEqual(['always.md', 'model.md', 'sub']);
    expect(FILES.dirs[0].entries).toEqual(['always.md', 'model.md', 'sub']);
  });

  it('R5 homeDir — home_dir ответа как есть (и null)', () => {
    expect(reader.homeDir).toBe(HOME);
    expect(ruleReaderFromFiles(NO_EVIDENCE).homeDir).toBeNull();
  });

  it('R6 автоправила по ответу — как по диску: always_on из папки, AGENTS.md, глобальный GEMINI.md', () => {
    expect(autoLoadedRulePaths(ROOT, reader)).toEqual([
      `${ROOT}/.agents/rules/always.md`,
      `${ROOT}/AGENTS.md`,
      `${HOME}/.gemini/GEMINI.md`,
    ]);
  });

  it('R7 одинаковый путь в ответе дважды — берётся последний', () => {
    const r = ruleReaderFromFiles({
      home_dir: null,
      files: [
        { path: 'a/B.md', text: '1' },
        { path: 'A/b.md', text: '2' },
      ],
      dirs: [],
    });
    expect(r.readText('a/b.md')).toBe('2');
  });
});

describe('8.12 applySessionInputs — входы проверки, как у aoi_audit', () => {
  it('S1 правила сессии из базы (не ветка btw): автоправила из injected, user_global — через homeDir; неподставленные', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: true, process: false }, inputs({ sessionRules: RULES }));
    expect(cfg.autoLoadedRules).toEqual(['f:/AI/Proj/GEMINI.md', `${HOME}/.gemini/GEMINI.md`]);
    expect(cfg.notInjectedRules).toEqual({ excluded: ['x.md'], conditional: ['y.md'] });
  });

  it('S2 правила сессии без файлов правил: user_global — «~/.gemini/GEMINI.md»', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: true, process: false }, inputs({ sessionRules: RULES, ruleReader: null }));
    expect(cfg.autoLoadedRules).toEqual(['f:/AI/Proj/GEMINI.md', '~/.gemini/GEMINI.md']);
  });

  it('S3 ветка btw (тип 22) или правил сессии нет — автоправила с диска, неподставленных нет', () => {
    for (const over of [{ sessionRules: RULES, trajectoryType: 22 }, { sessionRules: null }]) {
      const cfg = base();
      applySessionInputs(cfg, ROOT, { autoRules: true, process: false }, inputs(over));
      expect(cfg.autoLoadedRules).toEqual([
        `${ROOT}/.agents/rules/always.md`,
        `${ROOT}/AGENTS.md`,
        `${HOME}/.gemini/GEMINI.md`,
      ]);
      expect(cfg.notInjectedRules).toBeUndefined();
    }
  });

  it('S4 нет ни правил сессии, ни файлов — автоправила не задаются', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: true, process: true }, inputs({ ruleReader: null }));
    expect(cfg.autoLoadedRules).toBeUndefined();
    expect(cfg.processAvailable).toBeUndefined();
    expect(cfg.processRules).toBeUndefined();
  });

  it('S5 autoRules: false — автоправила не трогаются', () => {
    const cfg = { ...base(), autoLoadedRules: ['keep'] };
    applySessionInputs(cfg, ROOT, { autoRules: false, process: false }, inputs({ sessionRules: RULES }));
    expect(cfg.autoLoadedRules).toEqual(['keep']);
    expect(cfg.notInjectedRules).toBeUndefined();
  });

  it('S6 процесс: есть scripts/evidence.mjs (даже пустой) — доступен, правила из evidence.config.json', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: false, process: true }, inputs());
    expect(cfg.processAvailable).toBe(true);
    expect(cfg.processRules).toEqual(parseProcessRules(CONFIG_TEXT));
    expect(cfg.processRules).not.toBeNull();
  });

  it('S7 процесс: корень с косой в конце — те же пути', () => {
    for (const root of [`${ROOT}/`, `${ROOT}\\`, `${ROOT}//`]) {
      const cfg = { ...base(), workspaceRoot: root };
      applySessionInputs(cfg, root, { autoRules: false, process: true }, inputs());
      expect(cfg.processAvailable).toBe(true);
      expect(cfg.processRules).toEqual(parseProcessRules(CONFIG_TEXT));
    }
  });

  it('S8 процесс: нет evidence.mjs — недоступен, правила не читаются (даже при config)', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: false, process: true }, inputs({ ruleReader: ruleReaderFromFiles(NO_EVIDENCE) }));
    expect(cfg.processAvailable).toBe(false);
    expect(cfg.processRules).toBeUndefined();
  });

  it('S9 процесс: evidence.mjs есть, config нет — правила null', () => {
    const cfg = base();
    const only = { home_dir: null, files: [{ path: `${ROOT}/scripts/evidence.mjs`, text: 'x' }], dirs: [] };
    applySessionInputs(cfg, ROOT, { autoRules: false, process: true }, inputs({ ruleReader: ruleReaderFromFiles(only) }));
    expect(cfg.processAvailable).toBe(true);
    expect(cfg.processRules).toBeNull();
  });

  it('S10 process: false — процесс не трогается', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: false, process: false }, inputs());
    expect(cfg.processAvailable).toBeUndefined();
    expect(cfg.processRules).toBeUndefined();
  });

  it('S11 родительская сессия переносится как есть (и null)', () => {
    const cfg = base();
    applySessionInputs(cfg, ROOT, { autoRules: false, process: false }, inputs({ parentCascadeId: 'p-1' }));
    expect(cfg.parentCascadeId).toBe('p-1');
    applySessionInputs(cfg, ROOT, { autoRules: false, process: false }, inputs({ parentCascadeId: null }));
    expect(cfg.parentCascadeId).toBeNull();
  });
});
