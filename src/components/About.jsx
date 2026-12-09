import { useEffect, useRef, useState } from 'react';
import { polaroids, history } from '../data.js';
import { ArrowIcon } from './Nav.jsx';

function History() {
  return history.map(({ title, rows }) => (
    <div key={title} id={title.toLowerCase()} className="history">
      <h3 className="serif history__title">{title}</h3>
      <ul className="history__list">
        {rows.map((r) => (
          <li key={r.org} className="history__row">
            <div>
              <a className="history__org" href={r.href} target="_blank" rel="noreferrer">
                {r.org}<ArrowIcon />
              </a>
              <p className="history__dates">{r.dates}</p>
            </div>
            <div>
              <p className="history__role">
                {r.role.split(' → ').map((step, i) => (
                  <span key={i}>{i > 0 && <span className="history__step"> → </span>}{step}</span>
                ))}
                {r.tag && <span className="history__tag">{r.tag}</span>}
              </p>
              {r.note && <p className="history__note">{r.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  ));
}

// The photo row. On tablets and phones it becomes a swipeable carousel (see
// .polaroids in index.css) showing two and a half photos, paged two at a time,
// with a dot per page below. On desktop it's a plain row and the dots are hidden.
const PER_PAGE = 2;
const CLOSE_MS = 280; // matches .lightbox.is-closing in index.css
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Polaroids() {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);
  const item = active !== null ? polaroids[active] : null;

  // Open: decode the full image first so nothing flashes in mid-animation (gives up
  // after 800ms), then the overlay slides up. Close: slide down, then close the dialog.
  const open = async (i) => {
    const im = new Image();
    im.src = polaroids[i].image;
    await Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 800))]);
    setActive(i);
    requestAnimationFrame(() => dialogRef.current.showModal());
  };
  const close = () => {
    const dialog = dialogRef.current;
    if (reduceMotion()) { dialog.close(); return; }
    dialog.classList.add('is-closing');
    setTimeout(() => { dialog.close(); dialog.classList.remove('is-closing'); }, CLOSE_MS);
  };
  const pages = Math.ceil(polaroids.length / PER_PAGE);

  useEffect(() => {
    const track = trackRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
      let best = 0;
      let bestDist = Infinity;
      for (let p = 0; p < pages; p += 1) {
        const el = track.children[p * PER_PAGE];
        const d = Math.abs(el.offsetLeft - pad - track.scrollLeft);
        if (d < bestDist) { bestDist = d; best = p; }
      }
      setPage(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [pages]);

  const goTo = (p) => {
    const track = trackRef.current;
    const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    track.scrollTo({ left: track.children[p * PER_PAGE].offsetLeft - pad, behavior: 'smooth' });
  };

  return (
    <>
      <div className="polaroids" ref={trackRef} role="region" aria-label="Photos" tabIndex={0}>
        {polaroids.map((p, i) => (
          <figure key={i} className="polaroid">
            <button type="button" className="polaroid__photo" onClick={() => open(i)} aria-label={`Open photo: ${p.caption}`}>
              {p.image && <img src={p.image} alt={p.alt} loading="lazy" decoding="async" style={{ objectPosition: p.position }} />}
            </button>
          </figure>
        ))}
      </div>
      <div className="polaroid-dots">
        {Array.from({ length: pages }, (_, p) => (
          <button
            key={p}
            type="button"
            className={p === page ? 'is-current' : undefined}
            aria-label={`Photos page ${p + 1} of ${pages}`}
            aria-current={p === page ? 'true' : undefined}
            onClick={() => goTo(p)}
          />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={item?.caption}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lightbox__inner')) close(); }}
        onClose={() => { trackRef.current?.children[active]?.querySelector('button')?.focus(); setActive(null); }}
      >
        {item && (
          <div className="lightbox__inner">
            <figure className="lightbox__figure">
              <img className="lightbox__img" src={item.image} alt={item.alt} />
              <figcaption className="lightbox__caption">
                <span className="lightbox__title serif">{item.caption}</span>
              </figcaption>
            </figure>
            <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="serif">About me</h2>

      <Polaroids />

      <div className="about__text">
        <h3 className="serif">My journey to design</h3>
        <p>Before design, I was on the pre-med track. Training as an EMT and volunteering in hospitals taught me what high pressure really feels like, and that calm, care and attention to detail are what get people through it. I bring that into every product I design.</p>
        <p>Once I got to college, I fell in love with being able to bring that same feeling to thousands of people at once through software.</p>

        <hr className="about__divider" />

        <h3 className="serif">What I do outside of work</h3>
        <p>Outside of work, you can find me at the gym, painting, taking photos, or listening to an audiobook while I commute.</p>
      </div>

      <History />
    </section>
  );
}
