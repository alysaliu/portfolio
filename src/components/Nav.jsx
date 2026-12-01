import { useEffect, useRef, useState } from 'react';
import { links } from '../data.js';
import posthog, { isPostHogConfigured } from '../posthog.js';

// Play is still in progress, so its link shows on the local dev server only (see App.jsx).
const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'play', label: 'Play', wip: true },
  { id: 'about', label: 'About' },
].filter((s) => !s.wip || import.meta.env.DEV);

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Scroll spy: highlight the nav link for the section currently in view
function useCurrentSection() {
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = 140; // just below the sticky nav
      let idx = -1;
      SECTIONS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      // At the very bottom, the last section counts as current (only on the page that has these sections)
      if (document.getElementById(SECTIONS[0].id) && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        idx = SECTIONS.length - 1;
      }
      setCurrent(idx);
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return current;
}

// Case study pages: the section you're in, with a dropdown to jump to another.
function SectionPicker({ sections, current }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); ref.current.querySelector('button').focus(); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="nav__sections" ref={ref}>
      <button type="button" className="nav__section-btn" aria-expanded={open} aria-controls="nav-section-list" onClick={() => setOpen((o) => !o)}>
        <span className="nav__section-label">{sections[current]?.label}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <ul id="nav-section-list" className={`nav__section-list${open ? ' is-open' : ''}`} hidden={!open}>
        {sections.map(({ id, label }, i) => (
          <li key={id}>
            <a href={`#${id}`} className={i === current ? 'is-current' : undefined} aria-current={i === current ? 'location' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Nav({ home = '', sections, current: sectionIndex }) {
  const current = useCurrentSection();

  return (
    <header className="nav">
      <a href={home || '#'} className="nav__logo" aria-label="Home">
        <img src="assets/signature.png" alt="Alysa Liu signature" />
      </a>
      {sections && <SectionPicker sections={sections} current={sectionIndex ?? 0} />}
      <div className="nav__right">
        <nav className="pill">
          {SECTIONS.map(({ id, label }, i) => (
            <a key={id} href={`${home}#${id}`} className={i === current ? 'is-current' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="btn-primary nav__cta"
          href={links.resume}
          target="_blank"
          rel="noopener"
          onClick={() => {
            if (isPostHogConfigured) posthog.capture('resume_opened', { source: 'navigation' });
          }}
        >
          Resume
          <ArrowIcon />
        </a>
      </div>
    </header>
  );
}
