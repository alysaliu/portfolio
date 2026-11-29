import posthog, { isPostHogConfigured } from './posthog.js';

export const portfolioLogger = {
  info(message, attributes) {
    if (isPostHogConfigured) posthog.logger.info(message, attributes);
  },
};
