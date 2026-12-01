import { useEffect, useRef, useState } from 'react';
import Nav from '../../components/Nav.jsx';
import NextThumb from '../NextThumb.jsx';
import '../rhythm/RhythmPage.css';
import '../instant-ledger/InstantLedgerPage.css';
import './CaseAgentPage.css';

// Case Agent case study ("How I work with AI") at /case-agent. Copy and structure follow
// "Case Agent case study — Claude Code handoff"; shell and components match Instant Ledger.

const MEDIA = 'assets/work/case-agent/';

const SECTIONS = [
  { id: 'tldr', label: 'TL;DR' },
  { id: 'agent-behavior', label: 'Designing agent behavior' },
  { id: 'agent-feedback', label: 'Addressing agent feedback' },
  { id: 'reflections', label: 'Reflections' },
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

// Muted looping video (converted from the handoff's GIFs). Loads only when it nears the
// viewport and pauses when scrolled away. Under reduced motion it stays on its poster with controls.
function Video({ name, width, height, label, reduced }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setNear(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setNear(true);
      if (reduced) return;
      if (e.isIntersecting) el.play?.().catch(() => {});
      else el.pause?.();
    }, { rootMargin: '400px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      key={reduced ? 'still' : 'loop'}
      src={near ? `${MEDIA}${name}.mp4` : undefined}
      poster={`${MEDIA}${name}-poster.jpg`}
      width={width}
      height={height}
      aria-label={label}
      autoPlay={!reduced}
      muted
      loop
      playsInline
      preload={reduced ? 'none' : 'metadata'}
      controls={reduced}
    />
  );
}

function Decision({ n, title, children }) {
  return (
    <div className="rcs-decision">
      <span className="rcs-decision__n">{n}</span>
      <div className="rcs-decision__body">
        <h3 className="rcs-h3">{title}</h3>
        {children}
      </div>
    </div>
  );
}

function Outcomes({ items }) {
  return (
    <div className="rcs-outcomes">
      {items.map(([label, value, note]) => (
        <div key={label} className="rcs-outcome">
          <p className="rcs-mono">{label}</p>
          <p className="rcs-outcome__value">{value}</p>
          {note && <p className="rcs-outcome__note">{note}</p>}
        </div>
      ))}
    </div>
  );
}

const B = ({ children }) => <span className="rcs-em">{children}</span>;

export default function CaseAgentPage() {
  const current = useCurrentSection();
  const reduced = useReducedMotion();

  useEffect(() => { document.title = 'Case Agent case study — Alysa Liu'; }, []);

  return (
    <>
      <Nav home="./" sections={SECTIONS} current={current} />
      <div className="rcs il">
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
              <p className="rcs-mono rcs-muted">Supio · Legal tech</p>
              <h1 className="rcs-h1">Case Agent: Designing for and with AI</h1>
              <div className="rcs-chips">
                <span className="rcs-mono rcs-chip rcs-chip--shipped"><span className="rcs-dot" />Shipped</span>
                <span className="rcs-mono rcs-chip">AI agents</span>
                <span className="rcs-mono rcs-chip">Research</span>
                <span className="rcs-mono rcs-chip">Legal tech</span>
                <span className="rcs-mono rcs-chip">Claude Code</span>
              </div>
            </header>

            <div className="ca-hero">
              <img
                src={`${MEDIA}case-agent-hero-supio-home.png`}
                width="1574"
                height="710"
                alt="Supio home screen: a greeting reading Good morning, Alysa above a chat box that says Ask Supio anything"
              />
            </div>

            {/* TL;DR */}
            <section id="tldr" className="rcs-section rcs-section--tldr">
              <p className="rcs-mono rcs-eyebrow">TL;DR</p>
              <p className="rcs-p">At Supio, lawyers work alongside an AI agent, so much of the experience depends on what the agent says and does. Two examples of how I worked on that:</p>
              <p className="rcs-p"><B>Designing agent behavior. </B>Task usage was low. Fullstory and agent session logs showed the agent rarely suggested a task, so I edited its instructions. Active cases with a task went from 18% to 66% in three months, with no new screens.</p>
              <p className="rcs-p"><B>Addressing agent feedback. </B>For three months after Case Agent launched, I triaged feedback every day and shipped the UX fixes myself with Claude Code.</p>
              <div className="rcs-meta">
                <div>
                  <p className="rcs-mono rcs-muted">My role</p>
                  <div>Senior Product Designer</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Timeline</p>
                  <div>Feb 2026 – Nov 2026</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Tools</p>
                  <div>Fullstory<br />Agent session logs<br />Claude Code</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Users</p>
                  <div>Attorneys and paralegals at personal injury firms</div>
                </div>
              </div>
            </section>

            {/* Designing agent behavior */}
            <section id="agent-behavior" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Designing agent behavior</p>
              <h2 className="rcs-h2">Nobody was using tasks. The agent almost never suggested one.</h2>
              <p className="rcs-p">Supio built tasks so nothing on a case slips, but only 18% of active cases had one. Increasing task usage was tied to the business goal of becoming a CMS. Low usage meant customers were still doing their work elsewhere.</p>
              <p className="rcs-p">I decided to explore the agent harness itself for a possible solution.</p>
              <div className="il-callout">
                <p className="rcs-mono">North star</p>
                <p className="il-callout__text">When a conversation calls for a follow-up, does the agent offer to track it?</p>
              </div>

              <Decision n="01" title="Read what the agent did, not just what users clicked.">
                <p className="rcs-p">Fullstory showed where people went in the product. Agent session logs showed what the agent said along the way. Together they showed the gap.</p>
                <div className="ca-panel">
                  <div>
                    <p className="rcs-mono rcs-muted">Agent session logs</p>
                    <p>Conversations that clearly called for a follow-up rarely got a task suggestion.</p>
                  </div>
                  <div>
                    <p className="rcs-mono rcs-muted">Root cause</p>
                    <p>The agent’s instructions didn’t lead it to recommend tasks.</p>
                  </div>
                </div>
              </Decision>

              <Decision n="02" title="Edit the agent’s instructions.">
                <p className="rcs-p">I brought the finding to our Head of Product and rewrote how the agent decides when to suggest a task. The exact instructions are under NDA, but in short, I gave the agent clearer definitions of Supio’s features and examples of when someone might want help keeping track of a to-do.</p>
              </Decision>

              <Decision n="03" title="Test recommendation rates before shipping.">
                <p className="rcs-p">I measured how often the agent suggested a task after the change, then shipped it. No new screens and no redesign: the gap was in agent behavior, not the UI.</p>
              </Decision>

              <div className="rcs-impact il-impact ca-band">
                <div className="rcs-impact__head">
                  <p className="rcs-mono rcs-impact__eyebrow">Impact</p>
                  <h2 className="rcs-impact__h2">18% to 66% of cases. No new screens.</h2>
                  <p className="rcs-impact__lede">Three months after the instruction edit, most active cases had at least one task.</p>
                </div>
                <div className="il-turnaround" role="img" aria-label="Active cases with at least one task: 18% before, 66% after">
                  <div>
                    <span className="rcs-mono">Before</span>
                    <div><span className="il-turnaround__bar" style={{ width: '18%' }} /><span>18%</span></div>
                  </div>
                  <div>
                    <span className="rcs-mono">After</span>
                    <div><span className="il-turnaround__bar" style={{ width: '66%' }} /><span>66%</span></div>
                  </div>
                </div>
                <Outcomes
                  items={[
                    ['Product outcome', '66% of cases', 'Active cases with at least one task, up from 18%'],
                    ['Agent outcome', '+70%', 'Increase in the agent’s task recommendation rate'],
                    ['User outcome', '167 of 300', 'Sampled chats where users accepted the suggested task'],
                  ]}
                />
              </div>
            </section>

            {/* Addressing agent feedback */}
            <section id="agent-feedback" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Addressing agent feedback</p>
              <h2 className="rcs-h2">After Case Agent launched, small UX issues couldn’t wait for the roadmap.</h2>
              <p className="rcs-p">Feedback came in daily across several features that were also new. Engineers were focused on the roadmap, so <B>small UX issues risked sitting in the backlog and eroding trust in a brand-new product.</B></p>

              <Decision n="01" title="Owning UX feedback for four features.">
                <p className="rcs-p">Our product team triaged feedback together every day. I owned UX feedback for four of the new features.</p>
                <div className="rcs-chips">
                  {['Medical Chronology', 'Instant Ledger', 'Tasks', 'Connector syncing'].map((f) => (
                    <span key={f} className="rcs-mono rcs-chip">{f}</span>
                  ))}
                </div>
              </Decision>

              <Decision n="02" title="Sorting each fix by where it lives.">
                <p className="rcs-p">For each issue, I used Claude Code to check whether the fix was frontend-only.</p>
                <div className="ca-sort">
                  <div className="ca-sort__card">
                    <p className="rcs-mono ca-sort__label ca-sort__label--blue">Frontend-only</p>
                    <p className="ca-sort__title">I shipped it myself</p>
                    <p className="ca-sort__body">Every PR went through engineering review.</p>
                  </div>
                  <div className="ca-sort__card">
                    <p className="rcs-mono ca-sort__label">Needs backend work</p>
                    <p className="ca-sort__title">I wrote a spec</p>
                    <p className="ca-sort__body">Then handed to an engineer as a separate ticket.</p>
                  </div>
                </div>
              </Decision>

              <Decision n="03" title="Example: keeping the overview in long chronologies.">
                <p className="rcs-p">The new Medical Chronology had a horizontal timeline at the top that worked like a scrubber, so users could see a whole case at a glance. Chronologies can get very long, and users told us they lost that overview once they scrolled down. <B>I added a collapsed version of the timeline that stays visible while scrolling, which users can expand whenever they need it.</B></p>
                <div className="ca-pair">
                  <figure className="il-media">
                    <div className="il-frame">
                      <Video
                        name="case-agent-chronology-before"
                        width={720}
                        height={1152}
                        reduced={reduced}
                        label="Medical Chronology timeline scrolling with the full header kept open: search and chart stay pinned above the event cards"
                      />
                    </div>
                    <figcaption className="rcs-mono rcs-muted rcs-caption">Before · timeline scrolls away</figcaption>
                  </figure>
                  <figure className="il-media">
                    <div className="il-frame">
                      <Video
                        name="case-agent-chronology-after"
                        width={720}
                        height={1152}
                        reduced={reduced}
                        label="Medical Chronology timeline scrolling: the search and chart collapse, leaving a compact timeline bar visible above the event cards"
                      />
                    </div>
                    <figcaption className="rcs-mono rcs-muted rcs-caption">After · collapsed timeline stays visible</figcaption>
                  </figure>
                </div>
              </Decision>

              <div className="rcs-impact il-impact ca-band">
                <div className="rcs-impact__head">
                  <p className="rcs-mono rcs-impact__eyebrow">Outcome</p>
                  <h2 className="rcs-impact__h2">59+ PRs in about three months.</h2>
                  <p className="rcs-impact__lede">Frontend fixes didn’t have to compete with roadmap work for engineering time.</p>
                </div>
                <Outcomes
                  items={[
                    ['Issues triaged', '85+'],
                    ['PRs I shipped', '59+'],
                    ['Report to fix', '< 1 week'],
                  ]}
                />
              </div>
            </section>

            {/* Reflections */}
            <section id="reflections" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reflections</p>
              <h2 className="rcs-h2">What I’d carry forward</h2>
              <div className="rcs-reflections">
                <div className="rcs-reflection">
                  <h3>Read the agent, not just the analytics.</h3>
                  <p>Session logs showed what Fullstory alone couldn’t: what the agent said, or didn’t say, at the moment it mattered.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Knowing where a fix lives changes how I prioritize.</h3>
                  <p>If I could ship it myself, a small issue got fixed the same day. If it needed backend work, I wrote a clear spec so an engineer needed less time to get context.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Pick the cheapest fix that works.</h3>
                  <p>An instruction edit beat a redesign on speed and on results.</p>
                </div>
              </div>
            </section>

            <footer className="rcs-footer">
              <p className="rcs-thanks">Thanks for reading!</p>
              <div className="rcs-rule" />
              <p className="rcs-mono rcs-muted">Up next</p>
              <div className="rcs-next">
                {[
                  ['Instant Ledger', 'Supio', 'Shipped', 'instant-ledger', 'ledger'],
                  ['Rhythm for AEs', 'Salesloft', 'Shipped', 'rhythm', 'rhythm'],
                ].map(([title, org, chip, href, thumb]) => (
                  <a key={title} href={href} className="rcs-next__card">
                    <NextThumb project={thumb} />
                    <div className="rcs-next__row">
                      <span className="rcs-next__org">{org}</span>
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
