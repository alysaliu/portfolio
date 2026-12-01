import { useRef, useState } from 'react';
import { testimonials } from '../data.js';

const CLOSE_MS = 280; // matches .lightbox.is-closing in index.css

function Person({ t }) {
  return (
    <figcaption className="kw__by">
      <img className="kw__photo" src={t.photo} alt="" width="48" height="48" loading="lazy" />
      <span className="kw__who">
        <span className="kw__name">{t.name}</span>
        <span className="kw__role">{t.role}</span>
      </span>
    </figcaption>
  );
}

// One featured note on top, then a row of three. Each shows a pull quote; "Read full
// note" opens the whole note in an overlay (slides up, like the Play overlay).
export default function Testimonials() {
  const [featured, ...rest] = testimonials;
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const [active, setActive] = useState(null);

  const open = (t, e) => {
    openerRef.current = e.currentTarget;
    setActive(t);
    requestAnimationFrame(() => dialogRef.current.showModal());
  };
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { dialog.close(); return; }
    dialog.classList.add('is-closing');
    setTimeout(() => { dialog.close(); dialog.classList.remove('is-closing'); }, CLOSE_MS);
  };

  const More = ({ t }) => (
    <button type="button" className="kw__more" onClick={(e) => open(t, e)}>
      {t.more ?? 'Read full note'}
    </button>
  );

  return (
    <section id="testimonials" className="section">
      <h2 className="serif">Kind words from teammates</h2>
      <div className="kw">
        <figure className="kw__card kw__card--featured">
          <div className="kw__main">
            <span className="kw__tag">{featured.tag}</span>
            <blockquote className="kw__pull serif">“{featured.pull}”</blockquote>
          </div>
          <div className="kw__side">
            <Person t={featured} />
            <More t={featured} />
          </div>
        </figure>
        <div className="kw__row">
          {rest.map((t) => (
            <figure key={t.name} className="kw__card">
              <span className="kw__tag">{t.tag}</span>
              <blockquote className="kw__pull serif">“{t.pull}”</blockquote>
              <More t={t} />
              <Person t={t} />
            </figure>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox kw-note"
        aria-label={active ? `Note from ${active.name}` : undefined}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lightbox__inner')) close(); }}
        onClose={() => { setActive(null); openerRef.current?.focus(); }}
      >
        {active && (
          <div className="lightbox__inner">
            <figure className="lightbox__figure kw__card kw-note__card">
              <span className="kw__tag">{active.tag}</span>
              <blockquote className="kw-note__quote">
                {[].concat(active.quote).map((para, j, all) => (
                  <p key={j}>{j === 0 && '“'}{para}{j === all.length - 1 && '”'}</p>
                ))}
              </blockquote>
              <Person t={active} />
            </figure>
            <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
