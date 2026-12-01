import { useEffect, useRef, useState } from 'react';
import { works } from '../data.js';
import { track } from '../tracking.js';
import InstantLedgerCard from './cards/InstantLedgerCard.jsx';
import RhythmCard from './cards/RhythmCard.jsx';
import CaseFileSyncingCard from './cards/CaseFileSyncingCard.jsx';
import CompactCard from './cards/CompactCard.jsx';

const ANIMATED = {
  ledger: InstantLedgerCard,
  rhythm: RhythmCard,
  'case-file-syncing': CaseFileSyncingCard,
};

// Each card is drawn at its desktop size (704 wide, the hero videos' shape at 440
// tall) and scaled down as a whole on narrow screens. `left` / `right` are how far
// anything reaches past the card's edges (in card pixels); nothing does now.
const CARD_W = 704;
const CARD = {
  ledger: { height: 440, left: 0, right: 0 },
  rhythm: { height: 396, left: 0, right: 0 },
  'case-file-syncing': { height: 440, left: 0, right: 0 },
  compact: { height: 270, left: 0, right: 0 },
};
const SCREEN_MARGIN = 8; // keep pop-outs this far from the screen edge

function useFit(ref, { left, right }) {
  const [fit, setFit] = useState({ scale: 1, x: 0 });
  useEffect(() => {
    const el = ref.current;
    const update = () => {
      const column = el.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      // Phones hide the pop-outs (see index.css), so no room is needed for them there
      const phone = window.matchMedia('(max-width: 600px)').matches;
      const l = phone ? 0 : left;
      const r = phone ? 0 : right;
      const scale = Math.min(1, column.width / CARD_W, (vw - 2 * SCREEN_MARGIN) / (CARD_W + l + r));
      if (scale >= 1) { setFit({ scale: 1, x: 0 }); return; }
      // Center card + pop-outs on the screen, without letting the card leave its column
      const total = (CARD_W + l + r) * scale;
      const ideal = (vw - total) / 2 + l * scale - column.left;
      const x = Math.max(0, Math.min(column.width - CARD_W * scale, ideal));
      setFit({ scale, x });
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    update();
    return () => { ro.disconnect(); window.removeEventListener('resize', update); };
  }, [ref, left, right]);
  return fit;
}

// True once at least half of the element is on screen; false again once it has fully
// left, so the card's animation replays the next time it scrolls in.
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.5) setInView(true);
      else if (!e.isIntersecting) setInView(false);
    }, { threshold: [0, 0.5] });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

function WorkItem({ card, id, title, meta, desc, quote, ...props }) {
  const Card = ANIMATED[card];
  const [ref, inView] = useInView();
  const size = CARD[card] ?? CARD.compact;
  const { scale, x } = useFit(ref, size);
  return (
    <article className="work-item">
      <div ref={ref} className="work-item__frame" style={{ height: size.height * scale }}>
        <div className="work-item__scale" style={scale < 1 ? { transform: `translateX(${x}px) scale(${scale})` } : undefined}>
          {Card ? <Card href={props.href} inView={inView} /> : <CompactCard title={title} inView={inView} {...props} />}
        </div>
      </div>
      <div className="work-item__head">
        <span className="work-item__meta">{meta}</span>
        <h3 className="work-item__title serif">{title}</h3>
      </div>
      <p className="work-item__desc">{desc}</p>
      {quote && (
        <figure className="work-item__quote">
          <blockquote>“{quote.text}”</blockquote>
          <figcaption>
            <img className="work-item__avatar" src={quote.photo} alt="" width="32" height="32" loading="lazy" />
            <span><span className="work-item__quote-name">{quote.name}</span> · {quote.role}</span>
          </figcaption>
        </figure>
      )}
      <a
        className="work-item__cta"
        href={props.href}
        aria-label={`Read the ${title} case study`}
        onClick={() => track('case_study_opened', { case_study: props.href, source: 'read_button' })}
      >
        Read case study
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
      </a>
    </article>
  );
}

export default function Works() {
  return (
    <section id="work" className="section">
      <h2 className="serif">Selected works</h2>
      <div className="works">
        {works.map((w) => <WorkItem key={w.id ?? w.card} {...w} />)}
      </div>
    </section>
  );
}
