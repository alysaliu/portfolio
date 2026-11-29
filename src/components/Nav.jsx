import { useEffect, useState } from 'react';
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

export default function Nav({ home = '' }) {
  const current = useCurrentSection();

  return (
    <header className="nav">
      <a href={home || '#'} className="nav__logo" aria-label="Home">
        <img src="assets/signature.png" alt="Alysa Liu signature" />
      </a>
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
