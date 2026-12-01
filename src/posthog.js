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

  const params = new URLSearchParams(window.location.search);

  // Label your own browser: visit any page with ?me=1 once (remembered on that browser).
  // Your visits are still recorded, but as the person "Alysa (owner)" with is_owner = true,
  // so they're easy to spot in sessions and to filter out of charts.
  if (params.get('me') === '1') {
    posthog.identify('site-owner', { name: 'Alysa (owner)', is_owner: true });
  }

  // Or exclude your own browser entirely: ?internal=1 stops sending anything from it,
  // ?internal=0 starts counting again.
  if (params.get('internal') === '1') posthog.opt_out_capturing();
  if (params.get('internal') === '0') posthog.opt_in_capturing();
}

export default posthog;
