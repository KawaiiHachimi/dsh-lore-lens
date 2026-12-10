import { useEffect, useRef, type RefObject } from 'react';
import { createEdgeGesture } from '../../shared/edge-gesture.js';

export function useEdgeScroll(
  list: RefObject<HTMLElement>,
  listKey: string,
  onEdge: (edge: 'newer' | 'older') => void,
) {
  const action = useRef(onEdge);
  action.current = onEdge;
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const gesture = createEdgeGesture();
    let finger: { id: number; x: number; y: number; lastY: number } | undefined;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el!.clientHeight : 1;
      const edge = gesture.wheel(e.deltaY * unit, el!, e.timeStamp);
      if (edge) action.current(edge);
    }
    function start(e: TouchEvent) {
      const t = e.touches[0];
      finger =
        e.touches.length === 1
          ? { id: t.identifier, x: t.clientX, y: t.clientY, lastY: t.clientY }
          : undefined;
      if (finger) gesture.beginTouch(el!);
    }
    function sample(t: Touch | undefined) {
      if (!finger || !t || t.identifier !== finger.id) return;
      const dy = finger.lastY - t.clientY;
      finger.lastY = t.clientY;
      if (Math.abs(t.clientX - finger.x) > Math.abs(t.clientY - finger.y)) return;
      const edge = gesture.touch(dy, el!);
      if (edge) action.current(edge);
    }
    function move(e: TouchEvent) {
      if (e.touches.length !== 1) {
        finger = undefined;
        return;
      }
      sample(e.touches[0]);
    }
    function end(e: TouchEvent) {
      sample(e.changedTouches[0]);
      finger = undefined;
    }
    function cancel() {
      finger = undefined;
    }
    el.addEventListener('wheel', wheel, { passive: true });
    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: true });
    el.addEventListener('touchend', end, { passive: true });
    el.addEventListener('touchcancel', cancel);
    return () => {
      el.removeEventListener('wheel', wheel);
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', cancel);
    };
  }, [list, listKey]);
}
