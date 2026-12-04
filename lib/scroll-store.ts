/**
 * One passive scroll listener shared by header consumers, throttled to one
 * callback pass per animation frame. Attaches on the first subscriber and
 * detaches on the last. Subscribers must stay cheap and never read layout.
 */
type ScrollListener = (y: number) => void;

const listeners = new Set<ScrollListener>();
let attached = false;
let frame = 0;

function flush() {
  frame = 0;
  const y = Math.max(0, window.scrollY);
  listeners.forEach((listener) => listener(y));
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(flush);
}

export function subscribeScroll(listener: ScrollListener): () => void {
  listeners.add(listener);
  if (!attached) {
    window.addEventListener("scroll", onScroll, { passive: true });
    attached = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && attached) {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
      attached = false;
    }
  };
}
