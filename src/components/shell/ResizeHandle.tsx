import React, { useEffect, useRef } from 'react';

export interface ResizeHandleProps {
  side: 'left' | 'right';
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (width: number) => void;
}

export function ResizeHandle({
  side,
  label,
  value,
  min,
  max,
  onChange,
}: ResizeHandleProps): React.JSX.Element {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) {
      return;
    }
    e.preventDefault();

    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }

    const startX = e.clientX;
    const startWidth = value;

    const handleMouseMove = (ev: MouseEvent) => {
      const deltaX = ev.clientX - startX;
      const nextWidth = side === 'left' ? startWidth + deltaX : startWidth - deltaX;
      onChange(nextWidth);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      cleanupRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    cleanupRef.current = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 64 : 16;
    let handled = false;

    if (side === 'left') {
      if (e.key === 'ArrowRight') {
        onChange(value + step);
        handled = true;
      } else if (e.key === 'ArrowLeft') {
        onChange(value - step);
        handled = true;
      }
    } else {
      if (e.key === 'ArrowLeft') {
        onChange(value + step);
        handled = true;
      } else if (e.key === 'ArrowRight') {
        onChange(value - step);
        handled = true;
      }
    }

    if (e.key === 'Home') {
      onChange(min);
      handled = true;
    } else if (e.key === 'End') {
      onChange(max);
      handled = true;
    }

    if (handled) {
      e.preventDefault();
    }
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      tabIndex={0}
      className="resize-handle"
      onMouseDown={handleMouseDown}
      onKeyDown={handleKeyDown}
    />
  );
}
