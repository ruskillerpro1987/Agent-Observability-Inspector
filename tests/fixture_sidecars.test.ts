// Сквозные проверки scripts/fixture_sidecars.mjs (шаг 3.7): поиск и очистка -wal/-shm рядом с эталонными .db.
// Написаны верификатором; агент не имеет права их менять. Всё делается во временных папках, репозиторий не трогается.
import './_guard.mjs';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

const SCRIPT = resolve(process.cwd(), 'scripts/fixture_sidecars.mjs');
const root = mkdtempSync(join(tmpdir(), 'aoi-sc-'));
afterAll(() => rmSync(root, { recursive: true, force: true }));

let cwd = '';
let n = 0;
beforeEach(() => {
  cwd = join(root, `case${++n}`);
  mkdirSync(join(cwd, 'tests/fixtures/antigravity'), { recursive: true });
});
const put = (rel: string, size = 0, fill = 1) => {
  const p = join(cwd, rel);
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, Buffer.alloc(size, fill));
  return p;
};
const run = (args: string[] = []) => {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8', timeout: 30_000 });
  return { code: r.status, out: r.stdout, err: r.stderr };
};
const DB = 'tests/fixtures/antigravity/aaa.db';

describe('fixture_sidecars.mjs: поиск', () => {
  it('F1: чистая папка → «Спутников нет», код 0', () => {
    put(DB, 100, 7);
    const r = run();
    expect(r.code).toBe(0);
    expect(r.out).toBe('Спутников нет\n');
    expect(r.err).toBe('');
  });
  it('F2: пустая/несуществующая папка по умолчанию → код 0', () => {
    rmSync(join(cwd, 'tests'), { recursive: true });
    const r = run();
    expect(r.code).toBe(0);
    expect(r.out).toBe('Спутников нет\n');
  });
  it('F3: -wal и -shm найдены: строки «sidecar: путь (размер B)», итог, код 3, файлы целы', () => {
    put(DB, 100);
    put(`${DB}-wal`, 0);
    put(`${DB}-shm`, 32768);
    const r = run();
    expect(r.code).toBe(3);
    expect(r.out).toBe(
      `sidecar: ${DB}-shm (32768 B)\nsidecar: ${DB}-wal (0 B)\nНайдено: 2\n`,
    );
    expect(existsSync(join(cwd, `${DB}-wal`))).toBe(true);
    expect(existsSync(join(cwd, `${DB}-shm`))).toBe(true);
  });
  it('F4: порядок вывода по пути, несколько баз', () => {
    put('tests/fixtures/antigravity/b.db', 5);
    put('tests/fixtures/antigravity/a.db', 5);
    put('tests/fixtures/antigravity/b.db-wal', 0);
    put('tests/fixtures/antigravity/a.db-wal', 0);
    const r = run();
    expect(r.out.split('\n').slice(0, 2)).toEqual([
      'sidecar: tests/fixtures/antigravity/a.db-wal (0 B)',
      'sidecar: tests/fixtures/antigravity/b.db-wal (0 B)',
    ]);
  });
  it('F5: поиск рекурсивный (вложенные папки и верхний уровень tests/fixtures)', () => {
    put('tests/fixtures/real_session_sample.db', 5);
    put('tests/fixtures/real_session_sample.db-shm', 32768);
    put('tests/fixtures/x/y/z.db', 5);
    put('tests/fixtures/x/y/z.db-wal', 0);
    const r = run();
    expect(r.code).toBe(3);
    expect(r.out).toContain('sidecar: tests/fixtures/real_session_sample.db-shm (32768 B)');
    expect(r.out).toContain('sidecar: tests/fixtures/x/y/z.db-wal (0 B)');
    expect(r.out).toContain('Найдено: 2');
  });
  it('F6: «сирота» без парного .db и посторонние файлы игнорируются', () => {
    put('tests/fixtures/antigravity/orphan.db-wal', 0);
    put('tests/fixtures/antigravity/notes.txt-wal', 0);
    put('tests/fixtures/antigravity/data.db-journal', 0);
    put('tests/fixtures/antigravity/data.db', 5);
    const r = run();
    expect(r.code).toBe(0);
    expect(r.out).toBe('Спутников нет\n');
  });
  it('F7: --dir ограничивает поиск указанной папкой; можно несколько --dir', () => {
    put('tests/fixtures/antigravity/a.db', 5);
    put('tests/fixtures/antigravity/a.db-wal', 0);
    put('other/b.db', 5);
    put('other/b.db-shm', 32768);
    const only = run(['--dir', 'other']);
    expect(only.code).toBe(3);
    expect(only.out).toBe('sidecar: other/b.db-shm (32768 B)\nНайдено: 1\n');
    const both = run(['--dir', 'other', '--dir', 'tests/fixtures']);
    expect(both.out).toContain('Найдено: 2');
  });
  it('F8: сортировка по полному пути (а не порядок обхода): «a.db-wal» раньше «a/x.db-wal»', () => {
    put('tests/fixtures/a/x.db', 5);
    put('tests/fixtures/a/x.db-wal', 0);
    put('tests/fixtures/a.db', 5);
    put('tests/fixtures/a.db-wal', 0);
    const r = run();
    expect(r.out.split('\n').slice(0, 2)).toEqual([
      'sidecar: tests/fixtures/a.db-wal (0 B)',
      'sidecar: tests/fixtures/a/x.db-wal (0 B)',
    ]);
  });
  it('F9: по умолчанию просматривается ровно tests/fixtures, соседние папки — нет', () => {
    put('tests/other/q.db', 5);
    put('tests/other/q.db-shm', 32768);
    const r = run();
    expect(r.code).toBe(0);
    expect(r.out).toBe('Спутников нет\n');
  });
});

describe('fixture_sidecars.mjs: очистка (--clean)', () => {
  it('C1: пустой -wal и -shm удаляются, .db не тронут байт в байт, код 0', () => {
    const db = put(DB, 4096, 9);
    const before = readFileSync(db);
    put(`${DB}-wal`, 0);
    put(`${DB}-shm`, 32768);
    const r = run(['--clean']);
    expect(r.code).toBe(0);
    expect(r.out).toBe(
      `sidecar: ${DB}-shm (32768 B)\nsidecar: ${DB}-wal (0 B)\nУдалено: 2\n`,
    );
    expect(existsSync(join(cwd, `${DB}-wal`))).toBe(false);
    expect(existsSync(join(cwd, `${DB}-shm`))).toBe(false);
    expect(readFileSync(db).equals(before)).toBe(true);
    expect(readdirSync(join(cwd, 'tests/fixtures/antigravity'))).toEqual(['aaa.db']);
  });
  it('C2: только -shm без -wal тоже удаляется', () => {
    put(DB, 10);
    put(`${DB}-shm`, 32768);
    const r = run(['--clean']);
    expect(r.code).toBe(0);
    expect(r.out).toContain('Удалено: 1');
    expect(existsSync(join(cwd, `${DB}-shm`))).toBe(false);
  });
  it('C3: непустой -wal НЕ удаляется (может хранить данные), его -shm тоже остаётся, код 4', () => {
    put(DB, 10);
    put(`${DB}-wal`, 512);
    put(`${DB}-shm`, 32768);
    const r = run(['--clean']);
    expect(r.code).toBe(4);
    expect(r.out).toContain(`не удалён: ${DB}-wal (непустой WAL)`);
    expect(r.out).toContain(`не удалён: ${DB}-shm (рядом непустой WAL)`);
    expect(r.out).toContain('Удалено: 0');
    expect(existsSync(join(cwd, `${DB}-wal`))).toBe(true);
    expect(existsSync(join(cwd, `${DB}-shm`))).toBe(true);
  });
  it('C4: смесь — чистится только то, что безопасно; непарные и чужие файлы не затронуты', () => {
    put('tests/fixtures/antigravity/a.db', 10);
    put('tests/fixtures/antigravity/a.db-wal', 0);
    put('tests/fixtures/antigravity/a.db-shm', 32768);
    put('tests/fixtures/antigravity/b.db', 10);
    put('tests/fixtures/antigravity/b.db-wal', 7);
    const orphan = put('tests/fixtures/antigravity/orphan.db-wal', 0);
    const keep = put('tests/fixtures/antigravity/keep.json', 3);
    const r = run(['--clean']);
    expect(r.code).toBe(4);
    expect(r.out).toContain('Удалено: 2');
    expect(existsSync(join(cwd, 'tests/fixtures/antigravity/a.db-wal'))).toBe(false);
    expect(existsSync(join(cwd, 'tests/fixtures/antigravity/a.db-shm'))).toBe(false);
    expect(existsSync(join(cwd, 'tests/fixtures/antigravity/b.db-wal'))).toBe(true);
    expect(existsSync(orphan)).toBe(true);
    expect(existsSync(keep)).toBe(true);
  });
  it('C5: повторный запуск после очистки → «Спутников нет», код 0 (идемпотентность)', () => {
    put(DB, 10);
    put(`${DB}-wal`, 0);
    expect(run(['--clean']).code).toBe(0);
    const r = run(['--clean']);
    expect(r.code).toBe(0);
    expect(r.out).toBe('Спутников нет\n');
  });
});

describe('fixture_sidecars.mjs: аргументы', () => {
  it('A1: неизвестный аргумент → код 1, сообщение в stderr, ничего не удалено', () => {
    put(DB, 10);
    put(`${DB}-wal`, 0);
    const r = run(['--force']);
    expect(r.code).toBe(1);
    expect(r.err).toContain('Неизвестный аргумент: --force');
    expect(r.out).toBe('');
    expect(existsSync(join(cwd, `${DB}-wal`))).toBe(true);
  });
  it('A2: --dir без значения → код 1', () => {
    const r = run(['--dir']);
    expect(r.code).toBe(1);
    expect(r.err).toContain('--dir требует путь');
  });
});
