import './CaseFileSyncingCard.css';
import CardHeroVideo from './CardHeroVideo.jsx';
import posthog, { isPostHogConfigured } from '../../posthog.js';

/**
 * Case file syncing card (600×440).
 * Rest: grayscale screenshot. Scrolled into view (`inView`): color returns and the
 * case study's hero video plays over the whole card.
 */
export default function CaseFileSyncingCard({
  href = '#',
  open = false,
  inView = false,
  screenshot = 'assets/work/case-file-syncing-screen.png',
}) {
  return (
    <a
      href={href}
      className={`cfc${open || inView ? ' is-open' : ''}`}
      aria-label="Case file syncing case study"
      onClick={() => {
        if (isPostHogConfigured) posthog.capture('case_study_opened', { case_study: 'case-file-syncing' });
      }}
    >
      <div className="cfc__body">
        <div className="cfc__shot">
          <img
            loading="lazy"
            decoding="async"
            src={screenshot}
            alt="Manage connections dialog syncing a SmartAdvocate matter and a Box folder to a case"
          />
        </div>
        <CardHeroVideo src="assets/work/cards/case-file-syncing.mp4" inView={inView} />
      </div>
    </a>
  );
}
