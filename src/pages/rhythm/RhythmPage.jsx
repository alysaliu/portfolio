import { useEffect, useRef, useState } from 'react';
import Nav from '../../components/Nav.jsx';
import NextThumb from '../NextThumb.jsx';
import './RhythmPage.css';

// Rhythm case study at /rhythm. Copy, structure and styles follow
// rhythm-case-study-handoff/assets/rhythm-case-study.reference.html.

const MEDIA = 'assets/work/rhythm/';

const SECTIONS = [
  { id: 'tldr', label: 'TL;DR' },
  { id: 'problem', label: 'Problem' },
  { id: 'hunch', label: 'Hunch' },
  { id: 'research', label: 'Research' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'morning', label: 'Final product' },
  { id: 'impact', label: 'Impact' },
  { id: 'reflections', label: 'Reflections' },
];

const WIREFRAME = {
  src: `${MEDIA}rhythm-early-wireframe.png`,
  alt: 'Early wireframe of an account-first Rhythm: summary metrics on top, then cards for top closing accounts and top prospecting accounts, each with recent buyer signals',
};

// Final product recording (open item). Set `src` and `poster` once it exists.
const MORNING_VIDEO = {
  src: `${MEDIA}rhythm-workflow.mp4`,
  poster: `${MEDIA}rhythm-workflow-poster.jpg`,
  width: 1920,
  height: 1176,
  label: 'Captioned walkthrough of an AE’s morning in the new Rhythm: they open Rhythm to the header widgets they chose, scan their accounts sorted by engagement, open an account to see its latest signals and upcoming tasks, then work through follow-up emails as Rhythm queues up the next task',
};

// Indexes of the 10 highlighted dots (of 100) in the Problem section, as in the reference.
const LIT_DOTS = new Set([6, 9, 12, 19, 41, 46, 50, 68, 74, 83]);

const FINDINGS = [
  ['AEs think in accounts, not tasks.', 'They already track work in personal trackers organized by account.'],
  ['Rhythm overwhelmed them.', '~200 pending tasks, ~20 doable a day, so most learned to ignore it.'],
  ['Signals matter, but they’re scattered.', 'They wanted help connecting buyer signals across sources.'],
  ['Every AE works differently.', 'Sorting and prioritization needed to be customizable.'],
  ['The header wasn’t earning its space.', 'They wanted lightweight, relevant analytics instead.'],
  ['The job is emotionally volatile.', 'Very high highs and very low lows. Their days are chaotic and mostly ad hoc.'],
];

const ICONS = {
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  click: (
    <>
      <path d="M14 4.1 12 6" />
      <path d="m5.1 8-2.9-.8" />
      <path d="m6 12-1.9 2" />
      <path d="M7.2 2.2 8 5.1" />
      <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
    </>
  ),
  play: <polygon points="6 3 20 12 6 21 6 3" />,
  sparkle: (
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  ),
};

const NOT_BUILT = [
  ['target', 'Prospecting views: top accounts, ICP match, recommended leads', 'Mostly SDR work; this project focused on AEs’ active deals', 'Left to existing SDR workflows'],
  ['click', 'Easier ways to connect signals to Rhythm', 'Out of scope for this project', 'Planned as a separate project, shipped in following quarter'],
  ['play', 'Recommended playlists of tasks', 'Technical complexity and a lot of extra UI', 'Custom sort and group let users build their own'],
  ['sparkle', 'AI-powered account insights', 'The data team didn’t have bandwidth', 'Shipped AI recommendations a few months later'],
];

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)';
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

// Highlights the side-nav link for the section in view.
function useCurrentSection() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * 0.3;
      let idx = 0;
      SECTIONS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) idx = SECTIONS.length - 1;
      setCurrent(idx);
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);
  return current;
}

// Adds `imp-on` at 35% visible; removes it once #impact fully leaves the viewport so it replays.
function useImpactOn(ref) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return; }
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      if (e.intersectionRatio >= 0.35) setOn(true);
      else if (!e.isIntersecting) setOn(false);
    }, { threshold: [0, 0.35] });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return on;
}

function Placeholder({ height, children }) {
  return (
    <div className="rcs-ph" style={{ height }}>
      <span className="rcs-mono">{children}</span>
    </div>
  );
}

// GIF with a still poster under reduced motion.
function Gif({ name, width, height, alt }) {
  return (
    <div className="rcs-media">
      <div className="rcs-frame">
        <picture>
          <source srcSet={`${MEDIA}${name}-poster.png`} media="(prefers-reduced-motion: reduce)" />
          <img src={`${MEDIA}${name}.gif`} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
        </picture>
      </div>
    </div>
  );
}

// Looping video; under reduced motion it stays paused on its poster.
function LoopVideo({ src, poster, width, height, label, reduced, controls = false }) {
  return (
    <video
      key={reduced ? 'still' : 'loop'}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      autoPlay={!reduced}
      muted
      loop
      playsInline
      preload={reduced ? 'none' : 'metadata'}
      controls={controls || reduced}
    />
  );
}

function Decision({ n, title, children, tradeoff, media }) {
  return (
    <div className="rcs-decision">
      <span className="rcs-decision__n">{n}</span>
      <div className="rcs-decision__body">
        <h3 className="rcs-h3">{title}</h3>
        {children}
        {tradeoff && (
          <p className="rcs-p rcs-p--sm"><span className="rcs-tradeoff">Tradeoff: </span>{tradeoff}</p>
        )}
        {media}
      </div>
    </div>
  );
}

function Lightbox({ image, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="rcs-lb" role="dialog" aria-modal="true" aria-label="Full-size image" onClick={onClose}>
      <button ref={closeRef} type="button" className="rcs-lb__close" onClick={onClose} aria-label="Close full-size image">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>
      <img src={image.src} alt={image.alt} />
    </div>
  );
}

const B = ({ children }) => <span className="rcs-em">{children}</span>;

export default function RhythmPage() {
  const current = useCurrentSection();
  const reduced = useReducedMotion();
  const impactRef = useRef(null);
  const impactOn = useImpactOn(impactRef);
  const [lightbox, setLightbox] = useState(null);
  const thumbRef = useRef(null);

  useEffect(() => { document.title = 'Rhythm case study — Alysa Liu'; }, []);

  const closeLightbox = () => {
    setLightbox(null);
    thumbRef.current?.focus();
  };

  return (
    <>
      <Nav home="./" sections={SECTIONS} current={current} />
      <div className="rcs">
        {lightbox && <Lightbox image={lightbox} onClose={closeLightbox} />}

        <div className="rcs-layout">
          <nav className="rcs-side" aria-label="Case study sections">
            <ul>
              {SECTIONS.map(({ id, label }, i) => (
                <li key={id}>
                  <a href={`#${id}`} className={`rcs-mono${i === current ? ' is-current' : ''}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <main className="rcs-main">
            <header className="rcs-header">
              {/* TODO: swap for a Salesloft wordmark (90×20); the repo only has the square tile logo */}
              <div className="rcs-brand">
                <img src="assets/logos/salesloft.svg" alt="" width="28" height="28" />
                <span>Salesloft</span>
              </div>
              <h1 className="rcs-h1">Redesigning Rhythm for Account Executives</h1>
              <div className="rcs-chips">
                <span className="rcs-mono rcs-chip rcs-chip--shipped"><span className="rcs-dot" />Shipped</span>
                <span className="rcs-mono rcs-chip">B2B SaaS</span>
                <span className="rcs-mono rcs-chip">Sales tech</span>
                <span className="rcs-mono rcs-chip">Web app</span>
              </div>
            </header>

            <div className="rcs-hero">
              <div className="rcs-frame">
                <LoopVideo
                  src={`${MEDIA}rhythm-hero.mp4`}
                  poster={`${MEDIA}rhythm-hero-poster.jpg`}
                  width={1920}
                  height={1080}
                  label="Product demo: the new Rhythm opens with header widgets for today’s tasks, pipeline metrics and an activity leaderboard above the Accounts view, where accounts are sorted by engagement with their latest signals. The header is hidden, an account is opened to its contact’s page with upcoming Rhythm actions, and a follow-up email is drafted and sent."
                  reduced={reduced}
                />
              </div>
            </div>

            {/* 1. TL;DR */}
            <section id="tldr" className="rcs-section rcs-section--tldr">
              <p className="rcs-mono rcs-eyebrow">TL;DR</p>
              <p className="rcs-p"><B>Problem. </B>Rhythm, Salesloft’s “what should I do today?” dashboard, worked for SDRs, but only ~10% of AEs came back week over week.</p>
              <p className="rcs-p"><B>What I did. </B>As the single designer on the Workflow pod, I proposed an account-first view of Rhythm, tested it with 6 AEs, and shipped an Accounts Focus Zone, a customizable header, and new filters, sorting, and grouping.</p>
              <p className="rcs-p"><B>Result. </B>AEs returning weekly went from ~10% to 25% three months after launch, and Rhythm hit its highest CSAT ever (4.1).</p>
              <div className="rcs-meta">
                <div>
                  <p className="rcs-mono rcs-muted">My role</p>
                  <div>Sole Product Designer</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Timeline</p>
                  <div>Nov–Dec 2024 · design<br />Jan–Mar 2025 · development</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Team</p>
                  <div>Christian Olsen, PM<br />Dawid Szymczak, EM<br />Jose Rodriguez, EM</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Contributions</p>
                  <div>Problem framing, stakeholder alignment, user testing, interaction design, prototyping, cross-team design QA</div>
                </div>
              </div>
            </section>

            {/* 2. Problem */}
            <section id="problem" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Problem</p>
              <h2 className="rcs-h2">Rhythm worked for SDRs. Only ~10% of AEs came back weekly.</h2>
              <p className="rcs-p">Salesloft helps sales teams do outreach, track buyer activity, and close deals in one place. Rhythm, the “what should I do today?” dashboard, sits at the heart of it. One of our key business objectives for the year was to make the product stickier for Account Executives.</p>
              <div className="rcs-stat">
                <div className="rcs-dots" role="img" aria-label="10 of 100 dots highlighted">
                  {Array.from({ length: 100 }, (_, i) => (
                    <span key={i} className={LIT_DOTS.has(i) ? 'is-lit' : undefined} />
                  ))}
                </div>
                <p className="rcs-p">I dug through our metrics and found that <B>only ~10% of AEs returned to Rhythm week over week.</B></p>
              </div>
            </section>

            {/* 3. Hunch */}
            <section id="hunch" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">My hunch</p>
              <h2 className="rcs-h2">AEs think in accounts, not tasks.</h2>
              <p className="rcs-p">My hunch was that the view itself was the problem. Since AEs work by account, they’d want to see their accounts first, not a list of individual pending actions.</p>
              <p className="rcs-p">That wireframe got my PM and our VP of Design behind the idea, and made the case for testing it with AEs.</p>
              <figure className="rcs-figure">
                <button
                  ref={thumbRef}
                  type="button"
                  className="rcs-thumb"
                  onClick={() => setLightbox(WIREFRAME)}
                  aria-label={`View full size: ${WIREFRAME.alt}`}
                >
                  <img src={WIREFRAME.src} alt={WIREFRAME.alt} width="3148" height="2120" loading="lazy" decoding="async" />
                </button>
                <figcaption className="rcs-mono rcs-muted rcs-caption">Early wireframe</figcaption>
              </figure>
            </section>

            {/* 4. Research */}
            <section id="research" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Research</p>
              <h2 className="rcs-h2">I interviewed 6 AEs outside our company, across a range of Rhythm usage.</h2>
              <p className="rcs-p">I asked how they work today and what they make of the current Rhythm, then tested the early wireframe above with them.</p>
              <div className="rcs-findings">
                {FINDINGS.map(([title, body]) => (
                  <div key={title} className="rcs-finding">
                    <p className="rcs-finding__title">{title}</p>
                    <p className="rcs-finding__body">{body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. Decisions */}
            <section id="decisions" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Decisions</p>
              <h2 className="rcs-h2">Designing with the data, time, and team we had</h2>

              <Decision
                n="01"
                title="Prioritize simple changes to help AEs, without slowing SDRs"
                tradeoff="Filtering, sorting, and grouping pushed our launch out by 2 weeks, but it was low lift and high reward. Plus, they improved Rhythm for every role, not just AEs."
                media={
                  <div className="rcs-media">
                    <div className="rcs-frame">
                      <LoopVideo
                        src={`${MEDIA}rhythm-filter-sort-demo.mp4`}
                        poster={`${MEDIA}rhythm-filter-sort-demo-poster.png`}
                        width={1200}
                        height={675}
                        label="Demo: in the Tasks tab, a due-date filter drops the task counts, then the list is sorted by engagement"
                        reduced={reduced}
                      />
                    </div>
                  </div>
                }
              >
                <p className="rcs-p">We added the account view as a new “Accounts” Focus Zone instead of replacing the prioritized list SDRs love. Tasks more than 30 days overdue are cleared automatically. Filters, sorting, and grouping let every AE work their own way.</p>
              </Decision>

              <Decision
                n="02"
                title="Lead with data that exists"
                tradeoff="Although highly requested, AI-scraped insights would have needed data-team bandwidth we didn’t have, and AEs saw insights without a clear action as clutter."
                media={
                  <Gif
                    name="account-engagement-signals"
                    width={960}
                    height={540}
                    alt="Animation: five buyer signals from Drift, Vidyard, 6sense, G2 and Salesforce combine into Canon's account engagement score, shown as five lit flames, which then becomes the engagement and latest-signal columns on Canon's row in the Accounts view"
                  />
                }
              >
                <p className="rcs-p">Many buyer signals reach Rhythm through partner integrations, so we centered on those. That mattered to the business: customers with 7+ integrations were <B>3× more likely to renew</B>. We shipped one new summary insight, the account engagement score, and sorted the view by it.</p>
              </Decision>

              <Decision
                n="03"
                title="Fixing the analytics header"
                tradeoff="To fit this into two weeks, we swapped drag-to-reorder interaction for a simpler checklist picker and launched just 3 widget types. Working across time zones took extra rounds of design QA."
                media={
                  <Gif
                    name="rhythm-edit-header"
                    width={1200}
                    height={675}
                    alt="Animation: the user opens Edit, unchecks Activity leaderboard as the remaining two header cards widen to fill the space, closes the menu, and clicks Hide header to collapse the header"
                  />
                }
              >
                <p className="rcs-p">After strong feedback on the header during testing, I proposed replacing the header with customizable widgets built from existing analytics reports, which kept engineering lift low. Another Workflow team had two weeks free, so they built it in parallel and it launched with the Focus Zone. Users who just want to get to work can hide the header entirely.</p>
              </Decision>

              <Decision n="04" title="What we didn’t build (yet)">
                <div className="rcs-table-wrap">
                  <table className="rcs-table">
                    <thead>
                      <tr>
                        <th scope="col" className="rcs-mono">What AEs wanted</th>
                        <th scope="col" className="rcs-mono">Why not yet</th>
                        <th scope="col" className="rcs-mono">What happened next</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NOT_BUILT.map(([icon, want, why, next]) => (
                        <tr key={want}>
                          <td className="rcs-table__want">
                            <span>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0078BD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                {ICONS[icon]}
                              </svg>
                              <span>{want}</span>
                            </span>
                          </td>
                          <td>{why}</td>
                          <td>{next}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Decision>
            </section>

            {/* 6. Final product */}
            <section id="morning" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Final product</p>
              <h2 className="rcs-h2">An AE’s morning in the new Rhythm</h2>
              <div className="rcs-morning">
                {MORNING_VIDEO.src ? (
                  <div className="rcs-frame">
                    <LoopVideo src={MORNING_VIDEO.src} poster={MORNING_VIDEO.poster} width={MORNING_VIDEO.width} height={MORNING_VIDEO.height} label={MORNING_VIDEO.label} reduced={reduced} controls />
                  </div>
                ) : (
                  <Placeholder height={400}>[30–45s screen recording: real cursor, sped through slow moments]</Placeholder>
                )}
              </div>
              <ol className="rcs-steps">
                <li><span className="rcs-steps__n">1</span><p className="rcs-p rcs-p--sm"><B>They open Rhythm</B> and see the header widgets they chose, like pipeline metrics or an activity leaderboard.</p></li>
                <li><span className="rcs-steps__n">2</span><p className="rcs-p rcs-p--sm"><B>They scan their Accounts view.</B> Instead of 200 overdue tasks, they see the handful of accounts they’re working, sorted by engagement.</p></li>
                <li><span className="rcs-steps__n">3</span><p className="rcs-p rcs-p--sm"><B>They click into an account</B> and see its latest signals, which partner each came from, and their upcoming tasks.</p></li>
                <li><span className="rcs-steps__n">4</span><p className="rcs-p rcs-p--sm"><B>They work through their tasks.</B> Rhythm moves to the next task in the order they set.</p></li>
              </ol>
            </section>

            {/* 7. Impact */}
            <section id="impact" ref={impactRef} className={`rcs-impact imp${impactOn ? ' imp-on' : ''}`}>
              <div className="rcs-impact__head">
                <p className="rcs-mono rcs-impact__eyebrow">Impact</p>
                <h2 className="rcs-impact__h2">AEs returning weekly: 10% to 25%</h2>
                <p className="rcs-impact__lede">The share of AEs returning to Rhythm week over week rose from about 10% before launch to 16% one month after, and 25% by three months.</p>
              </div>
              <div className="rcs-chart">
                <svg viewBox="0 0 560 165" width="100%" role="img" aria-label="AEs returning weekly: 10% before launch, 16% at one month, 25% at three months">
                  <line x1="20" y1="45" x2="540" y2="45" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <line x1="20" y1="88" x2="540" y2="88" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <line x1="20" y1="130" x2="540" y2="130" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
                  <polygon className="imp-area" points="50,130 280,96 510,45 510,130" fill="rgba(255,255,255,0.10)" />
                  <polyline className="imp-line" pathLength="1" points="50,130 280,96 510,45" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle className="imp-pt imp-pt1" cx="50" cy="130" r="5" fill="#FFFFFF" />
                  <circle className="imp-pt imp-pt2" cx="280" cy="96" r="5" fill="#FFFFFF" />
                  <circle className="imp-pt imp-pt3" cx="510" cy="45" r="7" fill="#FFFFFF" stroke="rgba(255,255,255,0.35)" strokeWidth="6" />
                  <text className="imp-lab imp-lab1" x="50" y="112" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="15" textAnchor="middle">10%</text>
                  <text className="imp-lab imp-lab2" x="280" y="78" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="15" textAnchor="middle">16%</text>
                  <text className="imp-lab imp-lab3" x="510" y="24" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="15" textAnchor="middle">25%</text>
                  <text x="50" y="156" fill="rgba(255,255,255,0.85)" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.8" textAnchor="middle">BASELINE</text>
                  <text x="280" y="156" fill="rgba(255,255,255,0.85)" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.8" textAnchor="middle">1 MONTH</text>
                  <text x="510" y="156" fill="rgba(255,255,255,0.85)" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="0.8" textAnchor="middle">3 MONTHS</text>
                </svg>
              </div>
              <div className="rcs-outcomes">
                {[
                  ['Product outcome', '10% to 25%', 'AEs returning weekly, 3 months after launch'],
                  ['User outcome', '4.1 CSAT', 'Highest in Rhythm’s history'],
                  ['Business outcome', '86% to 90%', 'AE seat retention in the year after launch'],
                ].map(([label, value, note]) => (
                  <div key={label} className="rcs-outcome">
                    <p className="rcs-mono">{label}</p>
                    <p className="rcs-outcome__value">{value}</p>
                    <p className="rcs-outcome__note">{note}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Reflections */}
            <section id="reflections" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reflections</p>
              <h2 className="rcs-h2">What I’d carry forward</h2>
              <div className="rcs-reflections">
                <div className="rcs-reflection">
                  <h3>A picture is worth a thousand words.</h3>
                  <p>With no PRD or clear direction, the scrappy research-to-wireframe loop is what rallied the team and <B>convinced leadership to invest.</B></p>
                </div>
                <div className="rcs-reflection">
                  <h3>The power of receiving feedback.</h3>
                  <p>Engineers kept me grounded and peers pushed my thinking in crit. Saving the hide-header preference across sessions was an engineer’s idea. <B>The work was better because of the people around me.</B></p>
                </div>
              </div>
            </section>

            <footer className="rcs-footer">
              <p className="rcs-thanks">Thanks for reading!</p>
              <div className="rcs-rule" />
              <p className="rcs-mono rcs-muted">Up next</p>
              <div className="rcs-next">
                {[
                  ['Instant Ledger', 'Shipped', 'instant-ledger', 'ledger'],
                  ['Case file syncing', '2026', 'case-file-syncing', 'case-file-syncing'],
                ].map(([title, chip, href, thumb]) => (
                  <a key={title} href={href} className="rcs-next__card">
                    <NextThumb project={thumb} />
                    <div className="rcs-next__row">
                      <span className="rcs-next__org">Supio</span>
                      <span className="rcs-mono rcs-next__chip">{chip}</span>
                    </div>
                    <span className="rcs-next__title">{title}</span>
                  </a>
                ))}
              </div>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}
