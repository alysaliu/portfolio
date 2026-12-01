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

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="serif">About me</h2>

      <div className="polaroids">
        {polaroids.map((p, i) => (
          <figure key={i} className="polaroid">
            <div className="polaroid__photo">
              {p.image && <img src={p.image} alt={p.alt} loading="lazy" decoding="async" style={{ objectPosition: p.position }} />}
            </div>
          </figure>
        ))}
      </div>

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
