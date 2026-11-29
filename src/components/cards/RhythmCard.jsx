import './RhythmCard.css';
import posthog, { isPostHogConfigured } from '../../posthog.js';

const AES = [
  { initials: 'J',  name: 'Jane',   action: 'called Adidas',            color: '#6D28D9', pos: 'rc__toast--1' },
  { initials: 'JR', name: 'Joanne', action: 'followed up with Chewy',   color: '#0F766E', pos: 'rc__toast--2' },
  { initials: 'EK', name: 'Erika',  action: 'logged notes on Canon',    color: '#B45309', pos: 'rc__toast--3' },
];

/**
 * Rhythm case study card (600×440).
 * Rest: grayscale. Hover / keyboard focus: color returns, then AE avatars pop in
 * one by one and their task text rolls out from behind each avatar.
 */
export default function RhythmCard({
  href = '#',
  open = false,
  screenshot = 'assets/work/rhythm.jpg',
}) {
  return (
    <a
      href={href}
      className={`rc${open ? ' is-open' : ''}`}
      aria-label="Rhythm case study"
      onClick={() => {
        if (isPostHogConfigured) posthog.capture('case_study_opened', { case_study: 'rhythm' });
      }}
    >
      <div className="rc__body">
        <div className="rc__shot">
          <img
            src={screenshot}
            alt="Salesloft Rhythm workspace: welcome tasks, pipeline metrics, an activity leaderboard and a prioritized accounts list"
          />
        </div>
      </div>

      {AES.map((ae) => (
        <div key={ae.name} className={`rc__toast ${ae.pos}`} aria-hidden="true">
          <span className="rc__pill">
            <span><strong>{ae.name}</strong> {ae.action}</span>
          </span>
          <span className="rc__avatar" style={{ background: ae.color }}>{ae.initials}</span>
        </div>
      ))}
    </a>
  );
}
