// Fade page blocks in (with a small rise) the first time they scroll into view.
// Blocks already on screen when the page opens come in one after another.
// Skipped entirely for people who turn off animations in their system settings.

const SELECTORS = [
  // Home
  '.hero__text > *', '.hero__intro',
  '.section > h2', '.work-item', '.kw__card', '.sidequests > *',
  '.polaroid', '.about__text > *', '.history', '.contact > *',
  // Case studies
  '.rcs-side', '.rcs-main > header > *', '.rcs-section > *', '.rcs-impact > *', '.rcs-footer > *',
].join(',');

const STAGGER_MS = 70;
const MAX_STAGGER = 6;

export function revealOnScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const els = [...document.querySelectorAll(SELECTORS)];
  let batch = 0;
  let batchTimer;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      // Stagger items that arrive together (page open, or a fast scroll)
      target.style.transitionDelay = `${Math.min(batch, MAX_STAGGER) * STAGGER_MS}ms`;
      batch += 1;
      target.classList.add('is-revealed');
      io.unobserve(target);
      // Once it has faded in, hand the element back to its own styles and transitions
      const done = (e) => {
        if (e.target !== target || e.propertyName !== 'opacity') return;
        target.removeEventListener('transitionend', done);
        target.style.transitionDelay = '';
        target.classList.remove('reveal', 'is-revealed');
      };
      target.addEventListener('transitionend', done);
    });
    clearTimeout(batchTimer);
    batchTimer = setTimeout(() => { batch = 0; }, 120);
  }, { rootMargin: '0px 0px -40px 0px' });

  els.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  return () => {
    io.disconnect();
    clearTimeout(batchTimer);
    els.forEach((el) => el.classList.remove('reveal', 'is-revealed'));
  };
}
