// Доп. тест верификатора к шагу 9.33 (ТЗ п.1.2: раскрывается только пункт, где ровно одна пара {…}, других { и } нет).
// SYNTHETIC-FIXTURE: пункты с лишней или незакрытой скобкой и путь не от корня диска, спецификация: docs/tasks/step_9.33_tz.md пп.1.1–1.2.
import '../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { matchFile, parseLoadedItems } from './loadedClaims';

describe('шаг 9.33 (доп. верификатора): несбалансированные скобки не раскрываются', () => {
  it('X1. две { и одна } — пункт как был', () => {
    expect(parseLoadedItems('Загружено: {a,{b,c}').map((i) => i.text)).toEqual(['{a,{b,c}']);
  });

  it('X2. { без } — пункт как был', () => {
    expect(parseLoadedItems('Загружено: a{b,c').map((i) => i.text)).toEqual(['a{b,c']);
  });

  it('X3. одна { и две } — пункт как был', () => {
    expect(parseLoadedItems('Загружено: {a,b}}').map((i) => i.text)).toEqual(['{a,b}}']);
  });

  it('X4. ~/: путь должен начинаться с <диск>:/users/', () => {
    expect(matchFile('~/.gemini/x.md', 'f:/w/c:/users/admin/.gemini/x.md')).toBe(false);
  });
});
