import { links } from '../data.js';
import posthog, { isPostHogConfigured } from '../posthog.js';
import { portfolioLogger } from '../posthog-logs.js';

export default function Contact() {
  return (
    <section className="contact">
      <h2 className="serif">Let’s chat!</h2>
      <a
        className="contact__email"
        href={`mailto:${links.email}`}
        onClick={() => {
          if (isPostHogConfigured) posthog.capture('contact_email_started');
          portfolioLogger.info('contact email composition requested', { channel: 'email' });
        }}
      >{links.email}</a>
      <div className="contact__links">
        <a
          className="pill"
          href={links.linkedin}
          target="_blank"
          rel="noopener"
          onClick={() => {
            if (isPostHogConfigured) posthog.capture('linkedin_opened', { source: 'contact' });
          }}
        >LinkedIn</a>
        <a
          className="pill"
          href={links.resume}
          target="_blank"
          rel="noopener"
          onClick={() => {
            if (isPostHogConfigured) posthog.capture('resume_opened', { source: 'contact' });
          }}
        >Resume</a>
      </div>
    </section>
  );
}
