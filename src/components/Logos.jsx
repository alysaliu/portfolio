import { useEffect, useRef, useState } from 'react';
import { experience } from '../data.js';

const HINT = 'Tap a logo to see description';
const FADE_MS = 180;

// Tap a logo to see that experience; tap it again to go back to the hint.
export default function Logos() {
  const [active, setActive] = useState(null); // index of the selected logo
  const [shown, setShown] = useState(null); // what the description currently displays
  const [fading, setFading] = useState(false);
  const timer = useRef();

  useEffect(() => {
    // Fade out, swap the text, fade back in. Rapid taps: only the latest text wins.
    clearTimeout(timer.current);
    if (active === shown) { setFading(false); return; } // nothing to swap (e.g. first render)
    setFading(true);
    timer.current = setTimeout(() => {
      setShown(active);
      setFading(false);
    }, FADE_MS);
    return () => clearTimeout(timer.current);
  }, [active]);

  const exp = shown === null ? null : experience[shown];

  return (
    <>
      <div className="logos" role="list">
        {experience.map((item, i) => (
          <button
            key={item.company}
            className={`logo${i === active ? ' is-active' : ''}`}
            role="listitem"
            onClick={() => setActive(i === active ? null : i)}
          >
            <img src={item.logo} alt={item.company} />
          </button>
        ))}
      </div>
      <p className={`logos__desc${exp ? '' : ' muted'}${fading ? ' is-fading' : ''}`}>
        {exp ? (
          <>
            <span className="exp__head">
              <span className="exp__company">{exp.company}</span>
              <span className="exp__role">{exp.role}</span>
            </span>
            <span className="exp__desc">{exp.desc}</span>
          </>
        ) : (
          HINT
        )}
      </p>
    </>
  );
}
