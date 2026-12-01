import './RhythmCard.css';
import CardHeroVideo from './CardHeroVideo.jsx';
import posthog, { isPostHogConfigured } from '../../posthog.js';

/**
 * Rhythm case study card (600×440).
 * Rest: grayscale screenshot. Scrolled into view (`inView`): color returns and the
 * case study's hero video plays over the whole card.
 */
export default function RhythmCard({
  href = '#',
  open = false,
  inView = false,
  screenshot = 'assets/work/rhythm-1800.jpg',
}) {
  return (
    <a
      href={href}
      className={`rc${open || inView ? ' is-open' : ''}`}
      aria-label="Rhythm case study"
      onClick={() => {
        if (isPostHogConfigured) posthog.capture('case_study_opened', { case_study: 'rhythm' });
      }}
    >
      <div className="rc__body">
        <div className="rc__shot">
          <img
            loading="lazy"
            decoding="async"
            src={screenshot}
            alt="Salesloft Rhythm workspace: welcome tasks, pipeline metrics, an activity leaderboard and a prioritized accounts list"
          />
        </div>
        {/* Bands match the video: dark nav bar on top, light page below */}
        <CardHeroVideo src="assets/work/cards/rhythm.mp4" inView={inView} ground="linear-gradient(#0c0d12 50%, #f4f6f8 50%)" />
      </div>
    </a>
  );
}
