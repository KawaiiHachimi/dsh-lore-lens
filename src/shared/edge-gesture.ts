// Wheel deltas from a trackpad include a long inertial tail. Only a fresh upward
// gesture that starts at the top may refresh; reaching the end and continuing
// downward may append one page in the same gesture.
type Direction = 'newer' | 'older';
type Bounds = { scrollTop: number; clientHeight: number; scrollHeight: number };

export function createEdgeGesture() {
  let direction: Direction | undefined;
  let startedAtTop = false;
  let distance = 0;
  let consumed = false;
  let lastWheel = -Infinity;

  function begin(el: Bounds) {
    startedAtTop = el.scrollTop <= 1;
    distance = 0;
    direction = undefined;
    consumed = false;
  }

  function move(delta: number, el: Bounds, threshold: number): Direction | undefined {
    if (!delta || consumed || el.clientHeight <= 0) return;
    const next = delta < 0 ? 'newer' : 'older';
    if (direction !== next) distance = 0;
    direction = next;
    const atEdge =
      next === 'newer'
        ? startedAtTop && el.scrollTop <= 1
        : el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    distance = atEdge ? distance + Math.abs(delta) : 0;
    if (distance < threshold) return;
    consumed = true;
    return next;
  }

  return {
    beginTouch(el: Bounds) {
      begin(el);
      lastWheel = -Infinity;
    },
    touch(delta: number, el: Bounds) {
      return move(delta, el, 42);
    },
    wheel(delta: number, el: Bounds, time: number) {
      const next = delta < 0 ? 'newer' : 'older';
      if (time - lastWheel > 180 || (direction && direction !== next)) begin(el);
      lastWheel = time;
      return move(delta, el, 24);
    },
  };
}
