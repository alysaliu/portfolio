import { useEffect, useState } from 'react';
import './InstantLedgerCard.css';

const PROMPT = 'Build my damages ledger.';
const TYPE_DELAY_MS = 300; // let the prompt card slide in first
const TYPE_STEP_MS = 85; // per character

// Types PROMPT out one character at a time while `active`; resets when it ends.
function useTypedPrompt(active, open) {
  const [count, setCount] = useState(open ? PROMPT.length : 0);

  useEffect(() => {
    if (open) { setCount(PROMPT.length); return undefined; }
    if (!active) { setCount(0); return undefined; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(PROMPT.length);
      return undefined;
    }
    let i = 0;
    let interval;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= PROMPT.length) clearInterval(interval);
      }, TYPE_STEP_MS);
    }, TYPE_DELAY_MS);
    return () => { clearTimeout(start); clearInterval(interval); };
  }, [active, open]);

  return count;
}

/**
 * Instant Ledger case study card (600×480).
 * Rest: grayscale. Hover / keyboard focus: color returns and two callouts
 * animate out past the card edges; the prompt types itself out. `open` forces the hover state.
 */
export default function InstantLedgerCard({
  href = '#',
  open = false,
  screenshot = 'assets/work/instant-ledger.jpg',
}) {
  const [active, setActive] = useState(false);
  const typed = useTypedPrompt(active, open);
  const done = typed >= PROMPT.length;
  const on = () => setActive(true);
  const off = () => setActive(false);

  return (
    <a
      href={href}
      className={`ilc${open ? ' is-open' : ''}`}
      aria-label="Instant Ledger case study"
      onMouseEnter={on}
      onMouseLeave={off}
      onFocus={on}
      onBlur={off}
    >
      <div className="ilc__body">
        <div className="ilc__shot">
          <img
            src={screenshot}
            alt="Supio case workspace: the AI chat built a damages ledger for Rivera, Daniel, showing billing totals by provider"
          />
        </div>
        <div className="ilc__caption">
          <div className="ilc__title-row">
            <h3 className="ilc__title">Instant Ledger</h3>
            <span className="ilc__year">2025–2026</span>
          </div>
          <p className="ilc__meta">Supio | Product Design, UX Research, Design Engineering</p>
        </div>
      </div>

      {/* Decorative callouts — pictures of UI, hidden from assistive tech */}
      <div className="ilc__pop ilc__pop--prompt" aria-hidden="true">
        <div className="ilc__prompt-text">
          <span>{PROMPT.slice(0, typed)}</span>
          <span className={`ilc__caret${done ? ' is-blinking' : ''}`} />
        </div>
        <div className="ilc__prompt-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6575" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          {/* Lucide "sparkles", the icon used in the Supio chat input */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5B6575" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4" />
            <path d="M22 5h-4" />
            <circle cx="4" cy="20" r="2" />
          </svg>
          <span className="ilc__spacer" />
          <span className="ilc__send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </span>
        </div>
      </div>

      <div className="ilc__pop ilc__pop--check" aria-hidden="true">
        <div className="ilc__check-row">
          <span className="ilc__check-q">Is this charge related?</span>
          <span className="ilc__btn ilc__btn--yes">Yes</span>
          <span className="ilc__btn ilc__btn--no">No</span>
        </div>
        <div className="ilc__rule" />
        <div className="ilc__check-meta">
          <span className="ilc__strong">$19.00</span>
          <span className="ilc__dot">·</span>
          <span>Physical Therapy</span>
          <span className="ilc__dot">·</span>
          <span>9/13/23</span>
        </div>
      </div>
    </a>
  );
}
