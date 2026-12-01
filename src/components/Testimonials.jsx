import { testimonials } from '../data.js';

const Chevron = () => (
  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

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

// "Read full note" is a placeholder for now: it doesn't expand anything yet.
const More = ({ t }) => (
  <button type="button" className="kw__more">
    <span>{t.more ?? 'Read full note'}</span>
    <Chevron />
  </button>
);

// One featured note on top, then a row of three. Each shows a pull quote; the full
// notes live in data.js for when "Read full note" is wired up.
export default function Testimonials() {
  const [featured, ...rest] = testimonials;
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
    </section>
  );
}
