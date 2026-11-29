import { testimonials } from '../data.js';

// Quotes from teammates and leadership, in the same 600px column as the project cards.
export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <h2 className="serif">Kind words</h2>
      <div className="testimonials">
        {testimonials.map((t, i) =>
          t.quote ? (
            <figure key={i} className="testimonial">
              <blockquote className="testimonial__quote serif">
                {[].concat(t.quote).map((para, j, all) => (
                  <p key={j}>{j === 0 && '“'}{para}{j === all.length - 1 && '”'}</p>
                ))}
              </blockquote>
              <figcaption className="testimonial__by">
                <span className="testimonial__name">{t.name}</span>
                <span className="testimonial__role">{t.role}</span>
              </figcaption>
            </figure>
          ) : (
            <div key={i} className="testimonial testimonial--empty">Testimonial coming soon</div>
          )
        )}
      </div>
    </section>
  );
}
