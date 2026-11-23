import '../../tests/_guard.mjs';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { SessionDetails } from '../types/sessions';
import {
  parseTimeTravelSnapshot,
  type FileSnapshot,
  type GateSummary,
  type TimeTravelSnapshot,
} from '../types/timetravel';
import type { SubagentLoad } from '../services/orchestratorReviewLoader';
import {
  DEMO_FORMAT,
  createDemoBackend,
  parseDemoData,
  type DemoCommandError,
  type DemoData,
  type DemoSnapshotPoint,
} from './demoBackend';

const ROOT_DIR = process.cwd();
const DEMO_FIXTURE_PATH = resolve(ROOT_DIR, 'tests/fixtures/demo/aoi_demo.json');
const GOLDEN_FIXTURE_PATH = resolve(ROOT_DIR, 'tests/fixtures/demo/snapshot_golden.json');

const DEMO_JSON_RAW = readFileSync(DEMO_FIXTURE_PATH, 'utf8');
const GOLDEN_JSON_RAW = readFileSync(GOLDEN_FIXTURE_PATH, 'utf8');

function freshDemoData(): DemoData {
  return JSON.parse(DEMO_JSON_RAW) as DemoData;
}

interface GoldenFileEntry {
  completeness: string;
  deleted: boolean;
  content_sha256: string | null;
  content_length: number | null;
  partial_patches: number;
  conflicts: number;
}

interface GoldenCase {
  session: string;
  step_idx: number;
  step_count: number;
  first_idx: number;
  last_idx: number;
  gates: GateSummary;
  files: Record<string, GoldenFileEntry>;
}

interface SnapshotGoldenFile {
  note: string;
  cases: GoldenCase[];
}

function loadGolden(): SnapshotGoldenFile {
  return JSON.parse(GOLDEN_JSON_RAW) as SnapshotGoldenFile;
}

const DEMO_DIR = 'C:\\AOI-demo\\conversations';
const ID_9911 = '99115745-f794-48b4-9b29-899dd25cfab2';
const ID_16D2 = '16d2fec1-6d80-431b-a3fe-9fe1849b1389';
const ID_7363 = '7363ff4a-5f34-40b5-85c8-0b899c254816';
const ID_7542 = '75424907-12ef-4f9d-b183-6f53a070d806';
const ID_AA27 = 'aa276cad-b809-471b-ae06-ff9451c2de96';
const ID_1113 = '1113c47e-fc8f-43b0-aece-699d1fd533b7';
const ID_A8EB = 'a8eb3a39-8fe1-44bb-83d6-aeaca9c55541';

const EXPECTED_ROOT_IDS = [ID_16D2, ID_7363, ID_7542, ID_9911];
const REDACTION_MARKER = '[Демо AOI: содержимое файла правил или навыка скрыто]';
const RULES_OR_SKILL_RE =
  /([/\\]\.agents[/\\](rules|skills|workflows)[/\\]|[/\\](AGENTS|GEMINI|CLAUDE|PROJECT_RULES)\.md$|[/\\]\.gemini[/\\]config[/\\])/i;

const DEMO_ROOTS_ERROR: DemoCommandError = {
  code: 'demo_roots',
  message: 'демо: свои папки сессий не поддерживаются',
};

function catchThrown(fn: () => unknown): unknown {
  try {
    fn();
  } catch (err: unknown) {
    return err;
  }
  throw new Error('Expected function to throw, but it succeeded');
}

function expectParseError(fn: () => unknown, exactMessage: string): void {
  const err = catchThrown(fn);
  expect(err).toBeInstanceOf(Error);
  expect((err as Error).message).toBe(exactMessage);
}

function expectCommandError(fn: () => unknown, expected: DemoCommandError): void {
  const err = catchThrown(fn);
  expect(err).not.toBeInstanceOf(Error);
  expect(err).toEqual(expected);
  expect(Object.keys(err as Record<string, unknown>).sort()).toEqual(['code', 'message']);
}

function expectThrownString(fn: () => unknown, expected: string): void {
  const err = catchThrown(fn);
  expect(typeof err).toBe('string');
  expect(err).toBe(expected);
}

function sha256Utf8(text: string): string {
  return createHash('sha256').update(text, 'utf8').digest('hex');
}

function collectFilesRecursive(dir: string): string[] {
  const result: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...collectFilesRecursive(full));
    } else {
      result.push(full);
    }
  }
  return result;
}

describe('8.1: данные фикстуры tests/fixtures/demo/aoi_demo.json', () => {
  it('8.1: формат, dir, dialog_id, 12 сессий, 4 корня, согласованность ключей и точек снимков', () => {
    const data = freshDemoData();

    expect(data.format).toBe(DEMO_FORMAT);
    expect(data.format).toBe('aoi-demo/1');
    expect(data.dir).toBe(DEMO_DIR);
    expect(data.dialog_id).toBe(ID_9911);

    const listIds = data.list.sessions.map((s) => s.cascade_id);
    const uniqueListIds = [...new Set(listIds)].sort();
    const sessionKeys = Object.keys(data.sessions).sort();
    const snapshotKeys = Object.keys(data.snapshots).sort();

    expect(listIds).toHaveLength(12);
    expect(uniqueListIds).toHaveLength(12);
    expect(sessionKeys).toHaveLength(12);
    expect(snapshotKeys).toHaveLength(12);
    expect(sessionKeys).toEqual(uniqueListIds);
    expect(snapshotKeys).toEqual(uniqueListIds);

    expect([...data.list.root_ids].sort()).toEqual([...EXPECTED_ROOT_IDS].sort());
    expect(data.list.root_ids).toHaveLength(4);
    expect(Object.prototype.hasOwnProperty.call(data.sessions, data.dialog_id)).toBe(true);

    for (const id of sessionKeys) {
      const session = data.sessions[id];
      expect(session.cascade_id).toBe(id);
      expect(session.step_count).toBe(session.steps.length);
      expect(session.steps.length).toBeGreaterThan(0);

      const stepIdxs = session.steps.map((s) => s.idx);
      const minIdx = Math.min(...stepIdxs);
      const maxIdx = Math.max(...stepIdxs);

      const snap = data.snapshots[id];
      expect(snap.step_count).toBe(session.step_count);
      expect(snap.first_idx).toBe(minIdx);
      expect(snap.last_idx).toBe(maxIdx);
      expect(snap.points.length).toBeGreaterThanOrEqual(1);
      expect(snap.points[0].from_idx).toBe(snap.first_idx);
      expect(snap.points[0].removed).toEqual([]);

      for (let i = 0; i < snap.points.length; i += 1) {
        const pt = snap.points[i];
        expect(pt.from_idx).toBeGreaterThanOrEqual(snap.first_idx);
        expect(pt.from_idx).toBeLessThanOrEqual(snap.last_idx);
        if (i > 0) {
          expect(pt.from_idx).toBeGreaterThan(snap.points[i - 1].from_idx);
        }
      }
    }
  });
});

describe('8.2: скрытие содержимого файлов правил и навыков в aoi_demo.json', () => {
  it('8.2: все чтения файлов правил/навыков скрыты пометкой, список совпадает с redaction.steps (17), в снимках их нет', () => {
    const data = freshDemoData();

    expect(data.redaction.marker).toBe(REDACTION_MARKER);
    expect(data.redaction.steps).toHaveLength(17);

    const found: Array<{ session: string; step_idx: number; path: string }> = [];

    for (const id of Object.keys(data.sessions).sort()) {
      const session = data.sessions[id];
      const callsById = new Map<string, { tool_name: string; arguments: Record<string, unknown> }>();

      for (const step of session.steps) {
        for (const call of step.tool_calls) {
          callsById.set(call.call_id, {
            tool_name: call.tool_name,
            arguments: call.arguments,
          });
        }
      }

      for (const step of session.steps) {
        const tr = step.tool_result;
        if (tr === null) {
          continue;
        }
        const call = callsById.get(tr.call_id);
        if (call === undefined) {
          continue;
        }
        let targetPath: string | null = null;
        if (call.tool_name === 'read_file' && typeof call.arguments.Path === 'string') {
          targetPath = call.arguments.Path;
        } else if (
          call.tool_name === 'view_file' &&
          typeof call.arguments.AbsolutePath === 'string'
        ) {
          targetPath = call.arguments.AbsolutePath;
        }
        if (targetPath !== null && RULES_OR_SKILL_RE.test(targetPath)) {
          expect(tr.text).toBe(REDACTION_MARKER);
          found.push({ session: id, step_idx: step.idx, path: targetPath });
        }
      }
    }

    expect(found).toHaveLength(17);
    expect(found).toEqual(data.redaction.steps);

    for (const id of Object.keys(data.snapshots)) {
      for (const point of data.snapshots[id].points) {
        for (const [key, fileSnap] of Object.entries(point.set)) {
          expect(RULES_OR_SKILL_RE.test(key)).toBe(false);
          expect(RULES_OR_SKILL_RE.test(fileSnap.path)).toBe(false);
        }
      }
    }
  });
});

describe('8.3: parseDemoData и createDemoBackend — валидация данных (§2)', () => {
  it('8.3: возвращает исходный объект без копирования и без мутации при валидных данных', () => {
    const raw = freshDemoData();
    const before = JSON.stringify(raw);
    const parsed = parseDemoData(raw);

    expect(parsed).toBe(raw);
    expect(JSON.stringify(parsed)).toBe(before);
  });

  it('8.3: ошибка «демо: данные не объект» для null, массива, строки, числа, undefined', () => {
    // SYNTHETIC-FIXTURE: невалидные примитивы/массив на входе parseDemoData и createDemoBackend, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    for (const bad of [null, undefined, [], 'строка', 42, true]) {
      expectParseError(() => parseDemoData(bad), 'демо: данные не объект');
      expectParseError(() => createDemoBackend(bad), 'демо: данные не объект');
    }
  });

  it('8.3: ошибка «демо: неизвестный формат данных <format>»', () => {
    // SYNTHETIC-FIXTURE: изменённая копия aoi_demo.json с неверным полем format, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    const badStr = freshDemoData() as unknown as Record<string, unknown>;
    badStr.format = 'aoi-demo/2';
    expectParseError(() => parseDemoData(badStr), 'демо: неизвестный формат данных aoi-demo/2');
    expectParseError(() => createDemoBackend(badStr), 'демо: неизвестный формат данных aoi-demo/2');

    const badMissing = freshDemoData() as unknown as Record<string, unknown>;
    delete badMissing.format;
    expectParseError(
      () => parseDemoData(badMissing),
      'демо: неизвестный формат данных undefined',
    );

    const badNum = freshDemoData() as unknown as Record<string, unknown>;
    badNum.format = 123;
    expectParseError(() => parseDemoData(badNum), 'демо: неизвестный формат данных 123');
  });

  it('8.3: ошибка «демо: нет папки dir» для пустой строки и не-строк', () => {
    // SYNTHETIC-FIXTURE: изменённая копия aoi_demo.json с неверным полем dir, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    for (const badDir of ['', null, undefined, 42, [], {}]) {
      const copy = freshDemoData() as unknown as Record<string, unknown>;
      copy.dir = badDir;
      expectParseError(() => parseDemoData(copy), 'демо: нет папки dir');
    }
  });

  it('8.3: ошибки «демо: нет sessions», «демо: нет snapshots», «демо: нет list» для null, массива, строки', () => {
    // SYNTHETIC-FIXTURE: изменённые копии aoi_demo.json с невалидными sessions/snapshots/list, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    const fields: Array<['sessions' | 'snapshots' | 'list', string]> = [
      ['sessions', 'демо: нет sessions'],
      ['snapshots', 'демо: нет snapshots'],
      ['list', 'демо: нет list'],
    ];
    for (const [field, message] of fields) {
      for (const badVal of [null, undefined, [], 'not-an-object', 7]) {
        const copy = freshDemoData() as unknown as Record<string, unknown>;
        copy[field] = badVal;
        expectParseError(() => parseDemoData(copy), message);
      }
    }
  });

  it('8.3: ошибка «демо: dialog_id не из sessions» для не-строки, отсутствующего id и constructor/toString', () => {
    // SYNTHETIC-FIXTURE: изменённые копии aoi_demo.json с невалидным dialog_id, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    for (const badId of [null, undefined, 123, '', 'missing-id', 'constructor', 'toString']) {
      const copy = freshDemoData() as unknown as Record<string, unknown>;
      copy.dialog_id = badId;
      expectParseError(() => parseDemoData(copy), 'демо: dialog_id не из sessions');
      expectParseError(() => createDemoBackend(copy), 'демо: dialog_id не из sessions');
    }
  });

  it('8.3: ошибка «демо: нет снимков сессии <id>» при отсутствии своего свойства в snapshots (в т.ч. ключ прототипа)', () => {
    // SYNTHETIC-FIXTURE: изменённая копия aoi_demo.json с удалённым снимком и синтетической сессией toString, спецификация: docs/tasks/step_8.0_tz.md §2, §8.3
    const missingReal = freshDemoData();
    delete missingReal.snapshots[ID_1113];
    expectParseError(
      () => parseDemoData(missingReal),
      `демо: нет снимков сессии ${ID_1113}`,
    );
    expectParseError(
      () => createDemoBackend(missingReal),
      `демо: нет снимков сессии ${ID_1113}`,
    );

    const protoKey = freshDemoData();
    protoKey.sessions['toString'] = protoKey.sessions[ID_1113];
    expectParseError(() => parseDemoData(protoKey), 'демо: нет снимков сессии toString');
  });
});

describe('8.4: команды list_antigravity_sessions, load_session_details, open_session_db, plugin:dialog|open, неизвестная команда', () => {
  it('8.4: list_antigravity_sessions — ответ, roots (null, нет, массив) и не-объектный payload', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);

    expect(backend('list_antigravity_sessions')).toEqual(data.list);
    expect(backend('list_antigravity_sessions', undefined)).toEqual(data.list);
    expect(backend('list_antigravity_sessions', null)).toEqual(data.list);
    expect(backend('list_antigravity_sessions', 'ignored')).toEqual(data.list);
    expect(backend('list_antigravity_sessions', [])).toEqual(data.list);
    expect(backend('list_antigravity_sessions', {})).toEqual(data.list);
    expect(backend('list_antigravity_sessions', { roots: null })).toEqual(data.list);
    expect(backend('list_antigravity_sessions', { roots: undefined })).toEqual(data.list);

    expectCommandError(
      () => backend('list_antigravity_sessions', { roots: [] }),
      DEMO_ROOTS_ERROR,
    );
    expectCommandError(
      () => backend('list_antigravity_sessions', { roots: ['C:\\custom'] }),
      DEMO_ROOTS_ERROR,
    );
    expectCommandError(
      () => backend('list_antigravity_sessions', { roots: '' }),
      DEMO_ROOTS_ERROR,
    );
  });

  it('8.4: load_session_details — ответ, roots, несуществующая сессия и constructor/__proto__', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);

    expect(backend('load_session_details', { sessionId: ID_9911, roots: null })).toEqual(
      data.sessions[ID_9911],
    );
    expect(backend('load_session_details', { sessionId: ID_7363 })).toEqual(
      data.sessions[ID_7363],
    );

    expectCommandError(
      () => backend('load_session_details', { sessionId: ID_9911, roots: [] }),
      DEMO_ROOTS_ERROR,
    );
    expectCommandError(
      () => backend('load_session_details', { sessionId: 'unknown', roots: ['C:\\x'] }),
      DEMO_ROOTS_ERROR,
    );

    expectCommandError(
      () => backend('load_session_details', { sessionId: 'no-such-session', roots: null }),
      { code: 'session_not_found', message: 'session not found: no-such-session' },
    );
    expectCommandError(
      () => backend('load_session_details', { sessionId: 'constructor', roots: null }),
      { code: 'session_not_found', message: 'session not found: constructor' },
    );
    expectCommandError(
      () => backend('load_session_details', { sessionId: '__proto__', roots: null }),
      { code: 'session_not_found', message: 'session not found: __proto__' },
    );
    expectCommandError(
      () => backend('load_session_details', { sessionId: 'toString', roots: null }),
      { code: 'session_not_found', message: 'session not found: toString' },
    );

    // Вызов без аргументов не падает TypeError, а отдаёт session_not_found
    const noPayloadErr = catchThrown(() => backend('load_session_details')) as DemoCommandError;
    expect(noPayloadErr).not.toBeInstanceOf(Error);
    expect(noPayloadErr.code).toBe('session_not_found');
    expect(noPayloadErr.message.startsWith('session not found: ')).toBe(true);
  });

  it('8.4: open_session_db — точный путь и все отклонённые варианты пути', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);

    const validPath = `${DEMO_DIR}\\${ID_1113}.db`;
    expect(backend('open_session_db', { path: validPath })).toEqual(data.sessions[ID_1113]);

    const invalidPaths = [
      `D:\\AOI-demo\\conversations\\${ID_1113}.db`, // другой диск с той же папкой
      `${DEMO_DIR}\\${ID_1113}_db`, // _db вместо .db (проверка экранирования точки)
      `${DEMO_DIR}\\sub\\${ID_1113}.db`, // подпапка
      `C:/AOI-demo/conversations/${ID_1113}.db`, // прямые слэши вместо \
      `${DEMO_DIR}/${ID_1113}.db`, // прямой слэш перед именем файла
      `${DEMO_DIR}\\${ID_1113}`, // без .db
      `${DEMO_DIR}\\${ID_1113}.db.bak`, // другое окончание
      `${DEMO_DIR}\\00000000-0000-0000-0000-000000000000.db`, // нет такой сессии
      `${DEMO_DIR}\\.db`, // пустой id (\.db)
      `${DEMO_DIR}\\constructor.db`, // свойство прототипа
      `${DEMO_DIR}\\__proto__.db`, // свойство прототипа
      `${DEMO_DIR}2\\${ID_1113}.db`, // другая папка с тем же префиксом
    ];

    for (const badPath of invalidPaths) {
      expectCommandError(() => backend('open_session_db', { path: badPath }), {
        code: 'file_not_found',
        message: `database file not found: ${badPath}`,
      });
    }

    const noPayloadErr = catchThrown(() => backend('open_session_db')) as DemoCommandError;
    expect(noPayloadErr).not.toBeInstanceOf(Error);
    expect(noPayloadErr.code).toBe('file_not_found');
    expect(noPayloadErr.message.startsWith('database file not found: ')).toBe(true);
  });

  it('8.4: plugin:dialog|open → путь → open_session_db этого пути возвращает оркестратора 99115745', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);

    const expectedDialogPath = `${DEMO_DIR}\\${ID_9911}.db`;
    expect(backend('plugin:dialog|open')).toBe(expectedDialogPath);
    expect(
      backend('plugin:dialog|open', {
        options: { multiple: false, directory: false },
      }),
    ).toBe(expectedDialogPath);

    const dialogPath = backend('plugin:dialog|open') as string;
    const opened = backend('open_session_db', { path: dialogPath }) as SessionDetails;
    expect(opened).toEqual(data.sessions[ID_9911]);
  });

  it('8.4: неизвестная команда бросает ровно строку "Command <cmd> not found"', () => {
    const backend = createDemoBackend(freshDemoData());

    expectThrownString(() => backend('get_system_status'), 'Command get_system_status not found');
    expectThrownString(
      () => backend('nonexistent_cmd', { x: 1 }),
      'Command nonexistent_cmd not found',
    );
  });
});

describe('8.5: load_subagent_sessions (§3.4)', () => {
  it('8.5: смешанный список в порядке запроса, формат session и обнуление child у посредника a8eb3a39 без мутации данных', () => {
    const data = freshDemoData();
    const originalA8Child = structuredClone(data.sessions[ID_A8EB].subagents!.subagents[0].child);
    expect(originalA8Child).not.toBeNull();

    const backend = createDemoBackend(data);
    const ids = [ID_AA27, 'missing-session', '../escape', '', ID_A8EB, ID_AA27];

    const result = backend('load_subagent_sessions', {
      ids,
      roots: null,
      nearDb: null,
    }) as SubagentLoad[];

    expect(result).toHaveLength(ids.length);
    expect(result.map((item) => item.id)).toEqual(ids);

    const aa27Session = data.sessions[ID_AA27];
    expect(result[0]).toEqual({
      id: ID_AA27,
      status: 'ok',
      session: {
        cascade_id: ID_AA27,
        steps: aa27Session.steps,
        subagents: {
          ...aa27Session.subagents!,
          subagents: aa27Session.subagents!.subagents.map((link) => ({ ...link, child: null })),
        },
      },
      error: null,
    });
    expect(Object.keys(result[0].session!)).toEqual(['cascade_id', 'steps', 'subagents']);

    expect(result[1]).toEqual({
      id: 'missing-session',
      status: 'not_found',
      session: null,
      error: null,
    });

    expect(result[2]).toEqual({
      id: '../escape',
      status: 'error',
      session: null,
      error: { code: 'invalid_id', message: 'invalid session id: ../escape' },
    });

    expect(result[3]).toEqual({
      id: '',
      status: 'error',
      session: null,
      error: { code: 'invalid_id', message: 'invalid session id: ' },
    });

    // Посредник a8eb3a39: ключи session строго cascade_id, steps, subagents; у всех связей child: null
    const a8Item = result[4];
    const a8Original = data.sessions[ID_A8EB];
    expect(a8Item.status).toBe('ok');
    expect(a8Item.error).toBeNull();
    expect(a8Item.session).not.toBeNull();
    expect(Object.keys(a8Item.session!)).toEqual(['cascade_id', 'steps', 'subagents']);
    expect(a8Item.session!.subagents.subagents.length).toBeGreaterThan(0);
    for (const link of a8Item.session!.subagents.subagents) {
      expect(link.child).toBeNull();
    }
    expect(a8Item).toEqual({
      id: ID_A8EB,
      status: 'ok',
      session: {
        cascade_id: ID_A8EB,
        steps: a8Original.steps,
        subagents: {
          problems: a8Original.subagents!.problems,
          unlinked_reports: a8Original.subagents!.unlinked_reports,
          subagents: a8Original.subagents!.subagents.map((link) => ({ ...link, child: null })),
        },
      },
      error: null,
    });

    // Повторный id в запросе также возвращается
    expect(result[5]).toEqual(result[0]);

    // Исходные данные стенда не изменились: child у a8eb3a39 остался не null
    expect(data.sessions[ID_A8EB].subagents!.subagents[0].child).toEqual(originalA8Child);
    const reloadedA8 = backend('load_session_details', {
      sessionId: ID_A8EB,
      roots: null,
    }) as SessionDetails;
    expect(reloadedA8.subagents!.subagents[0].child).toEqual(originalA8Child);
  });

  it('8.5: проверка допустимости id (длина 1, 100, 101, A_b-9, a.b, constructor, __proto__)', () => {
    const backend = createDemoBackend(freshDemoData());
    const id1 = 'x';
    const id100 = 'a'.repeat(100);
    const id101 = 'a'.repeat(101);

    const ids = [id1, id100, id101, 'A_b-9', 'a.b', 'constructor', '__proto__', 'a b', 'тест'];
    const result = backend('load_subagent_sessions', { ids }) as SubagentLoad[];

    expect(result).toEqual([
      { id: id1, status: 'not_found', session: null, error: null },
      { id: id100, status: 'not_found', session: null, error: null },
      {
        id: id101,
        status: 'error',
        session: null,
        error: { code: 'invalid_id', message: `invalid session id: ${id101}` },
      },
      { id: 'A_b-9', status: 'not_found', session: null, error: null },
      {
        id: 'a.b',
        status: 'error',
        session: null,
        error: { code: 'invalid_id', message: 'invalid session id: a.b' },
      },
      { id: 'constructor', status: 'not_found', session: null, error: null },
      { id: '__proto__', status: 'not_found', session: null, error: null },
      {
        id: 'a b',
        status: 'error',
        session: null,
        error: { code: 'invalid_id', message: 'invalid session id: a b' },
      },
      {
        id: 'тест',
        status: 'error',
        session: null,
        error: { code: 'invalid_id', message: 'invalid session id: тест' },
      },
    ]);
  });

  it('8.5: режимы nearDb (своя папка, с /, чужая папка, подпапка, без разделителя, пробелы) и проверка roots', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);
    const queryIds = [ID_AA27, 'missing-id', 'a.b'];

    const folderModeResult = backend('load_subagent_sessions', {
      ids: queryIds,
      roots: null,
      nearDb: null,
    }) as SubagentLoad[];

    // Своя папка через \ → совпадает с режимом папки
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: `${DEMO_DIR}\\${ID_9911}.db`,
      }),
    ).toEqual(folderModeResult);

    // Своя папка с прямым слэшем перед именем файла (папка до последнего / равна dir) → совпадает с режимом папки
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: `${DEMO_DIR}/anchor.db`,
      }),
    ).toEqual(folderModeResult);

    // Путь целиком на / (папка C:/AOI-demo/conversations ≠ dir) → допустимые not_found, недопустимые error
    const foreignExpected: SubagentLoad[] = [
      { id: ID_AA27, status: 'not_found', session: null, error: null },
      { id: 'missing-id', status: 'not_found', session: null, error: null },
      {
        id: 'a.b',
        status: 'error',
        session: null,
        error: { code: 'invalid_id', message: 'invalid session id: a.b' },
      },
    ];
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: 'C:/AOI-demo/conversations/anchor.db',
      }),
    ).toEqual(foreignExpected);

    // Чужая папка
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: 'D:\\other\\anchor.db',
      }),
    ).toEqual(foreignExpected);

    // Подпапка
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: `${DEMO_DIR}\\sub\\anchor.db`,
      }),
    ).toEqual(foreignExpected);

    // Без папки (нет ни \ ни /)
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: 'anchor.db',
      }),
    ).toEqual(foreignExpected);

    // nearDb из одних пробелов → режим папки
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: null,
        nearDb: '   \t ',
      }),
    ).toEqual(folderModeResult);

    // nearDb + roots массивом → roots НЕ проверяется, ошибки нет (и в своей, и в чужой папке)
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: ['C:\\custom'],
        nearDb: `${DEMO_DIR}\\${ID_9911}.db`,
      }),
    ).toEqual(folderModeResult);
    expect(
      backend('load_subagent_sessions', {
        ids: queryIds,
        roots: ['C:\\custom'],
        nearDb: 'D:\\other\\anchor.db',
      }),
    ).toEqual(foreignExpected);

    // Режим папки (nearDb нет / null / пустая / пробелы) + roots массивом → demo_roots
    for (const emptyNearDb of [undefined, null, '', '   ']) {
      expectCommandError(
        () =>
          backend('load_subagent_sessions', {
            ids: queryIds,
            roots: ['C:\\custom'],
            nearDb: emptyNearDb,
          }),
        DEMO_ROOTS_ERROR,
      );
    }

    // Пустой список ids (вызов без ids ТЗ не определяет — Rust отвечает ошибкой аргументов; правка верификатора)
    expect(backend('load_subagent_sessions', { ids: [], roots: null, nearDb: null })).toEqual([]);
  });
});

describe('8.6: get_timetravel_snapshot (§3.5, §3.6)', () => {
  it('8.6: все 70 контрольных случаев snapshot_golden.json совпадают по шапке, gates, файлам, sha256, длине, патчам и конфликтам', () => {
    const golden = loadGolden();
    expect(golden.cases).toHaveLength(97);

    const backend = createDemoBackend(freshDemoData());

    for (const c of golden.cases) {
      backend('load_session_details', { sessionId: c.session, roots: null });
      const rawRes = backend('get_timetravel_snapshot', {
        cascadeId: c.session,
        stepIdx: c.step_idx,
      });
      const res = parseTimeTravelSnapshot(rawRes);

      expect(res.cascade_id).toBe(c.session);
      expect(res.step_count).toBe(c.step_count);
      expect(res.first_idx).toBe(c.first_idx);
      expect(res.last_idx).toBe(c.last_idx);
      expect(res.snapshot.step_idx).toBe(c.step_idx);
      expect(res.snapshot.gates).toEqual(c.gates);

      const actualKeys = Object.keys(res.snapshot.files).sort();
      const expectedKeys = Object.keys(c.files).sort();
      expect(actualKeys).toEqual(expectedKeys);

      for (const fileKey of expectedKeys) {
        const actual = res.snapshot.files[fileKey];
        const expected = c.files[fileKey];
        expect(actual.path).toBe(fileKey);
        expect(actual.completeness).toBe(expected.completeness);
        expect(actual.deleted).toBe(expected.deleted);
        expect(actual.content === null ? null : sha256Utf8(actual.content)).toBe(
          expected.content_sha256,
        );
        expect(actual.content === null ? null : actual.content.length).toBe(
          expected.content_length,
        );
        expect(actual.partial_patches).toHaveLength(expected.partial_patches);
        expect(actual.conflicts).toHaveLength(expected.conflicts);
      }
    }
  });

  it('8.6: кэш loadedId — до загрузки, другая сессия, неизменность при ошибках и load_subagent_sessions, смена через open_session_db и load_session_details', () => {
    const backend = createDemoBackend(freshDemoData());

    // До загрузки сессии
    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx: 0 }),
      {
        code: 'session_not_loaded',
        message: `no session is currently loaded in cache (requested '${ID_1113}')`,
      },
    );

    // Ошибки загрузки и прочие команды не заполняют пустой кэш
    expectCommandError(
      () => backend('load_session_details', { sessionId: 'no-such-id', roots: null }),
      { code: 'session_not_found', message: 'session not found: no-such-id' },
    );
    expectCommandError(
      () => backend('open_session_db', { path: 'D:\\bad.db' }),
      { code: 'file_not_found', message: 'database file not found: D:\\bad.db' },
    );
    backend('load_subagent_sessions', { ids: [ID_1113], roots: null, nearDb: null });
    backend('list_antigravity_sessions', { roots: null });
    backend('plugin:dialog|open');

    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx: 0 }),
      {
        code: 'session_not_loaded',
        message: `no session is currently loaded in cache (requested '${ID_1113}')`,
      },
    );

    // Загрузка через load_session_details ставит loadedId = ID_1113
    backend('load_session_details', { sessionId: ID_1113, roots: null });
    const snap1113 = backend('get_timetravel_snapshot', {
      cascadeId: ID_1113,
      stepIdx: 0,
    }) as TimeTravelSnapshot;
    expect(snap1113.cascade_id).toBe(ID_1113);

    // Запрос другой сессии
    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_7363, stepIdx: 0 }),
      {
        code: 'session_not_loaded',
        message: `cached session is '${ID_1113}', requested '${ID_7363}'`,
      },
    );

    // Ошибки загрузки и load_subagent_sessions не меняют loadedId
    expectCommandError(
      () => backend('load_session_details', { sessionId: ID_7363, roots: ['C:\\x'] }),
      DEMO_ROOTS_ERROR,
    );
    expectCommandError(
      () => backend('load_session_details', { sessionId: 'missing', roots: null }),
      { code: 'session_not_found', message: 'session not found: missing' },
    );
    expectCommandError(
      () => backend('open_session_db', { path: `${DEMO_DIR}\\missing.db` }),
      { code: 'file_not_found', message: `database file not found: ${DEMO_DIR}\\missing.db` },
    );
    backend('load_subagent_sessions', { ids: [ID_7363, ID_9911], roots: null, nearDb: null });
    backend('load_subagent_sessions', {
      ids: [ID_7363],
      roots: null,
      nearDb: `${DEMO_DIR}\\${ID_9911}.db`,
    });

    expect(
      (
        backend('get_timetravel_snapshot', {
          cascadeId: ID_1113,
          stepIdx: 0,
        }) as TimeTravelSnapshot
      ).cascade_id,
    ).toBe(ID_1113);
    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_7363, stepIdx: 0 }),
      {
        code: 'session_not_loaded',
        message: `cached session is '${ID_1113}', requested '${ID_7363}'`,
      },
    );

    // open_session_db меняет loadedId на ID_7363
    backend('open_session_db', { path: `${DEMO_DIR}\\${ID_7363}.db` });
    expect(
      (
        backend('get_timetravel_snapshot', {
          cascadeId: ID_7363,
          stepIdx: 0,
        }) as TimeTravelSnapshot
      ).cascade_id,
    ).toBe(ID_7363);
    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx: 0 }),
      {
        code: 'session_not_loaded',
        message: `cached session is '${ID_7363}', requested '${ID_1113}'`,
      },
    );

    // load_session_details снова меняет loadedId обратно на ID_1113
    backend('load_session_details', { sessionId: ID_1113, roots: null });
    expect(
      (
        backend('get_timetravel_snapshot', {
          cascadeId: ID_1113,
          stepIdx: 5,
        }) as TimeTravelSnapshot
      ).cascade_id,
    ).toBe(ID_1113);
  });

  it('8.6: граничные stepIdx (first_idx, last_idx) и ошибки out_of_range (-1, last_idx+1, 1.5, "3", null, NaN)', () => {
    const data = freshDemoData();
    const backend = createDemoBackend(data);
    const snapMeta = data.snapshots[ID_1113];
    backend('load_session_details', { sessionId: ID_1113, roots: null });

    const firstRes = backend('get_timetravel_snapshot', {
      cascadeId: ID_1113,
      stepIdx: snapMeta.first_idx,
    }) as TimeTravelSnapshot;
    expect(firstRes.snapshot.step_idx).toBe(snapMeta.first_idx);

    const lastRes = backend('get_timetravel_snapshot', {
      cascadeId: ID_1113,
      stepIdx: snapMeta.last_idx,
    }) as TimeTravelSnapshot;
    expect(lastRes.snapshot.step_idx).toBe(snapMeta.last_idx);

    const badStepIdxs: unknown[] = [-1, snapMeta.last_idx + 1, 1.5, '3', null, Number.NaN];
    for (const bad of badStepIdxs) {
      expectCommandError(
        () => backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx: bad }),
        {
          code: 'out_of_range',
          message: `step_idx ${String(bad)} is out of range [${snapMeta.first_idx}..=${snapMeta.last_idx}]`,
        },
      );
    }
  });

  it('8.6: восстановление по 3 точкам с set/removed (снятие и возврат файла), порядок запросов назад/вперёд и неизменяемость данных', () => {
    // SYNTHETIC-FIXTURE: таблица из 3 точек снимков с set и removed (включая снятие файла и его возврат, а также removed+set в одной точке и first_idx > 0), спецификация: docs/tasks/step_8.0_tz.md §1, §3.5, §3.6, §8.6
    const fileA1: FileSnapshot = {
      path: 'src/a.ts',
      completeness: 'Full',
      content: 'export const a = 1;\n',
      partial_patches: [],
      conflicts: [],
      deleted: false,
    };
    const fileB1: FileSnapshot = {
      path: 'src/b.ts',
      completeness: 'Full',
      content: 'export const b = 1;\n',
      partial_patches: [],
      conflicts: [],
      deleted: false,
    };
    const fileC1: FileSnapshot = {
      path: 'src/c.ts',
      completeness: 'Partial',
      content: null,
      partial_patches: [
        {
          step_idx: 6,
          call_id: 'call_c',
          tool: 'edit_file',
          target: 'old',
          replacement: 'new',
        },
      ],
      conflicts: [],
      deleted: false,
    };
    const fileA2: FileSnapshot = {
      path: 'src/a.ts',
      completeness: 'Full',
      content: 'export const a = 2;\n',
      partial_patches: [],
      conflicts: [],
      deleted: false,
    };
    const fileB2: FileSnapshot = {
      path: 'src/b.ts',
      completeness: 'Full',
      content: 'export const b = 2;\n',
      partial_patches: [],
      conflicts: [],
      deleted: false,
    };

    const gates0: GateSummary = { typecheck: null, build: null, tests: null, cargo_test: null };
    const gates1: GateSummary = {
      typecheck: { step_idx: 6, exit_code: 0 },
      build: null,
      tests: null,
      cargo_test: null,
    };
    const gates2: GateSummary = {
      typecheck: { step_idx: 6, exit_code: 0 },
      build: { step_idx: 10, exit_code: 0 },
      tests: { step_idx: 10, exit_code: 1 },
      cargo_test: null,
    };

    const points: DemoSnapshotPoint[] = [
      {
        from_idx: 2,
        gates: gates0,
        set: { 'src/a.ts': fileA1, 'src/b.ts': fileB1 },
        removed: [],
      },
      {
        from_idx: 6,
        gates: gates1,
        set: { 'src/c.ts': fileC1 },
        removed: ['src/a.ts'],
      },
      {
        from_idx: 10,
        gates: gates2,
        // src/b.ts есть и в removed, и в set — по §1 сначала removed, затем set
        set: { 'src/a.ts': fileA2, 'src/b.ts': fileB2 },
        removed: ['src/c.ts', 'src/b.ts'],
      },
    ];

    const data = freshDemoData();
    data.snapshots[ID_1113] = {
      step_count: 11,
      first_idx: 2,
      last_idx: 12,
      points,
    };
    const dataBefore = JSON.stringify(data.snapshots[ID_1113]);

    const backend = createDemoBackend(data);
    backend('load_session_details', { sessionId: ID_1113, roots: null });

    // Проверка нижней границы first_idx = 2 (шаг 1 вне диапазона)
    expectCommandError(
      () => backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx: 1 }),
      { code: 'out_of_range', message: 'step_idx 1 is out of range [2..=12]' },
    );

    const snap = (stepIdx: number): TimeTravelSnapshot =>
      parseTimeTravelSnapshot(
        backend('get_timetravel_snapshot', { cascadeId: ID_1113, stepIdx }),
      );

    // Ровно на точке 0 (2) и после неё / до точки 1 (5)
    const s2 = snap(2);
    expect(s2.snapshot).toEqual({
      step_idx: 2,
      files: { 'src/a.ts': fileA1, 'src/b.ts': fileB1 },
      gates: gates0,
    });
    const s5 = snap(5);
    expect(s5.snapshot).toEqual({
      step_idx: 5,
      files: { 'src/a.ts': fileA1, 'src/b.ts': fileB1 },
      gates: gates0,
    });

    // Ровно на точке 1 (6) и после неё / до точки 2 (9): a.ts убран, c.ts добавлен
    const s6 = snap(6);
    expect(s6.snapshot).toEqual({
      step_idx: 6,
      files: { 'src/b.ts': fileB1, 'src/c.ts': fileC1 },
      gates: gates1,
    });
    const s9 = snap(9);
    expect(s9.snapshot).toEqual({
      step_idx: 9,
      files: { 'src/b.ts': fileB1, 'src/c.ts': fileC1 },
      gates: gates1,
    });

    // Ровно на точке 2 (10) и после неё (12): a.ts возвращён (v2), c.ts убран, b.ts обновлён (v2)
    const s10 = snap(10);
    expect(s10.snapshot).toEqual({
      step_idx: 10,
      files: { 'src/a.ts': fileA2, 'src/b.ts': fileB2 },
      gates: gates2,
    });
    const s12 = snap(12);
    expect(s12.snapshot).toEqual({
      step_idx: 12,
      files: { 'src/a.ts': fileA2, 'src/b.ts': fileB2 },
      gates: gates2,
    });

    // Запрос назад после запроса вперёд и повторный запрос того же шага
    const s5Again = snap(5);
    expect(s5Again).toEqual(s5);
    const s6Again = snap(6);
    expect(s6Again).toEqual(s6);
    expect(s6Again.snapshot.files).not.toBe(s6.snapshot.files);

    // Изменение полученного files не портит последующие ответы и исходные данные
    s6Again.snapshot.files['src/injected.ts'] = fileA1;
    delete s6Again.snapshot.files['src/b.ts'];
    expect(snap(6)).toEqual(s6);
    expect(snap(12)).toEqual(s12);
    expect(JSON.stringify(data.snapshots[ID_1113])).toBe(dataBefore);
  });
});

describe('8.7: файлы стенда и изоляция основной программы', () => {
  it('8.7: src/demo/index.html соответствует §5 ТЗ', () => {
    const html = readFileSync(resolve(ROOT_DIR, 'src/demo/index.html'), 'utf8').replace(
      /\r\n/g,
      '\n',
    );
    const expected = [
      '<!doctype html>',
      '<html lang="ru">',
      '  <head>',
      '    <meta charset="UTF-8" />',
      '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      '    <title>AOI — демо (записанные сессии)</title>',
      '  </head>',
      '  <body>',
      '    <div id="root"></div>',
      '    <script type="module" src="./demoMain.ts"></script>',
      '  </body>',
      '</html>',
      '',
    ].join('\n');

    expect(html).toContain('<html lang="ru">');
    expect(html).toContain('<title>AOI — демо (записанные сессии)</title>');
    expect(html).toContain('<div id="root"></div>');
    expect(html).toContain('<script type="module" src="./demoMain.ts"></script>');
    expect(html).toBe(expected);
  });

  it('8.7: package.json содержит скрипт demo (§6) и неизменённый build', () => {
    const pkg = JSON.parse(readFileSync(resolve(ROOT_DIR, 'package.json'), 'utf8')) as {
      scripts: Record<string, string>;
    };

    expect(pkg.scripts.demo).toBe('vite --open /src/demo/index.html');
    expect(pkg.scripts.build).toBe('tsc && vite build');
  });

  it('8.7: src/demo/demoMain.ts вызывает mockIPC до динамического import("../main") и экспортирует DEMO_TITLE', () => {
    const src = readFileSync(resolve(ROOT_DIR, 'src/demo/demoMain.ts'), 'utf8');

    expect(src).toContain('@tauri-apps/api/mocks');
    expect(src).toContain('mockIPC');
    expect(src).toContain('createDemoBackend');
    expect(src).toContain('DEMO_TITLE');
    expect(src).toContain('AOI — демо (записанные сессии)');
    expect(src).not.toMatch(/^\s*import\s+[^;]*['"]\.\.\/main['"]/m);

    const mockPos = src.indexOf('mockIPC(');
    const dynImportMatch = /import\(\s*['"]\.\.\/main['"]\s*\)/.exec(src);
    expect(mockPos).toBeGreaterThanOrEqual(0);
    expect(dynImportMatch).not.toBeNull();
    expect(mockPos).toBeLessThan(dynImportMatch!.index);
  });

  it('8.7: программа не знает о демо — в index.html, vite.config.ts, src/main.tsx, src/services/ipcClient.ts нет demo и mocks', () => {
    const cleanFiles = [
      'index.html',
      'vite.config.ts',
      'src/main.tsx',
      'src/services/ipcClient.ts',
    ];
    for (const rel of cleanFiles) {
      const text = readFileSync(resolve(ROOT_DIR, rel), 'utf8');
      expect(text, `файл ${rel} не должен упоминать demo`).not.toMatch(/demo/i);
    }
    const ipcClientText = readFileSync(resolve(ROOT_DIR, 'src/services/ipcClient.ts'), 'utf8');
    expect(ipcClientText).not.toMatch(/mocks/i);
  });

  it('8.7: программа не знает о демо — ни один src/**/*.ts(x) вне src/demo/ (кроме тестов) не импортирует demo/ и @tauri-apps/api/mocks', () => {
    const srcDir = resolve(ROOT_DIR, 'src');
    const prodFiles = collectFilesRecursive(srcDir).filter((absPath) => {
      const rel = relative(ROOT_DIR, absPath).replace(/\\/g, '/');
      if (!/\.(ts|tsx)$/.test(rel)) {
        return false;
      }
      if (/\.(test|spec)\.(ts|tsx)$/.test(rel)) {
        return false;
      }
      return !rel.startsWith('src/demo/');
    });

    expect(prodFiles.length).toBeGreaterThan(20);

    for (const absPath of prodFiles) {
      const rel = relative(ROOT_DIR, absPath).replace(/\\/g, '/');
      const text = readFileSync(absPath, 'utf8');
      expect(text, `${rel} не должен импортировать из demo/`).not.toMatch(
        /(?:from\s+|import\s*\(\s*)['"][^'"]*(?:^|[./\\])demo\//,
      );
      expect(text, `${rel} не должен импортировать @tauri-apps/api/mocks`).not.toContain(
        '@tauri-apps/api/mocks',
      );
    }
  });
});
