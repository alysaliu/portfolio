import { polaroids } from '../data.js';

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="serif">About me</h2>

      <div className="polaroids">
        {polaroids.map((p, i) => (
          <figure key={i} className="polaroid">
            <div className="polaroid__photo">
              {p.image && <img src={p.image} alt={p.alt} style={{ objectPosition: p.position }} />}
            </div>
          </figure>
        ))}
      </div>

      <h3 className="serif">My journey to design</h3>
      <p>Before design, I was on the pre-med track. Training as an EMT and volunteering in hospitals taught me what high pressure really feels like, and that calm, care and attention to detail are what get people through it. I bring that into every product I design.</p>
      <p>Once I got to college, I fell in love with being able to bring that same care to thousands of people at once through software.</p>

      <hr className="about__divider" />

      <h3 className="serif">What I do outside of work</h3>
      <p>Outside of work, you can find me at the gym, painting, taking photos, or listening to an audiobook while I commute.</p>
    </section>
  );
}
