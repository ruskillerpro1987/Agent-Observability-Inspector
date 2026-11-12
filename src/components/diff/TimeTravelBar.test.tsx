// @vitest-environment jsdom
// Написан tester по ТЗ 4.2-B (B2).
import '../../../tests/_guard.mjs';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TimeTravelBar } from './TimeTravelBar';

afterEach(cleanup);

const slider = () => screen.getByRole('slider', { name: 'Шаг сессии' }) as HTMLInputElement;
const button = (name: string) => screen.getByRole('button', { name }) as HTMLButtonElement;

describe('TimeTravelBar (B2)', () => {
  it('T1: ползунок использует позиции stepIdxs (пропуски idx не создают позиций) и подпись «Шаг {idx} ({поз} из {N})»', () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={5} onSelect={onSelect} />,
    );

    const range = slider();
    expect(range.type).toBe('range');
    expect(range.min).toBe('0');
    expect(range.max).toBe('2');
    expect(range.value).toBe('1');
    expect(screen.getByText('Шаг 5 (2 из 3)')).toBeTruthy();

    rerender(<TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={0} onSelect={onSelect} />);
    expect(slider().value).toBe('0');
    expect(screen.getByText('Шаг 0 (1 из 3)')).toBeTruthy();

    rerender(<TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={9} onSelect={onSelect} />);
    expect(slider().value).toBe('2');
    expect(screen.getByText('Шаг 9 (3 из 3)')).toBeTruthy();
  });

  it('T2: состояние disabled кнопок на краях, в середине и при N=1', () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={0} onSelect={onSelect} />,
    );

    expect(button('В начало').disabled).toBe(true);
    expect(button('Назад').disabled).toBe(true);
    expect(button('Вперёд').disabled).toBe(false);
    expect(button('В конец').disabled).toBe(false);

    rerender(<TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={5} onSelect={onSelect} />);
    expect(button('В начало').disabled).toBe(false);
    expect(button('Назад').disabled).toBe(false);
    expect(button('Вперёд').disabled).toBe(false);
    expect(button('В конец').disabled).toBe(false);

    rerender(<TimeTravelBar stepIdxs={[0, 5, 9]} currentIdx={9} onSelect={onSelect} />);
    expect(button('В начало').disabled).toBe(false);
    expect(button('Назад').disabled).toBe(false);
    expect(button('Вперёд').disabled).toBe(true);
    expect(button('В конец').disabled).toBe(true);

    rerender(<TimeTravelBar stepIdxs={[7]} currentIdx={7} onSelect={onSelect} />);
    expect(slider().min).toBe('0');
    expect(slider().max).toBe('0');
    expect(slider().value).toBe('0');
    expect(screen.getByText('Шаг 7 (1 из 1)')).toBeTruthy();
    expect(button('В начало').disabled).toBe(true);
    expect(button('Назад').disabled).toBe(true);
    expect(button('Вперёд').disabled).toBe(true);
    expect(button('В конец').disabled).toBe(true);
  });

  it('T3: движение ползунка и каждая из 4 кнопок передают точный idx в onSelect', () => {
    const onSelect = vi.fn();
    render(<TimeTravelBar stepIdxs={[1, 3, 8, 12, 20]} currentIdx={8} onSelect={onSelect} />);

    fireEvent.change(slider(), { target: { value: '4' } });
    expect(onSelect).toHaveBeenLastCalledWith(20);

    fireEvent.change(slider(), { target: { value: '0' } });
    expect(onSelect).toHaveBeenLastCalledWith(1);

    fireEvent.click(button('В начало'));
    expect(onSelect).toHaveBeenLastCalledWith(1);

    fireEvent.click(button('Назад'));
    expect(onSelect).toHaveBeenLastCalledWith(3);

    fireEvent.click(button('Вперёд'));
    expect(onSelect).toHaveBeenLastCalledWith(12);

    fireEvent.click(button('В конец'));
    expect(onSelect).toHaveBeenLastCalledWith(20);

    expect(onSelect).toHaveBeenCalledTimes(6);
  });

  it('T4: выключенные кнопки не вызывают onSelect при клике', () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <TimeTravelBar stepIdxs={[2, 10]} currentIdx={2} onSelect={onSelect} />,
    );

    fireEvent.click(button('В начало'));
    fireEvent.click(button('Назад'));
    expect(onSelect).not.toHaveBeenCalled();

    rerender(<TimeTravelBar stepIdxs={[2, 10]} currentIdx={10} onSelect={onSelect} />);
    fireEvent.click(button('Вперёд'));
    fireEvent.click(button('В конец'));
    expect(onSelect).not.toHaveBeenCalled();

    rerender(<TimeTravelBar stepIdxs={[4]} currentIdx={4} onSelect={onSelect} />);
    for (const name of ['В начало', 'Назад', 'Вперёд', 'В конец']) {
      fireEvent.click(button(name));
    }
    expect(onSelect).not.toHaveBeenCalled();
  });
});
