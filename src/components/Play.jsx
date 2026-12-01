import { useEffect, useRef, useState } from 'react';
import { play } from '../data.js';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Load and decode the full-size images before the overlay opens, so nothing flashes
// in mid-animation. Gives up after 800ms rather than keep the visitor waiting.
function preload(item) {
  const srcs = item.image ? [item.image] : item.collage ? item.collage.map((c) => c.image).filter(Boolean) : [item.poster];
  const ready = Promise.all(srcs.map((src) => { const im = new Image(); im.src = src; return im.decode().catch(() => {}); }));
  return Promise.race([ready, new Promise((r) => setTimeout(r, 800))]);
}

const CLOSE_MS = 280; // matches .lightbox.is-closing in index.css

// Phone screen recording in a phone frame. Plays only while on screen.
function PhoneVideo({ item, autoPlay = 'visible', frameRef }) {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (reduceMotion()) return;
    if (autoPlay === 'always') { video.currentTime = 0; video.play().catch(() => {}); return; }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()));
    io.observe(video);
    return () => io.disconnect();
  }, [autoPlay]);
  return (
    <div ref={frameRef} className="phone">
      <video
        ref={videoRef}
        src={item.video}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
        controls={autoPlay === 'always' && reduceMotion()}
        aria-label={item.alt}
      />
    </div>
  );
}

// Photo collage: one large tile and four small ones
function Collage({ item, frameRef, large = false }) {
  return (
    <div ref={frameRef} className={`collage${large ? ' collage--large' : ''}`} role="img" aria-label={item.alt}>
      {item.collage.map((c, j) => (
        <div key={j} className="collage__tile">
          {c.image && <img src={c.image} alt="" loading="lazy" decoding="async" style={c.position ? { objectPosition: c.position } : undefined} />}
        </div>
      ))}
    </div>
  );
}

export default function Play() {
  const dialogRef = useRef(null);
  const mediaRef = useRef(null);
  const cardMediaRefs = useRef([]);
  const [active, setActive] = useState(null);

  // Open: the content slides up into place as the overlay fades in (CSS, see
  // .lightbox in index.css). Close: it slides back down and fades, then the dialog closes.
  const open = async (i) => {
    await preload(play[i]);
    setActive(i);
    requestAnimationFrame(() => dialogRef.current.showModal());
  };

  const close = () => {
    const dialog = dialogRef.current;
    if (reduceMotion()) { dialog.close(); return; }
    dialog.classList.add('is-closing');
    setTimeout(() => {
      dialog.close();
      dialog.classList.remove('is-closing');
    }, CLOSE_MS);
  };

  const item = active !== null ? play[active] : null;

  return (
    <section id="play" className="section">
      <h2 className="serif">Play</h2>
      <div className="sidequests">
        {play.map((p, i) =>
          p.image || p.video || p.collage ? (
            <button
              key={i}
              type="button"
              className={`placeholder play-card${p.video ? ' play-card--phone' : ''}${p.collage ? ' play-card--collage' : ''}`}
              onClick={() => open(i)}
              aria-label={`Open ${p.title ?? 'project'}`}
            >
              {p.video ? (
                <PhoneVideo item={p} frameRef={(el) => (cardMediaRefs.current[i] = el)} />
              ) : p.collage ? (
                <Collage item={p} frameRef={(el) => (cardMediaRefs.current[i] = el)} />
              ) : (
                <img ref={(el) => (cardMediaRefs.current[i] = el)} src={p.image} alt={p.alt} loading="lazy" decoding="async" />
              )}
            </button>
          ) : (
            <div key={i} className="placeholder" />
          )
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={item?.title}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lightbox__inner')) close(); }}
        onClose={() => { cardMediaRefs.current[active]?.closest('button')?.focus(); setActive(null); }}
      >
        {item && (
          <div className="lightbox__inner">
            <figure className="lightbox__figure">
              {item.video ? (
                <PhoneVideo item={item} autoPlay="always" frameRef={mediaRef} />
              ) : item.collage ? (
                <Collage item={item} frameRef={mediaRef} large />
              ) : (
                <img ref={mediaRef} className="lightbox__img" src={item.image} alt={item.alt} />
              )}
              <figcaption className="lightbox__caption">
                <span className="lightbox__title serif">{item.title}</span>
                <span className="lightbox__text">{item.caption}</span>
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
    </section>
  );
}
