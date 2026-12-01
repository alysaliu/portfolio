// When the window crosses a layout breakpoint, page blocks glide from where they were
// to where the new layout puts them, instead of jumping. Only position animates (via
// the `translate` property, so tilted polaroids keep their rotation); sizes and text
// wrapping change right away. Skipped for people who turn off animations.

const BREAKPOINTS = ['(max-width: 600px)', '(max-width: 760px)', '(max-width: 900px)'];

// Blocks that move as a unit. None of these sit inside another one, so nothing moves twice.
const SELECTORS = [
  '.nav__logo', '.nav .pill', '.nav__cta', '.nav__sections',
  '.hero h1', '.hero p', '.hero__intro', '.hero .logos',
  '.section > h2', '.work-item', '.kw__card', '.sidequests > *',
  '.polaroid', '.about__text', '.history', '.contact',
  '.rcs-side', '.rcs-header',
].join(',');

const DURATION = 450;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

const snapshot = () => {
  const m = new Map();
  document.querySelectorAll(SELECTORS).forEach((el) => m.set(el, el.getBoundingClientRect()));
  return m;
};

export function animateLayoutShifts() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  // Keep a snapshot of the last frame's positions, so when a breakpoint flips we still
  // know where everything was. Updated while resizing or scrolling, then left alone.
  let prev = snapshot();
  let raf = 0;
  let idle;
  const tick = () => { prev = snapshot(); raf = requestAnimationFrame(tick); };
  const keepFresh = () => {
    if (!raf) raf = requestAnimationFrame(tick);
    clearTimeout(idle);
    idle = setTimeout(() => { cancelAnimationFrame(raf); raf = 0; prev = snapshot(); }, 250);
  };

  const onBreakpoint = () => {
    const before = prev;
    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      const offscreen = (r) => r.bottom < 0 || r.top > vh;
      document.querySelectorAll(SELECTORS).forEach((el) => {
        const a = before.get(el);
        if (!a) return;
        const b = el.getBoundingClientRect();
        const dx = a.left - b.left;
        const dy = a.top - b.top;
        if ((Math.abs(dx) < 1 && Math.abs(dy) < 1) || (offscreen(a) && offscreen(b))) return;
        el.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0 0' }], { duration: DURATION, easing: EASE });
      });
      prev = snapshot();
    });
  };

  const mqs = BREAKPOINTS.map((q) => window.matchMedia(q));
  mqs.forEach((mq) => mq.addEventListener('change', onBreakpoint));
  window.addEventListener('resize', keepFresh);
  window.addEventListener('scroll', keepFresh, { passive: true });
  return () => {
    mqs.forEach((mq) => mq.removeEventListener('change', onBreakpoint));
    window.removeEventListener('resize', keepFresh);
    window.removeEventListener('scroll', keepFresh);
    cancelAnimationFrame(raf);
    clearTimeout(idle);
  };
}
