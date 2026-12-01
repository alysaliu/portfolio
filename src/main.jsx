import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import RhythmPage from './pages/rhythm/RhythmPage.jsx';
import InstantLedgerPage from './pages/instant-ledger/InstantLedgerPage.jsx';
import CaseFileSyncingPage from './pages/case-file-syncing/CaseFileSyncingPage.jsx';
import CaseAgentPage from './pages/case-agent/CaseAgentPage.jsx';
import MastercardConnectPage from './pages/mastercard-connect/MastercardConnectPage.jsx';
import './posthog.js';
import { portfolioLogger } from './posthog-logs.js';
import { trackCaseStudy } from './tracking.js';
import { revealOnScroll } from './reveal.js';
import { animateLayoutShifts } from './layoutShift.js';
import './index.css';

// Case study pages, picked by path; no router library.
const PAGES = { rhythm: RhythmPage, 'instant-ledger': InstantLedgerPage, 'case-file-syncing': CaseFileSyncingPage, 'case-agent': CaseAgentPage, 'mastercard-connect': MastercardConnectPage };

// "/rhythm/" becomes "/rhythm" so relative asset paths (assets/...) still resolve.
const { pathname, search, hash } = window.location;
const path = pathname.replace(/\/+$/, '');
const slug = path.split('/').pop();
if (PAGES[slug] && pathname !== path) window.history.replaceState(null, '', path + search + hash);
const Page = PAGES[slug] ?? App;

portfolioLogger.info('portfolio page rendered', { page: PAGES[slug] ? slug : 'home' });

// Runs after the case study has rendered, so its sections are in the DOM.
function CaseStudyTracking({ slug }) {
  useEffect(() => trackCaseStudy(slug), [slug]);
  return null;
}

// Fades page blocks in as they scroll into view (after the page has rendered)
function Reveal() {
  useEffect(() => revealOnScroll(), []);
  // Blocks glide to their new spots when the window crosses a breakpoint
  useEffect(() => animateLayoutShifts(), []);
  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
    <Reveal />
    {PAGES[slug] && <CaseStudyTracking slug={slug} />}
  </StrictMode>
);
