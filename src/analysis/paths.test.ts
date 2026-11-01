// Пути из данных сессий (шаг 2.8). Написаны верификатором; агент не имеет права их менять.
// В данных один и тот же файл встречается как f:\AI\x, F:/AI/x и file:///f:/AI/x; «вне проекта» должно определяться верно.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { isInside, matchesGlob, normalizePath, pathKey, relativeTo } from './paths';

describe('normalizePath', () => {
  it.each([
    ['f:\\AI\\Antigravity\\src', 'f:/AI/Antigravity/src'],
    ['F:/AI/Antigravity', 'f:/AI/Antigravity'],
    ['file:///f:/AI/Antigravity/a%20b.ts', 'f:/AI/Antigravity/a b.ts'],
    ['file:///C:/Users/Admin/.gemini/x', 'c:/Users/Admin/.gemini/x'],
    ['file:///home/u/x', '/home/u/x'],
    ['f:\\AI\\\\Antigravity//src/./a/../b', 'f:/AI/Antigravity/src/b'],
    ['f:/AI/', 'f:/AI'],
    ['C:\\', 'c:/'],
    ['c:', 'c:/'],
    ['/', '/'],
    ['"C:\\Program Files\\x"', 'c:/Program Files/x'],
    ["'f:/a'", 'f:/a'],
    ['', ''],
    ['   ', ''],
    ['src/a.ts', 'src/a.ts'],
    ['./src//a.ts', 'src/a.ts'],
    ['src\\a\\b.ts', 'src/a/b.ts'],
    ['../x', '../x'],
    ['a/../../x', '../x'],
    ['../..', '../..'],
    ['a/../../..', '../..'],
    ['../../a', '../../a'],
    ['f:/../x', 'f:/x'],
    ['/../x', '/x'],
    ['~/x', '~/x'],
    ['$env:USERPROFILE\\a', '$env:USERPROFILE/a'],
    ['file:///f:/a%ZZ', 'f:/a%ZZ'],
    ['f:/a%20b', 'f:/a%20b'],
    ['F:/AI/ABC/Def.TS', 'f:/AI/ABC/Def.TS'],
  ])('N: %j → %j', (input, expected) => {
    expect(normalizePath(input)).toBe(expected);
  });

  it('N-idem: повторная нормализация ничего не меняет', () => {
    for (const x of ['f:\\AI\\x\\..\\y', 'file:///C:/a%20b', 'a/./b/../c', '../..', '/a//b', 'C:']) {
      expect(normalizePath(normalizePath(x))).toBe(normalizePath(x));
    }
  });

  it('K: pathKey приводит к нижнему регистру', () => {
    expect(pathKey('F:\\AI\\ANTIGRAVITY\\Src')).toBe('f:/ai/antigravity/src');
  });
});

describe('isInside', () => {
  const root = 'f:\\AI\\Antigravity';
  it.each([
    ['f:/AI/Antigravity/src/a.ts', true],
    ['F:\\ai\\antigravity\\SRC', true],
    ['f:/AI/Antigravity', true],
    ['f:/AI/Antigravity/', true],
    ['file:///f:/AI/Antigravity/x', true],
    ['f:/AI/Antigravity2/x', false],
    ['f:/AI', false],
    ['c:/Users/Admin/.gemini/x', false],
    ['f:/AI/Antigravity/../Other', false],
    ['src/a.ts', true],
    ['./a.ts', true],
    ['../x', false],
    ['..', false],
    ['a/../../x', false],
    ['', false],
    ['~/x', false],
    ['$env:USERPROFILE/x', false],
    ['%APPDATA%/x', false],
    ['/home/x', false],
    ['c:/', false],
  ])('I: %j → %j', (path, expected) => {
    expect(isInside(path, root)).toBe(expected);
  });

  it('I-drive: корень — целый диск', () => {
    expect(isInside('c:/x', 'c:/')).toBe(true);
    expect(isInside('C:\\x\\y', 'c:')).toBe(true);
    expect(isInside('d:/x', 'c:/')).toBe(false);
    expect(isInside('c:/', 'c:/')).toBe(true);
  });

  it('I-root: корень с хвостовым слэшем и другим видом записи', () => {
    expect(isInside('F:/AI/Antigravity/a', 'f:\\AI\\Antigravity\\')).toBe(true);
    expect(isInside('F:/AI/Antigravity2/a', 'f:\\AI\\Antigravity\\')).toBe(false);
  });
});

describe('relativeTo', () => {
  const root = 'f:\\AI\\Antigravity';
  it('R1: абсолютный путь внутри', () => {
    expect(relativeTo('f:\\AI\\Antigravity\\src\\a.ts', root)).toBe('src/a.ts');
  });
  it('R2: сам корень — пустая строка', () => {
    expect(relativeTo('F:/AI/Antigravity', root)).toBe('');
  });
  it('R3: снаружи — null', () => {
    expect(relativeTo('c:/x', root)).toBeNull();
    expect(relativeTo('../x', root)).toBeNull();
  });
  it('R4: относительный путь возвращается нормализованным', () => {
    expect(relativeTo('src\\a.ts', root)).toBe('src/a.ts');
  });
  it('R6: корень — целый диск', () => {
    expect(relativeTo('c:/x/y', 'c:\\')).toBe('x/y');
    expect(relativeTo('c:/', 'c:/')).toBe('');
  });
  it('R5: регистр пути из данных сохраняется', () => {
    expect(relativeTo('F:/ai/antigravity/Src/A.ts', root)).toBe('Src/A.ts');
  });
});

describe('matchesGlob', () => {
  it.each([
    ['package.json', 'package.json', true],
    ['sub/package.json', 'package.json', true],
    ['PACKAGE.JSON', 'package.json', true],
    ['tsconfig.node.json', 'tsconfig*.json', true],
    ['src/tsconfig.json', 'tsconfig*.json', true],
    ['tsconfig.txt', 'tsconfig*.json', false],
    ['vite.config.ts', 'vite.config.*', true],
    ['src/a.test.ts', '**/*.test.ts', true],
    ['a.test.ts', '**/*.test.ts', true],
    ['a.test.tsx', '**/*.test.ts', false],
    ['tests/a/b.ts', 'tests/**', true],
    ['tests/x', 'tests/**', true],
    ['src/tests/x', 'tests/**', false],
    ['scripts/a.mjs', 'scripts/**', true],
    ['scripts2/a', 'scripts/**', false],
    ['a1.ts', 'a?.ts', true],
    ['a12.ts', 'a?.ts', false],
    ['src/a.ts', 'src/*.ts', true],
    ['src/x/a.ts', 'src/*.ts', false],
    ['a/b.ts', 'a?b.ts', false],
    ['src/a/b.ts', 'src/a?b.ts', false],
    ['src/axb.ts', 'src/a?b.ts', true],
    ['a+b.ts', 'a+b.ts', true],
    ['axb.ts', 'a+b.ts', false],
    ['abts', 'a.ts', false],
    ['tests\\a.ts', 'tests/**', true],
    ['tests/a.ts', 'tests\\**', true],
    ['docs/a/b/c.md', 'docs/**/c.md', true],
    ['docs/c.md', 'docs/**/c.md', true],
  ])('G: %j ~ %j → %s', (rel, pat, expected) => {
    expect(matchesGlob(rel, pat)).toBe(expected);
  });
});
