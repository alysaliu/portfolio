import './CompactCard.css';
import posthog, { isPostHogConfigured } from '../../posthog.js';

/**
 * Shorter case study card (600×270) with a screenshot on the right. The title and
 * details sit outside the card (see Works.jsx). Rest: grayscale. Hover / keyboard focus: color returns
 * and the screenshot lifts. `variant` picks the look: "dark" or "light".
 * `flush` pins the screenshot to the card's top edge; `peek` lets only its top-left
 * corner show, running off the card's right and bottom edges.
 */
export default function CompactCard({
  href = '#',
  title,
  image,
  alt,
  variant = 'dark',
  flush = false,
  peek = false,
  className = '',
}) {
  return (
    <a
      href={href}
      className={`cc cc--${variant} ${className}`}
      aria-label={`${title} case study`}
      onClick={() => {
        if (isPostHogConfigured) posthog.capture('case_study_opened', { case_study: href });
      }}
    >
      <div className="cc__body">
        {image && (
          <div className={`cc__shot${flush ? ' cc__shot--flush' : ''}${peek ? ' cc__shot--peek' : ''}`}>
            <img src={image} alt={alt} />
          </div>
        )}
      </div>
    </a>
  );
}
