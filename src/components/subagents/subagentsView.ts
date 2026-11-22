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

// CONTRACT-STUB 10.1-C1: типы и подписи объявлены orchestrator; тела функций пишет builder (ТЗ п.2).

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

export function summaryLine(_summary: SubagentsSummary): string {
  throw new Error('CONTRACT-STUB 10.1-C1: summaryLine не реализована');
}

export function recountLine(_review: OrchestratorReview): string {
  throw new Error('CONTRACT-STUB 10.1-C1: recountLine не реализована');
}

export function aoiResultText(_event: AoiEvent): string {
  throw new Error('CONTRACT-STUB 10.1-C1: aoiResultText не реализована');
}

export function subVerdictText(_sub: ReviewSub): string {
  throw new Error('CONTRACT-STUB 10.1-C1: subVerdictText не реализована');
}

export function subSignalTexts(_sub: ReviewSub): string[] {
  throw new Error('CONTRACT-STUB 10.1-C1: subSignalTexts не реализована');
}

export function subTitle(_sub: ReviewSub): string {
  throw new Error('CONTRACT-STUB 10.1-C1: subTitle не реализована');
}

export function buildSubagentsView(_review: OrchestratorReview): SubagentsView {
  throw new Error('CONTRACT-STUB 10.1-C1: buildSubagentsView не реализована');
}
