import posthog from 'posthog-js';

const posthogKey = import.meta.env.VITE_POSTHOG_KEY;
const posthogHost = import.meta.env.VITE_POSTHOG_HOST;

// Only real visitors count: production builds served from the live domain. Local dev,
// `vite preview` and Vercel preview URLs never send anything.
const LIVE_HOSTS = ['alysaliu.design', 'www.alysaliu.design'];
const isLiveSite = import.meta.env.PROD && LIVE_HOSTS.includes(window.location.hostname);

export const isPostHogConfigured = Boolean(posthogKey && posthogHost && isLiveSite);

if (isPostHogConfigured) {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    defaults: '2026-08-30',
    logs: {
      serviceName: 'portfolio-web',
      environment: import.meta.env.MODE,
    },
    capture_exceptions: {
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
      capture_console_errors: false,
    },
  });

  // Exclude your own browser on the live site: visit any page with ?internal=1 once
  // (remembered on that browser), or ?internal=0 to start counting again.
  const internal = new URLSearchParams(window.location.search).get('internal');
  if (internal === '1') posthog.opt_out_capturing();
  if (internal === '0') posthog.opt_in_capturing();
}

export default posthog;
