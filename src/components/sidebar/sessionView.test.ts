import '../../../tests/_guard.mjs';
import { describe, expect, it } from 'vitest';
import { listOf, sess, sub } from '../../../tests/_sidebar_helpers';
import type { ConversationInfo, SessionSummary } from '../../types/sessions';
import {
  buildSessionView,
  formatSessionTime,
  SESSION_SORTS,
  sessionMatches,
  sessionProject,
  sessionTime,
  sessionTitle,
  TITLE_MAX,
} from './sessionView';

function withInfo(
  id: string,
  infoOver: Partial<ConversationInfo>,
  sessOver: Partial<SessionSummary> = {},
): SessionSummary {
  return sess(id, {
    ...sessOver,
    info: {
      title: '',
      preview: '',
      step_count: 1,
      last_modified_unix_ms: 1_000_000,
      workspace_uris: [],
      agent_name: '',
      parent_conversation_id: null,
      ...infoOver,
    },
  });
}

describe('sessionView: константы', () => {
  it('экспортирует SESSION_SORTS и TITLE_MAX = 120', () => {
    expect(SESSION_SORTS).toEqual(['newest', 'oldest', 'title']);
    expect(TITLE_MAX).toBe(120);
  });
});

describe('sessionTitle', () => {
  it('берёт обрезанный по краям title, если он непуст', () => {
    expect(sessionTitle(withInfo('s1', { title: '  Задача 7.2  ', preview: 'Превью' }))).toBe(
      'Задача 7.2',
    );
  });

  it('при пустом/пробельном title берёт первую непустую строку preview (с trim)', () => {
    expect(
      sessionTitle(
        withInfo('s1', {
          title: '   \t ',
          preview: '\n  \r\n   Первая непустая строка  \nВторая строка',
        }),
      ),
    ).toBe('Первая непустая строка');
  });

  it('возвращает пустую строку без info, с info: null и при пустых title/preview', () => {
    expect(sessionTitle(sess('s1'))).toBe('');
    expect(sessionTitle(sess('s2', { info: null }))).toBe('');
    expect(sessionTitle(withInfo('s3', { title: ' ', preview: '\n \r\n' }))).toBe('');
  });

  it('ровно 120 символов не обрезаются, 121 символ обрезается до 120 + «…»', () => {
    const exact120 = 'а'.repeat(120);
    const over121 = `${'б'.repeat(120)}в`;
    expect(sessionTitle(withInfo('s1', { title: exact120 }))).toBe(exact120);
    const cut = sessionTitle(withInfo('s2', { title: over121 }));
    expect(cut).toBe(`${'б'.repeat(120)}…`);
    expect(cut.length).toBe(121);
  });
});

describe('sessionTime', () => {
  it('берёт info.last_modified_unix_ms при наличии info (включая 0)', () => {
    expect(
      sessionTime(withInfo('s1', { last_modified_unix_ms: 5000 }, { db_modified_unix_ms: 9000 })),
    ).toBe(5000);
    expect(
      sessionTime(withInfo('s2', { last_modified_unix_ms: 0 }, { db_modified_unix_ms: 9000 })),
    ).toBe(0);
  });

  it('без info (undefined или null) берёт db_modified_unix_ms, а если обоих нет — null', () => {
    expect(sessionTime(sess('s1', { db_modified_unix_ms: 12345 }))).toBe(12345);
    expect(sessionTime(sess('s2', { info: null, db_modified_unix_ms: 0 }))).toBe(0);
    expect(sessionTime(sess('s3', { db_modified_unix_ms: null }))).toBeNull();
    expect(sessionTime(sess('s4', { info: null, db_modified_unix_ms: null }))).toBeNull();
  });
});

describe('sessionProject', () => {
  it.each([
    ['file:///f%3A/AI/Antigravity', 'Antigravity'],
    ['file:///f%3A/AI/Luma/', 'Luma'],
    ['file:///f%3A/%D0%9F%D1%80%D0%BE%D0%B5%D0%BA%D1%82', 'Проект'],
    ['file:///f%3A/AI/bad%E0%A4%A', 'bad%E0%A4%A'],
  ])('разбирает URI %s → %s', (uri, expected) => {
    expect(sessionProject(withInfo('s1', { workspace_uris: [uri] }))).toBe(expected);
  });

  it('берёт URI из subagent, если у info список пуст или info отсутствует', () => {
    const s1 = withInfo(
      's1',
      { workspace_uris: [] },
      {
        subagent: {
          ...sub('R', 'T', 'alive'),
          workspace_uris: ['file:///f%3A/AI/SubProj/'],
        },
      },
    );
    expect(sessionProject(s1)).toBe('SubProj');

    const s2 = sess('s2', {
      subagent: {
        ...sub('R', 'T', 'alive'),
        workspace_uris: ['file:///f%3A/AI/OnlySub'],
      },
    });
    expect(sessionProject(s2)).toBe('OnlySub');
  });

  it('возвращает null, когда URI нет или последний сегмент пуст', () => {
    expect(sessionProject(sess('s1'))).toBeNull();
    // правка верификатора: по п.2.1 'file:///' → 'file:' (после '/' сегмента нет, slice(-1 + 1) = вся строка);
    // пустой сегмент дают '' и '///'
    expect(sessionProject(withInfo('s2', { workspace_uris: [''] }))).toBeNull();
    expect(sessionProject(withInfo('s3', { workspace_uris: ['///'] }))).toBeNull();
    expect(sessionProject(withInfo('s4', { workspace_uris: ['file:///'] }))).toBe('file:');
  });
});

describe('formatSessionTime', () => {
  it.each([
    [1794605961658, 60, '13.11.2026 22:39'],
    [1792278798170, 120, '18.10.2026 01:13'],
    [0, 0, '01.01.1970 00:00'],
    [1767231000000, -120, '31.12.2025 23:30'],
    [-1, 0, '31.12.1969 23:59'],
    [1794605961658, 330, '14.11.2026 03:09'],
  ])('форматирует (%i, %i) → %s', (ms, offset, expected) => {
    expect(formatSessionTime(ms, offset)).toBe(expected);
  });
});

describe('sessionMatches', () => {
  const sample = withInfo(
    'deadbeef-1111-4000-8000-000000000001',
    {
      title: 'Починка Декодера',
      preview: 'Детали превью',
      workspace_uris: ['file:///f%3A/AI/Antigravity'],
      agent_name: 'DeepCoderAgent',
    },
    {
      subagent: sub('Исследователь Кода', 'research', 'alive'),
    },
  );

  it('пустой запрос и запрос из пробелов всегда совпадают', () => {
    expect(sessionMatches(sample, '')).toBe(true);
    expect(sessionMatches(sample, '   \t\n  ')).toBe(true);
    expect(sessionMatches(sess('bare'), '')).toBe(true);
  });

  it('поиск нечувствителен к регистру и поддерживает кириллицу', () => {
    expect(sessionMatches(sample, 'починка')).toBe(true);
    expect(sessionMatches(sample, 'ДЕКОДЕРА')).toBe(true);
    expect(sessionMatches(sample, 'ИССЛЕДОВАТЕЛЬ')).toBe(true);
  });

  it('требует совпадения всех слов запроса (и позволяет в разных полях)', () => {
    expect(sessionMatches(sample, 'antigravity deadbeef')).toBe(true);
    expect(sessionMatches(sample, 'antigravity missingword')).toBe(false);
  });

  it('ищет по id, проекту, preview, agent_name, роли и типу субагента', () => {
    expect(sessionMatches(sample, 'deadbeef-1111')).toBe(true);
    expect(sessionMatches(sample, 'antigravity')).toBe(true);
    expect(sessionMatches(sample, 'превью')).toBe(true);
    expect(sessionMatches(sample, 'deepcoderagent')).toBe(true);
    expect(sessionMatches(sample, 'кода')).toBe(true);
    expect(sessionMatches(sample, 'research')).toBe(true);
    expect(sessionMatches(sample, 'отсутствует')).toBe(false);
  });
});

describe('buildSessionView', () => {
  it('сортирует корни в трёх режимах (newest, oldest, title), null и пустые названия в конце, равные — по id', () => {
    const rA = withInfo('id-b', { title: 'Бета', last_modified_unix_ms: 200 });
    const rB = withInfo('id-a', { title: 'Альфа', last_modified_unix_ms: 200 });
    const rOld = withInfo('id-old', { title: '', last_modified_unix_ms: 100 });
    const rNull = sess('id-null', { db_modified_unix_ms: null });
    const list = listOf([rA, rB, rOld, rNull], ['id-b', 'id-a', 'id-old', 'id-null']);

    const newest = buildSessionView(list, { query: '', sort: 'newest', project: null });
    expect(newest.roots.map((n) => n.session.cascade_id)).toEqual([
      'id-a',
      'id-b',
      'id-old',
      'id-null',
    ]);

    const oldest = buildSessionView(list, { query: '', sort: 'oldest', project: null });
    expect(oldest.roots.map((n) => n.session.cascade_id)).toEqual([
      'id-old',
      'id-a',
      'id-b',
      'id-null',
    ]);

    const byTitle = buildSessionView(list, { query: '', sort: 'title', project: null });
    expect(byTitle.roots.map((n) => n.session.cascade_id)).toEqual([
      'id-a',
      'id-b',
      'id-null',
      'id-old',
    ]);
  });

  it('дети не сортируются и сохраняют порядок child_ids при любой сортировке корней', () => {
    const list = listOf(
      [
        withInfo(
          'root1',
          { title: 'Root', last_modified_unix_ms: 100 },
          { child_ids: ['c-z', 'c-a'] },
        ),
        withInfo('c-z', { title: 'Яяя', last_modified_unix_ms: 50 }, { parent_cascade_id: 'root1' }),
        withInfo('c-a', { title: 'Ааа', last_modified_unix_ms: 999 }, { parent_cascade_id: 'root1' }),
      ],
      ['root1'],
    );
    for (const sort of SESSION_SORTS) {
      const view = buildSessionView(list, { query: '', sort, project: null });
      expect(view.roots[0].children.map((c) => c.session.cascade_id)).toEqual(['c-z', 'c-a']);
    }
  });

  it('фильтрует корни по проекту, не отсекая поддеревья с другим проектом', () => {
    const list = listOf(
      [
        withInfo(
          'r1',
          { title: 'R1', workspace_uris: ['file:///f%3A/AI/Alpha'] },
          { child_ids: ['c1'] },
        ),
        withInfo(
          'c1',
          { title: 'C1', workspace_uris: ['file:///f%3A/AI/Beta'] },
          { parent_cascade_id: 'r1' },
        ),
        withInfo('r2', { title: 'R2', workspace_uris: ['file:///f%3A/AI/Beta'] }),
      ],
      ['r1', 'r2'],
    );
    const view = buildSessionView(list, { query: '', sort: 'newest', project: 'Alpha' });
    expect(view.roots.map((n) => n.session.cascade_id)).toEqual(['r1']);
    expect(view.roots[0].children.map((n) => n.session.cascade_id)).toEqual(['c1']);
    expect(view.matched).toBe(2);
    expect(view.total).toBe(3);
  });

  it('поиск, совпавший только у ребёнка: корень остаётся, раскрыт в expandIds, matched = 1', () => {
    const list = listOf(
      [
        withInfo('r1', { title: 'Корень' }, { child_ids: ['c1', 'c2'] }),
        withInfo('c1', { title: 'Иголка в стоге' }, { parent_cascade_id: 'r1' }),
        withInfo('c2', { title: 'Другой ребёнок' }, { parent_cascade_id: 'r1' }),
        withInfo('r2', { title: 'Лишний корень' }),
      ],
      ['r1', 'r2'],
    );
    const view = buildSessionView(list, { query: 'иголка', sort: 'newest', project: null });
    expect(view.roots.map((n) => n.session.cascade_id)).toEqual(['r1']);
    expect(view.roots[0].children.map((n) => n.session.cascade_id)).toEqual(['c1']);
    expect(view.roots[0].children[0].depth).toBe(1);
    expect(view.matched).toBe(1);
    expect(view.total).toBe(4);
    expect([...view.expandIds]).toEqual(['r1']);
  });

  it('поиск, совпавший только у корня: неподходящие дети убраны, expandIds пуст', () => {
    const list = listOf(
      [
        withInfo('r1', { title: 'УникальныйЗапрос' }, { child_ids: ['c1'] }),
        withInfo('c1', { title: 'Обычный ребёнок' }, { parent_cascade_id: 'r1' }),
      ],
      ['r1'],
    );
    const view = buildSessionView(list, {
      query: 'уникальныйзапрос',
      sort: 'newest',
      project: null,
    });
    expect(view.roots.map((n) => n.session.cascade_id)).toEqual(['r1']);
    expect(view.roots[0].children).toEqual([]);
    expect(view.matched).toBe(1);
    expect(view.expandIds.size).toBe(0);
  });

  it('возвращает projects (уникальные проекты корней в порядке ru, без null) и не мутирует входной list', () => {
    const list = listOf(
      [
        withInfo('r1', { workspace_uris: ['file:///f%3A/AI/Beta'] }, { child_ids: ['c1'] }),
        withInfo('c1', { workspace_uris: ['file:///f%3A/AI/ChildOnly'] }, { parent_cascade_id: 'r1' }),
        withInfo('r2', { workspace_uris: ['file:///f%3A/AI/Alpha'] }),
        withInfo('r3', { workspace_uris: ['file:///f%3A/AI/Beta'] }),
        sess('r4'),
      ],
      ['r1', 'r2', 'r3', 'r4'],
    );
    const snapshot = structuredClone(list);
    const view = buildSessionView(list, { query: 'alpha', sort: 'title', project: null });
    expect(view.total).toBe(5);
    expect(view.projects).toEqual(['Alpha', 'Beta']);
    expect(list).toEqual(snapshot);
  });
});
