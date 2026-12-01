import CardHeroVideo from './CardHeroVideo.jsx';
import './InstantLedgerCard.css';
import posthog, { isPostHogConfigured } from '../../posthog.js';

/**
 * Instant Ledger case study card (600×440).
 * Rest: grayscale screenshot. Scrolled into view (`inView`): color returns and the
 * case study's hero video plays over the whole card.
 */
export default function InstantLedgerCard({
  href = '#',
  open = false,
  inView = false,
  screenshot = 'assets/work/instant-ledger-1800.jpg',
}) {
  return (
    <a
      href={href}
      className={`ilc${open || inView ? ' is-open' : ''}`}
      aria-label="Instant Ledger case study"
      onClick={() => {
        if (isPostHogConfigured) posthog.capture('case_study_opened', { case_study: 'instant-ledger' });
      }}
    >
      <div className="ilc__body">
        <div className="ilc__shot">
          <img
            src={screenshot}
            alt="Supio case workspace: the AI chat built a damages ledger for Rivera, Daniel, showing billing totals by provider"
          />
        </div>
        <CardHeroVideo src="assets/work/cards/instant-ledger.mp4" inView={inView} />
      </div>
    </a>
  );
}
