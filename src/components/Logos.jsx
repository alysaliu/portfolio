import { experience } from '../data.js';

// Logo blocks. Each one jumps to the matching list in About (Experience, or Education
// for school). A label above the logo says so on hover / keyboard focus.
export default function Logos() {
  return (
    <ul className="logos">
      {experience.map((item) => {
        const target = item.section ?? 'experience';
        const label = `See in ${target === 'education' ? 'Education' : 'Experience'} ↓`;
        return (
          <li key={item.company}>
            <a className="logo" href={`#${target}`} aria-label={`${item.company}: ${label.replace(' ↓', ' below')}`}>
              <img src={item.logo} alt="" />
              <span className="logo__tip" aria-hidden="true">{label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
