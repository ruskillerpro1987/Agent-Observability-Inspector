// CONTRACT-STUB: заготовка шага 8.10 (docs/tasks/step_8.10_tz.md §0). Builder заменяет файл целиком текстом Приложения В.
import React from 'react';
import type { DecodedStep } from '../../types/domain';

export interface ProblemSteps {
  idxs: number[];
  errors: number;
  cancelled: number;
}

export function collectProblemSteps(_steps: DecodedStep[]): ProblemSteps {
  throw new Error('CONTRACT-STUB: collectProblemSteps — шаг 8.10');
}

export function adjacentProblem(
  _idxs: number[],
  _selected: number | null,
  _direction: 1 | -1,
): number | null {
  throw new Error('CONTRACT-STUB: adjacentProblem — шаг 8.10');
}

export interface ProblemNavProps {
  problems: ProblemSteps;
  onlyProblems: boolean;
  onToggleOnlyProblems: () => void;
}

export function ProblemNav(_props: ProblemNavProps): React.JSX.Element {
  throw new Error('CONTRACT-STUB: ProblemNav — шаг 8.10');
}
