import type {
  OrchestratorEvent,
  OrchestratorReview,
  ReviewSub,
} from '../../analysis/orchestratorReview';
import type {
  ReportClaimSource,
  SubClaimStatus,
  SubSignalCode,
  SubVerdict,
} from '../../analysis/subagentCheck';
import type { SubagentsSummary } from '../../analysis/subagentSummary';

/** Строка вкладки «Сабы»: stepIdx — шаг оркестратора (кнопка), long — длинный текст под раскрытием. */
export interface ReviewRow {
  key: string;
  text: string;
  stepIdx: number | null;
  long: string | null;
}

/** Отчёт саба в карточке. */
export interface ReportView {
  key: string;
  heading: ReviewRow;
  source: string;
  content: string;
  claims: string[];
}

/** Карточка саба. */
export interface SubCardView {
  id: string;
  title: string;
  attention: boolean;
  info: ReviewRow[];
  task: string | null;
  reports: ReportView[];
  aoi: ReviewRow[];
  filesWritten: string[];
  filesRead: string[];
  commands: string[];
  actions: ReviewRow[];
  /** База саба загружена: можно открыть его сессию. */
  openable: boolean;
  /** Ключ строки карточки → шаг саба для перехода в его сессию. */
  subSteps: Record<string, number>;
}

/** Всё, что показывает вкладка «Сабы». */
export interface SubagentsView {
  summary: string;
  recount: string;
  task: string | null;
  common: ReviewRow[];
  linking: ReviewRow[];
  cards: SubCardView[];
  finalResponse: string | null;
}

type AoiEvent = Extract<OrchestratorEvent, { kind: 'aoi' }>;

export const VERDICT_LABELS: Record<SubVerdict, string> = {
  confirmed: 'заявления подтверждены',
  contradicted: 'есть опровергнутые заявления',
  unverified: 'есть непроверенные заявления',
  no_claims: 'проверяемых заявлений нет',
  no_report: 'отчёта нет',
  not_accepted: 'отчёт не принят',
  no_child: 'база саба не найдена',
};

export const READ_ERROR_LABEL = 'ошибка чтения базы';

export const SIGNAL_LABELS: Record<SubSignalCode, string> = {
  no_child: 'база саба не найдена',
  no_report: 'отчёта нет',
  killed: 'остановлен до отчёта',
  report_not_in_child: 'отчёта нет в сессии саба',
  work_after_report: 'работа после отчёта',
  last_tests_failed: 'последний прогон тестов упал',
  tests_stale: 'тесты устарели',
  repeat_loop: 'повтор одних и тех же действий',
  no_actions: 'кроме отчёта ничего не делал',
  suspicious_code: 'подозрительный код',
  no_report_block: 'нет блока aoi-report',
  bad_report_block: 'блок aoi-report с ошибкой',
};

export const SOURCE_LABELS: Record<ReportClaimSource, string> = {
  block: 'Заявления из блока aoi-report',
  text: 'Заявления из текста отчёта',
  none: 'Проверяемых заявлений нет',
  no_block: 'В задании контракт aoi-report, а блока нет: заявления не разобраны',
  bad_block: 'Блок aoi-report с ошибкой: заявления не разобраны',
};

export const CLAIM_MARKS: Record<SubClaimStatus, string> = {
  confirmed: '✔',
  contradicted: '✘',
  unverified: '?',
};

function formatAoiRange(from: number | null, to: number | null): string {
  if (from !== null && to !== null) {
    return ` (шаги ${from}–${to})`;
  }
  if (from !== null) {
    return ` (с шага ${from})`;
  }
  if (to !== null) {
    return ` (до шага ${to})`;
  }
  return '';
}

export function summaryLine(summary: SubagentsSummary): string {
  return `Сабов ${summary.total} · нужно посмотреть ${summary.needs_attention} · ошибок чтения ${summary.errors}`;
}

export function recountLine(review: OrchestratorReview): string {
  const stepSet = new Set<number>();
  for (const event of review.events) {
    if (event.kind === 'aoi') {
      stepSet.add(event.step_idx);
    }
  }
  if (stepSet.size === 0) {
    return 'Проверка пересчитана текущей версией AOI. Оркестратор AOI не вызывал.';
  }
  const steps = [...stepSet].sort((a, b) => a - b);
  return `Проверка пересчитана текущей версией AOI. Оркестратор вызывал AOI на шагах: ${steps.join(', ')}.`;
}

export function aoiResultText(event: AoiEvent): string {
  if (event.result === 'missing') {
    return 'ответа нет';
  }
  if (event.result === 'error') {
    return 'ошибка';
  }
  if (event.saved_to === null) {
    return 'ответ получен';
  }
  if (event.saved_read_step_idx !== null) {
    return `ответ сохранён в файл, прочитан на шаге ${event.saved_read_step_idx}`;
  }
  return 'ответ сохранён в файл, не прочитан';
}

export function subVerdictText(sub: ReviewSub): string {
  if (sub.check === null) {
    return READ_ERROR_LABEL;
  }
  return VERDICT_LABELS[sub.check.verdict];
}

export function subSignalTexts(sub: ReviewSub): string[] {
  if (sub.check === null) {
    return [];
  }
  const verdict: string = sub.check.verdict;
  const seen = new Set<SubSignalCode>();
  const labels: string[] = [];
  for (const signal of sub.check.signals) {
    if (signal.code === verdict || seen.has(signal.code)) {
      continue;
    }
    seen.add(signal.code);
    labels.push(SIGNAL_LABELS[signal.code]);
  }
  return labels;
}

export function subTitle(sub: ReviewSub): string {
  const parts: string[] = [
    sub.id.slice(0, 8),
    sub.link.role === null ? 'без роли' : sub.link.role,
    subVerdictText(sub),
  ];
  const signals = subSignalTexts(sub);
  if (signals.length > 0) {
    parts.push(signals.join(', '));
  }
  return parts.join(' · ');
}

/** Шаги саба у строк карточки: отчёты, сигналы, упавшие команды, прогоны тестов, коммиты (только с номером шага). */
export function subStepLinks(sub: ReviewSub): Record<string, number> {
  const { check } = sub;
  if (check === null) {
    return {};
  }
  const links: Record<string, number> = {};
  for (let i = 0; i < check.reports.length; i += 1) {
    const step = check.reports[i].child_step_idx;
    if (step !== null) {
      links[`report-${i}`] = step;
    }
  }
  for (let i = 0; i < check.signals.length; i += 1) {
    const step = check.signals[i].child_step_idx;
    if (step !== null) {
      links[`signal-${i}`] = step;
    }
  }
  if (check.facts !== null) {
    const { facts } = check;
    for (let i = 0; i < facts.failed_commands.length; i += 1) {
      links[`failed-${i}`] = facts.failed_commands[i].child_step_idx;
    }
    for (let i = 0; i < facts.test_runs.length; i += 1) {
      links[`tests-${i}`] = facts.test_runs[i].child_step_idx;
    }
    for (let i = 0; i < facts.commits.length; i += 1) {
      links[`commit-${i}`] = facts.commits[i].child_step_idx;
    }
  }
  return links;
}

function buildSubCardView(sub: ReviewSub, events: readonly OrchestratorEvent[]): SubCardView {
  const { link, check } = sub;

  const modelRequested = link.model_requested === null ? '—' : link.model_requested;
  const childModels =
    link.child !== null && link.child.models.length > 0
      ? link.child.models.join(', ')
      : '—';
  const termination =
    link.child !== null && link.child.last_termination !== null
      ? link.child.last_termination
      : '—';

  const info: ReviewRow[] = [
    { key: 'id', text: `Идентификатор: ${sub.id}`, stepIdx: null, long: null },
    {
      key: 'type',
      text: `Тип: ${link.type_name === null ? '—' : link.type_name}`,
      stepIdx: null,
      long: null,
    },
    {
      key: 'model',
      text: `Модель: запрошена ${modelRequested}; в базе саба ${childModels}`,
      stepIdx: null,
      long: null,
    },
    {
      key: 'call',
      text: `Запущен на шаге ${link.call_step_idx}`,
      stepIdx: link.call_step_idx,
      long: null,
    },
    {
      key: 'termination',
      text: `Завершение: ${termination}`,
      stepIdx: null,
      long: null,
    },
  ];

  if (sub.delegate_count !== null && sub.delegate_count > 0) {
    info.push({
      key: 'delegates',
      text: `Посредник: своих сабов ${sub.delegate_count}`,
      stepIdx: null,
      long: null,
    });
  }

  if (link.kill_step_idx !== null) {
    const k = link.kill_step_idx;
    const hasReportBeforeKill = link.reports.some((r) => r.step_idx < k);
    const killTiming = hasReportBeforeKill ? 'после отчёта' : 'до отчёта';
    info.push({
      key: 'kill',
      text: `Остановлен оркестратором на шаге ${k}: ${killTiming}`,
      stepIdx: k,
      long: null,
    });
  }

  const reports: ReportView[] = link.reports.map((report, i) => {
    const checkReport = check !== null ? check.reports[i] : undefined;
    const childStepIdx = checkReport !== undefined ? checkReport.child_step_idx : null;
    const childSuffix = childStepIdx !== null ? `, шаг саба ${childStepIdx}` : '';
    const heading: ReviewRow = {
      key: `report-${i}`,
      text: `Отчёт ${i + 1}: получен на шаге ${report.step_idx}${childSuffix}`,
      stepIdx: report.step_idx,
      long: null,
    };
    const claims: string[] =
      checkReport === undefined
        ? []
        : checkReport.claims.map((claim) => {
            const stepPart =
              claim.child_step_idx !== null ? ` (шаг саба ${claim.child_step_idx})` : '';
            const detailPart = claim.detail !== '' ? ` — ${claim.detail}` : '';
            return `${CLAIM_MARKS[claim.status]} ${claim.text}${stepPart}${detailPart}`;
          });

    return {
      key: `report-${i}`,
      heading,
      source: SOURCE_LABELS[sub.report_sources[i]],
      content: report.content,
      claims,
    };
  });

  const aoi: ReviewRow[] = [];
  if (check === null) {
    aoi.push({
      key: 'read-error',
      text: `Ошибка чтения базы саба: ${sub.error === null ? '—' : sub.error}`,
      stepIdx: null,
      long: null,
    });
  } else {
    aoi.push({
      key: 'verdict',
      text: `Вердикт: ${VERDICT_LABELS[check.verdict]}`,
      stepIdx: null,
      long: null,
    });
    for (let i = 0; i < check.signals.length; i += 1) {
      const signal = check.signals[i];
      const stepPart =
        signal.child_step_idx !== null ? ` (шаг саба ${signal.child_step_idx})` : '';
      const detailPart = signal.detail !== '' ? ` — ${signal.detail}` : '';
      aoi.push({
        key: `signal-${i}`,
        text: `Сигнал: ${SIGNAL_LABELS[signal.code]}${stepPart}${detailPart}`,
        stepIdx: signal.parent_step_idx,
        long: null,
      });
    }
    if (check.facts === null) {
      aoi.push({
        key: 'no-facts',
        text: 'Фактов нет: база саба не найдена',
        stepIdx: null,
        long: null,
      });
    } else {
      const { facts } = check;
      aoi.push({
        key: 'steps',
        text: `Шагов в сессии саба: ${facts.step_count}`,
        stepIdx: null,
        long: null,
      });
      for (let i = 0; i < facts.failed_commands.length; i += 1) {
        const fc = facts.failed_commands[i];
        aoi.push({
          key: `failed-${i}`,
          text: `Команда с ошибкой: ${fc.command} → код ${fc.exit_code} (шаг саба ${fc.child_step_idx})`,
          stepIdx: null,
          long: null,
        });
      }
      for (let i = 0; i < facts.test_runs.length; i += 1) {
        const tr = facts.test_runs[i];
        aoi.push({
          key: `tests-${i}`,
          text: `Прогон тестов: passed ${tr.passed}, failed ${tr.failed}, skipped ${tr.skipped} (шаг саба ${tr.child_step_idx})`,
          stepIdx: null,
          long: null,
        });
      }
      for (let i = 0; i < facts.commits.length; i += 1) {
        const cm = facts.commits[i];
        aoi.push({
          key: `commit-${i}`,
          text: `Коммит ${cm.hash}: ${cm.message} (шаг саба ${cm.child_step_idx})`,
          stepIdx: null,
          long: null,
        });
      }
    }
  }

  const facts = check !== null ? check.facts : null;
  const filesWritten =
    facts === null
      ? []
      : facts.files_written.map((f) => `${f.path} (шаги саба ${f.child_step_idxs.join(', ')})`);
  const filesRead =
    facts === null
      ? []
      : facts.files_read.map((f) => `${f.path} (шаги саба ${f.child_step_idxs.join(', ')})`);
  const commands =
    facts === null
      ? []
      : facts.commands.map(
          (c) =>
            `${c.command} → код ${c.exit_code === null ? '—' : c.exit_code} (шаг саба ${c.child_step_idx})`,
        );

  const timedActions: Array<{ step: number; row: ReviewRow }> = [];
  for (let n = 0; n < events.length; n += 1) {
    const event = events[n];
    if (event.kind === 'aoi' && event.sub_ids.includes(sub.id)) {
      timedActions.push({
        step: event.step_idx,
        row: {
          key: `aoi-${n}`,
          text: `Шаг ${event.step_idx}: AOI ${event.tool}${formatAoiRange(event.from, event.to)} — ${aoiResultText(event)}`,
          stepIdx: event.step_idx,
          long: null,
        },
      });
    } else if (event.kind === 'command' && event.sub_ids.includes(sub.id)) {
      timedActions.push({
        step: event.step_idx,
        row: {
          key: `command-${n}`,
          text: `Шаг ${event.step_idx}: команда ${event.command} → код ${event.exit_code === null ? '—' : event.exit_code}`,
          stepIdx: event.step_idx,
          long: null,
        },
      });
    }
  }
  for (let i = 0; i < link.instructions.length; i += 1) {
    const msg = link.instructions[i];
    timedActions.push({
      step: msg.step_idx,
      row: {
        key: `message-${i}`,
        text: `Шаг ${msg.step_idx}: сообщение сабу`,
        stepIdx: msg.step_idx,
        long: msg.text,
      },
    });
  }
  for (let i = 0; i < sub.orchestrator_read_files.length; i += 1) {
    const read = sub.orchestrator_read_files[i];
    timedActions.push({
      step: read.step_idx,
      row: {
        key: `read-${i}`,
        text: `Шаг ${read.step_idx}: прочитал файл саба ${read.path}`,
        stepIdx: read.step_idx,
        long: null,
      },
    });
  }
  if (link.kill_step_idx !== null) {
    timedActions.push({
      step: link.kill_step_idx,
      row: {
        key: 'kill',
        text: `Шаг ${link.kill_step_idx}: остановил саба`,
        stepIdx: link.kill_step_idx,
        long: null,
      },
    });
  }

  timedActions.sort((a, b) => a.step - b.step);

  const actions: ReviewRow[] =
    timedActions.length === 0
      ? [{ key: 'none', text: 'Действий по этому сабу нет', stepIdx: null, long: null }]
      : timedActions.map((entry) => entry.row);

  if (link.reports.length > 0) {
    actions.push({
      key: 'after-report',
      text: `Проверка через AOI после последнего отчёта: ${sub.aoi_checked_after_last_report ? 'да' : 'нет'}`,
      stepIdx: null,
      long: null,
    });
  }
  if (facts !== null && facts.files_written.length > 0) {
    actions.push({
      key: 'read-count',
      text: `Прочитал файлы, записанные сабом: ${sub.orchestrator_read_files.length} из ${facts.files_written.length}`,
      stepIdx: null,
      long: null,
    });
  }

  return {
    id: sub.id,
    title: subTitle(sub),
    attention: sub.needs_attention,
    info,
    task: link.prompt,
    reports,
    aoi,
    filesWritten,
    filesRead,
    commands,
    actions,
    openable: sub.state === 'loaded',
    subSteps: subStepLinks(sub),
  };
}

export function buildSubagentsView(review: OrchestratorReview): SubagentsView {
  const common: ReviewRow[] = [];
  for (let i = 0; i < review.events.length; i += 1) {
    const event = review.events[i];
    if (
      event.kind === 'aoi' &&
      (event.tool === 'check_all_subagents' || event.tool === 'list_subagents') &&
      event.target_id === review.session_id
    ) {
      common.push({
        key: `common-${i}`,
        text: `Шаг ${event.step_idx}: AOI ${event.tool} — охвачено сабов: ${event.sub_ids.length}; ${aoiResultText(event)}`,
        stepIdx: event.step_idx,
        long: null,
      });
    } else if (event.kind === 'question') {
      common.push({
        key: `common-${i}`,
        text: `Шаг ${event.step_idx}: вопрос пользователю`,
        stepIdx: event.step_idx,
        long: event.text,
      });
    } else if (event.kind === 'user') {
      common.push({
        key: `common-${i}`,
        text: `Шаг ${event.step_idx}: новое задание пользователя`,
        stepIdx: event.step_idx,
        long: event.text === '' ? null : event.text,
      });
    }
  }

  const linking: ReviewRow[] = [];
  for (let i = 0; i < review.problems.length; i += 1) {
    const p = review.problems[i];
    linking.push({
      key: `problem-${i}`,
      text: `Шаг ${p.step_idx}: ошибка связывания: ${p.code}`,
      stepIdx: p.step_idx,
      long: null,
    });
  }
  for (let i = 0; i < review.unlinked_reports.length; i += 1) {
    const u = review.unlinked_reports[i];
    linking.push({
      key: `unlinked-${i}`,
      text: `Шаг ${u.step_idx}: отчёт не привязан к сабу (отправитель: ${u.sender === null ? '—' : u.sender}, заголовок: ${u.title === null ? '—' : u.title})`,
      stepIdx: u.step_idx,
      long: null,
    });
  }

  return {
    summary: summaryLine(review.summary),
    recount: recountLine(review),
    task: review.task,
    common,
    linking,
    cards: review.subs.map((sub) => buildSubCardView(sub, review.events)),
    finalResponse: review.final_response,
  };
}
