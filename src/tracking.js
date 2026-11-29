import posthog, { isPostHogConfigured } from './posthog.js';

export function track(event, properties) {
  if (isPostHogConfigured) posthog.capture(event, properties);
}

// Case study reading progress plus "Up next" clicks. Call once the page has rendered;
// returns a cleanup function.
//   case_study_section_viewed  once per section per visit, when its top passes mid-screen
//   case_study_finished        once, when the "Up next" footer comes into view
//   case_study_next_clicked    an "Up next" card was clicked
export function trackCaseStudy(caseStudy) {
  if (!isPostHogConfigured) return () => {};

  const sections = [...document.querySelectorAll('main section[id]')];
  const footer = document.querySelector('.rcs-footer');
  const seen = new Set();
  let maxIndex = -1;

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting || seen.has(target.id)) return;
      seen.add(target.id);
      const index = sections.indexOf(target);
      maxIndex = Math.max(maxIndex, index);
      track('case_study_section_viewed', {
        case_study: caseStudy,
        section: target.id,
        section_number: index + 1,
        section_count: sections.length,
        percent_through: Math.round(((index + 1) / sections.length) * 100),
      });
      sectionObserver.unobserve(target);
    });
  }, { rootMargin: '0px 0px -50% 0px' });
  sections.forEach((s) => sectionObserver.observe(s));

  const footerObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    track('case_study_finished', { case_study: caseStudy, sections_viewed: seen.size, section_count: sections.length });
    footerObserver.disconnect();
  });
  if (footer) footerObserver.observe(footer);

  const onClick = (e) => {
    const card = e.target.closest('.rcs-next__card');
    if (!card) return;
    track('case_study_next_clicked', {
      case_study: caseStudy,
      next_case_study: card.getAttribute('href'),
      position: [...card.parentElement.children].indexOf(card) + 1,
    });
  };
  document.addEventListener('click', onClick);

  return () => {
    sectionObserver.disconnect();
    footerObserver.disconnect();
    document.removeEventListener('click', onClick);
  };
}
