import { useEffect, useRef } from 'react';
import { clampWidth } from '../../shared/pane-widths.js';

export interface DividerProps {
  label: string;
  size: number;
  min: number;
  max: number;
  reverse?: boolean;
  resize: (width: number | undefined, commit: boolean) => void;
  dragging: (active: boolean) => void;
}
export function PaneDivider({ label, size, min, max, reverse = false, resize, dragging }: DividerProps) {
  const drag = useRef<{ id: number; x: number; start: number; last: number }>();
  useEffect(
    () => () => {
      if (drag.current) dragging(false);
    },
    [dragging],
  );
  function finish() {
    const gesture = drag.current;
    if (!gesture) return;
    drag.current = undefined;
    resize(gesture.last, true);
    dragging(false);
  }
  return (
    <div
      className="kp-divider"
      role="separator"
      aria-label={label}
      title={label}
      tabIndex={0}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={size}
      aria-valuetext={size + ' px'}
      onDoubleClick={() => resize(undefined, true)}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id: e.pointerId, x: e.clientX, start: size, last: size };
        dragging(true);
      }}
      onPointerMove={(e) => {
        const gesture = drag.current;
        if (!gesture || gesture.id !== e.pointerId) return;
        gesture.last = clampWidth(gesture.start + (reverse ? -1 : 1) * (e.clientX - gesture.x), min, max);
        resize(gesture.last, false);
      }}
      onPointerUp={(e) => {
        if (drag.current?.id === e.pointerId) finish();
      }}
      onLostPointerCapture={finish}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 32 : 12,
          sign = reverse ? -1 : 1;
        let next: number;
        if (e.key === 'Home') next = min;
        else if (e.key === 'End') next = max;
        else if (e.key === 'ArrowLeft') next = size - step * sign;
        else if (e.key === 'ArrowRight') next = size + step * sign;
        else return;
        e.preventDefault();
        resize(clampWidth(next, min, max), true);
      }}
    />
  );
}
