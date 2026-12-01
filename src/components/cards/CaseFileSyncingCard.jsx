import './CaseFileSyncingCard.css';
import posthog, { isPostHogConfigured } from '../../posthog.js';

/**
 * Case file syncing card (600×440).
 * Rest: grayscale. Scrolled into view (`inView`): color returns, the sync status bar pops
 * out, a cursor clicks Sync, the icon spins and "1h ago" becomes "just now".
 * The Manage connections screenshot is cropped to the top of the dialog (above Cancel / Save).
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
      </div>

      <div className="cfc__status" aria-hidden="true">
        <span className="cfc__dot" />
        <span className="cfc__status-text">
          <span>SmartAdvocate &amp; Box · synced</span>
          <span className="cfc__swap">
            <span className="cfc__old">1h ago</span>
            <span className="cfc__new">just now</span>
          </span>
        </span>
        <span className="cfc__divider" />
        <span className="cfc__btn">
          <svg className="cfc__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3A3833" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 20v-4h-4" /></svg>
          <span>Sync</span>
          <svg className="cfc__cursor" width="34" height="34" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.6L10 19z" fill="#5F74A8" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
        </span>
      </div>
    </a>
  );
}
