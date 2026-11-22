import { play } from '../data.js';

export default function Play() {
  return (
    <section id="play" className="section">
      <h2 className="serif">Play</h2>
      <div className="sidequests">
        {play.map((item, i) => (
          <a key={i} href={item.href} className={`placeholder${item.image ? ' play-card' : ''}`}>
            {item.image && <img src={item.image} alt={item.alt} />}
          </a>
        ))}
      </div>
    </section>
  );
}
