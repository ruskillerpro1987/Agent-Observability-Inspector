import React from 'react';
import type { DecodedStep } from '../../types/domain';
import { useSessionStore } from '../../store/useSessionStore';
import { Icon } from '../shell/Icon';
import { stepProblem } from './stepSummary';

export interface ProblemSteps {
  idxs: number[];
  errors: number;
  cancelled: number;
}

export function collectProblemSteps(steps: DecodedStep[]): ProblemSteps {
  const idxs: number[] = [];
  let errors = 0;
  let cancelled = 0;
  for (const step of steps) {
    const problem = stepProblem(step);
    if (problem === null) {
      continue;
    }
    idxs.push(step.idx);
    if (problem.kind === 'error') {
      errors += 1;
    } else {
      cancelled += 1;
    }
  }
  idxs.sort((a, b) => a - b);
  return { idxs, errors, cancelled };
}

export function adjacentProblem(
  idxs: number[],
  selected: number | null,
  direction: 1 | -1,
): number | null {
  if (idxs.length === 0) {
    return null;
  }
  if (direction === 1) {
    if (selected === null) {
      return idxs[0];
    }
    const next = idxs.find((idx) => idx > selected);
    return next ?? idxs[0];
  }
  if (selected === null) {
    return idxs[idxs.length - 1];
  }
  for (let i = idxs.length - 1; i >= 0; i -= 1) {
    if (idxs[i] < selected) {
      return idxs[i];
    }
  }
  return idxs[idxs.length - 1];
}

export interface ProblemNavProps {
  problems: ProblemSteps;
  onlyProblems: boolean;
  onToggleOnlyProblems: () => void;
}

export function ProblemNav({
  problems,
  onlyProblems,
  onToggleOnlyProblems,
}: ProblemNavProps): React.JSX.Element {
  const selectedStepIdx = useSessionStore((s) => s.selectedStepIdx);
  const selectStep = useSessionStore((s) => s.selectStep);
  const total = problems.idxs.length;
  if (total === 0) {
    return (
      <div className="problem-nav" role="toolbar" aria-label="Проблемные шаги">
        <span className="problem-nav__none">
          <Icon name="pass" />
          Ошибок и отменённых шагов нет
        </span>
      </div>
    );
  }
  const position = selectedStepIdx === null ? -1 : problems.idxs.indexOf(selectedStepIdx);
  const go = (direction: 1 | -1) => {
    const idx = adjacentProblem(problems.idxs, selectedStepIdx, direction);
    if (idx !== null) {
      selectStep(idx);
    }
  };
  return (
    <div className="problem-nav" role="toolbar" aria-label="Проблемные шаги">
      {problems.errors > 0 && (
        <span
          className="problem-nav__count problem-nav__count--error"
          title={`Шагов с ошибкой: ${problems.errors}`}
        >
          <Icon name="error" />
          {`ошибок ${problems.errors}`}
        </span>
      )}
      {problems.cancelled > 0 && (
        <span
          className="problem-nav__count problem-nav__count--cancelled"
          title={`Отменённых шагов: ${problems.cancelled}`}
        >
          <Icon name="circle-slash" />
          {`отменено ${problems.cancelled}`}
        </span>
      )}
      <span className="problem-nav__actions">
        {position !== -1 && (
          <span className="problem-nav__pos">{`${position + 1} из ${total}`}</span>
        )}
        <button
          type="button"
          aria-label="Предыдущая проблема"
          title="Предыдущая проблема"
          onClick={() => go(-1)}
        >
          <Icon name="arrow-up" />
        </button>
        <button
          type="button"
          aria-label="Следующая проблема"
          title="Следующая проблема"
          onClick={() => go(1)}
        >
          <Icon name="arrow-down" />
        </button>
        <button
          type="button"
          className="problem-nav__filter"
          aria-pressed={onlyProblems}
          onClick={onToggleOnlyProblems}
        >
          <Icon name="filter" />
          Только проблемы
        </button>
      </span>
    </div>
  );
}
