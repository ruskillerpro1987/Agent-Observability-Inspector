// @vitest-environment jsdom
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { REAL_STEPS } from '../../../tests/_stream_helpers';
import { useSessionStore } from '../../store/useSessionStore';
import type { DecodedStep } from '../../types/domain';
import type { SessionDetails } from '../../types/sessions';
import { StepInspector } from './StepInspector';

const EXPECTED_TABS = [
  { id: 'overview', label: 'Обзор', icon: 'info' },
  { id: 'thoughts', label: 'Размышления', icon: 'lightbulb' },
  { id: 'calls', label: 'Вызовы', icon: 'tools' },
  { id: 'result', label: 'Результат', icon: 'output' },
] as const;

const makeDetails = (steps: DecodedStep[]): SessionDetails => ({
  cascade_id: 'c1',
  trajectory: { trajectory_id: 't', cascade_id: 'c1', trajectory_type: 4, source: 1 },
  parent_cascade_id: null,
  parent_missing: false,
  step_count: steps.length,
  steps,
});

const openRealStep = (idx: number): void => {
  useSessionStore.setState({
    details: makeDetails(REAL_STEPS),
    detailsStatus: 'success',
    selectedId: 'c1',
  } as never);
  useSessionStore.getState().selectStep(idx);
};

function assertTabMarkup(tabs: HTMLElement[], expectedSelected: readonly string[]): void {
  expect(tabs).toHaveLength(EXPECTED_TABS.length);

  EXPECTED_TABS.forEach((spec, index) => {
    const btn = tabs[index];
    expect(btn.tagName).toBe('BUTTON');
    expect(btn.id).toBe(`inspector-tab-${spec.id}`);
    expect(btn.getAttribute('type')).toBe('button');
    expect(btn.getAttribute('role')).toBe('tab');
    expect(btn.getAttribute('class')).toBe('inspector-tab');
    expect(btn.getAttribute('aria-selected')).toBe(expectedSelected[index]);
    expect(btn.getAttribute('aria-controls')).toBe(`inspector-panel-${spec.id}`);
    expect(btn.tabIndex).toBe(expectedSelected[index] === 'true' ? 0 : -1);

    expect(btn.getAttribute('title')).toBe(spec.label);
    expect(btn.textContent).toBe(spec.label);
    expect(screen.getByRole('tab', { name: spec.label })).toBe(btn);

    expect(btn.childNodes).toHaveLength(2);
    expect(btn.children).toHaveLength(2);

    const iconNode = btn.childNodes[0];
    expect(iconNode.nodeType).toBe(Node.ELEMENT_NODE);
    expect((iconNode as HTMLElement).outerHTML).toBe(
      `<span class="codicon codicon-${spec.icon} aoi-icon" aria-hidden="true"></span>`,
    );

    const labelNode = btn.childNodes[1];
    expect(labelNode.nodeType).toBe(Node.ELEMENT_NODE);
    const labelEl = labelNode as HTMLElement;
    expect(labelEl.attributes).toHaveLength(1);
    expect(labelEl.getAttribute('class')).toBe('inspector-tab__label');
    expect(labelEl.childNodes).toHaveLength(1);
    expect(labelEl.childNodes[0].nodeType).toBe(Node.TEXT_NODE);
    expect(labelEl.childNodes[0].nodeValue).toBe(spec.label);
    expect(labelEl.outerHTML).toBe(`<span class="inspector-tab__label">${spec.label}</span>`);
  });
}

beforeEach(() => useSessionStore.setState(useSessionStore.getInitialState(), true));
afterEach(cleanup);

describe('StepInspector 8.5 — 4.2: разметка вкладок для шага 1 из REAL_STEPS', () => {
  it('у каждой из 4 вкладок ровно 2 дочерних узла (значок и span.inspector-tab__label), точный outerHTML, title, textContent и доступное имя', () => {
    openRealStep(1);
    render(<StepInspector />);

    const tabs = screen.getAllByRole('tab');
    assertTabMarkup(tabs, ['true', 'false', 'false', 'false']);
  });

  it('после щелчка «Результат» разметка всех четырёх вкладок сохраняется, aria-selected = false, false, false, true', () => {
    openRealStep(1);
    render(<StepInspector />);

    fireEvent.click(screen.getByRole('tab', { name: 'Результат' }));

    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.getAttribute('aria-selected'))).toEqual([
      'false',
      'false',
      'false',
      'true',
    ]);
    assertTabMarkup(tabs, ['false', 'false', 'false', 'true']);
  });

  it('элементов .inspector-tab__label в инспекторе ровно 4, все — прямые дети .inspector-tab', () => {
    openRealStep(1);
    const { container } = render(<StepInspector />);

    const assertLabels = () => {
      const labels = Array.from(container.querySelectorAll('.inspector-tab__label'));
      expect(labels).toHaveLength(4);
      const directLabels = Array.from(
        container.querySelectorAll('.inspector-tab > .inspector-tab__label'),
      );
      expect(directLabels).toEqual(labels);
      labels.forEach((el, index) => {
        expect(el.parentElement?.classList.contains('inspector-tab')).toBe(true);
        expect(el.parentElement?.getAttribute('role')).toBe('tab');
        expect(el.textContent).toBe(EXPECTED_TABS[index].label);
      });
    };

    assertLabels();
    fireEvent.click(screen.getByRole('tab', { name: 'Результат' }));
    assertLabels();
  });
});
