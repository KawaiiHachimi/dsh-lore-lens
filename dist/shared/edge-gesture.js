export function createEdgeGesture() {
    let direction;
    let startedAtTop = false;
    let distance = 0;
    let consumed = false;
    let lastWheel = -Infinity;
    function begin(el) {
        startedAtTop = el.scrollTop <= 1;
        distance = 0;
        direction = undefined;
        consumed = false;
    }
    function move(delta, el, threshold) {
        if (!delta || consumed || el.clientHeight <= 0)
            return;
        const next = delta < 0 ? 'newer' : 'older';
        if (direction !== next)
            distance = 0;
        direction = next;
        const atEdge = next === 'newer'
            ? startedAtTop && el.scrollTop <= 1
            : el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        distance = atEdge ? distance + Math.abs(delta) : 0;
        if (distance < threshold)
            return;
        consumed = true;
        return next;
    }
    return {
        beginTouch(el) {
            begin(el);
            lastWheel = -Infinity;
        },
        touch(delta, el) {
            return move(delta, el, 42);
        },
        wheel(delta, el, time) {
            const next = delta < 0 ? 'newer' : 'older';
            if (time - lastWheel > 180 || (direction && direction !== next))
                begin(el);
            lastWheel = time;
            return move(delta, el, 24);
        },
    };
}
