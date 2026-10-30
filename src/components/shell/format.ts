export function pluralSteps(n: number): string {
  const abs = Math.abs(n);
  const rem100 = abs % 100;
  const rem10 = abs % 10;
  let form = 'шагов';

  if (rem100 < 11 || rem100 > 14) {
    if (rem10 === 1) {
      form = 'шаг';
    } else if (rem10 >= 2 && rem10 <= 4) {
      form = 'шага';
    }
  }

  return `${n} ${form}`;
}

export interface StatusBarDetails {
  cascade_id?: string;
  step_count?: number;
}

export interface StatusBarState {
  detailsStatus: 'idle' | 'loading' | 'error' | 'success' | string;
  details?: StatusBarDetails | null;
}

export function statusBarText(state: StatusBarState): string {
  if (state.detailsStatus === 'idle') {
    return 'Сессия не выбрана';
  }
  if (state.detailsStatus === 'loading') {
    return 'Загрузка сессии';
  }
  if (state.detailsStatus === 'error') {
    return 'Сессия не загружена';
  }
  if (state.detailsStatus === 'success') {
    if (!state.details || !state.details.cascade_id) {
      return 'Сессия не выбрана';
    }
    const idPrefix = state.details.cascade_id.slice(0, 8);
    const steps = pluralSteps(state.details.step_count ?? 0);
    return `Сессия ${idPrefix} · ${steps}`;
  }
  return 'Сессия не выбрана';
}
