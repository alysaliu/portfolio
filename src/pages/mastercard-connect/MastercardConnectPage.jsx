import { useEffect, useRef, useState } from 'react';
import Nav from '../../components/Nav.jsx';
import NextThumb from '../NextThumb.jsx';
import '../rhythm/RhythmPage.css';
import '../instant-ledger/InstantLedgerPage.css';
import './MastercardConnectPage.css';

// Mastercard Connect case study at /mastercard-connect. Copy from the "Mastercard Connect
// Case Study — Condensed Copy" doc; shell and components match the Case Agent page.

const MEDIA = 'assets/work/mastercard-connect/';

const SECTIONS = [
  { id: 'tldr', label: 'TL;DR' },
  { id: 'problem', label: 'Problem' },
  { id: 'scope', label: 'Reframing the scope' },
  { id: 'built', label: 'What we built' },
  { id: 'outcome', label: 'Outcome' },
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

// Muted looping video (converted from the GIFs). Loads only when it nears the viewport and
// pauses when scrolled away. Under reduced motion it stays on its poster with controls.
function Video({ name, width, height, label, eager = false, reduced }) {
  const ref = useRef(null);
  const [near, setNear] = useState(eager);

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
      preload={reduced ? 'none' : eager ? 'auto' : 'metadata'}
      controls={reduced}
    />
  );
}

function Clip({ caption, ...props }) {
  return (
    <figure className="il-media">
      <div className="il-frame"><Video {...props} /></div>
      {caption && <figcaption className="rcs-mono rcs-muted rcs-caption">{caption}</figcaption>}
    </figure>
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

function Quote({ by, large = false, children }) {
  return (
    <figure className={`mc-quote${large ? ' mc-quote--large' : ''}`}>
      <span className="mc-quote__mark" aria-hidden="true">“</span>
      <div className="mc-quote__body">
        <blockquote className="mc-quote__text">{children}</blockquote>
        <figcaption className="rcs-mono rcs-muted">— {by}</figcaption>
      </div>
    </figure>
  );
}

const B = ({ children }) => <span className="rcs-em">{children}</span>;

export default function MastercardConnectPage() {
  const current = useCurrentSection();
  const reduced = useReducedMotion();

  useEffect(() => { document.title = 'Mastercard Connect case study — Alysa Liu'; }, []);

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
              <p className="rcs-mono rcs-muted">Mastercard · B2B payments</p>
              <h1 className="rcs-h1">Mastercard Connect: Supporting admins</h1>
              <div className="rcs-chips">
                <span className="rcs-mono rcs-chip rcs-chip--shipped"><span className="rcs-dot" />Shipped</span>
                <span className="rcs-mono rcs-chip">B2B SaaS</span>
                <span className="rcs-mono rcs-chip">Fintech</span>
                <span className="rcs-mono rcs-chip">Research</span>
                <span className="rcs-mono rcs-chip">Web app</span>
              </div>
            </header>

            <div className="il-hero il-frame">
              <Video
                name="rearrange-columns"
                width={2184}
                height={1366}
                eager
                reduced={reduced}
                label="The redesigned Connect Contacts page: tabs for internal contacts, external contacts and contact types above a table of contacts. The admin drags a column header to rearrange the table."
              />
            </div>

            {/* TL;DR */}
            <section id="tldr" className="rcs-section rcs-section--tldr">
              <p className="rcs-mono rcs-eyebrow">TL;DR</p>
              <p className="rcs-p"><B>Problem. </B>Mastercard moved contact upkeep from its support team to admins at each bank, who now route its messages for thousands of people, on top of their real jobs.</p>
              <p className="rcs-p"><B>What I did. </B>Pushed the client to rescope from “fewer clicks” to the admin’s actual job, then redesigned the Contacts page around it.</p>
              <p className="rcs-p"><B>Result. </B>Mastercard used our prototypes in its redesigned Contacts page.</p>
              <div className="rcs-meta">
                <div>
                  <p className="rcs-mono rcs-muted">My role</p>
                  <div>Product Designer, team of 4</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Timeline</p>
                  <div>Feb – May 2022</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Team</p>
                  <div>Co-designers Jirachaya, Jeffrey and Billy<br />The Connect team at Mastercard</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Users</p>
                  <div>Security admins at banks that issue Mastercard cards</div>
                </div>
              </div>
            </section>

            {/* Problem */}
            <section id="problem" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">The problem</p>
              <h2 className="rcs-h2">Mastercard handed contact cleanup to its clients, without the tools to do it.</h2>
              <p className="rcs-p">Connect is where banks that issue Mastercard cards manage their business with Mastercard. Each bank names who receives each kind of Mastercard message, like billing notices or fraud alerts. That upkeep used to belong to Mastercard support. It moved to security admins at each bank, usually as a side job.</p>
              <Quote by="Security admin" large>With managing access for over 6,000 people across the world, it’s really hard to keep track of everyone’s information.</Quote>
            </section>

            {/* Reframing the scope */}
            <section id="scope" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reframing the scope</p>
              <h2 className="rcs-h2">Fewer clicks wouldn’t fix it.</h2>
              <p className="rcs-p">After affinity-mapping hundreds of research insights, we spent two weeks convincing the client to change the brief.</p>
              <div className="mc-reframe">
                <div className="mc-reframe__row mc-reframe__row--before">
                  <p className="rcs-mono">Before</p>
                  <p className="mc-reframe__text">Improve the information architecture so admins need fewer clicks</p>
                </div>
                <div className="mc-reframe__row">
                  <p className="rcs-mono">After</p>
                  <p className="mc-reframe__text">Improve administrators’ experience of managing contacts</p>
                </div>
              </div>
              <p className="rcs-p">The constraint we kept was that every fix had to keep the work off Mastercard support.</p>
            </section>

            {/* What we built */}
            <section id="built" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">What we built</p>
              <h2 className="rcs-h2">A Contacts page built around the cleanup job</h2>

              <Decision n="01" title="Assign in one pass, approve at the end">
                <p className="rcs-p">Giving a person a contact type on an ICA was admins’ most frequent task, so it became the primary action. Mastercard’s approval moves to the end instead of interrupting every step.</p>
                <Quote by="Security admin">If you have to replace a contact, you have to do a strange order of steps: create contact, then assign them on a different screen.</Quote>
                <Clip
                  name="assignments"
                  width={1853}
                  height={1154}
                  reduced={reduced}
                  caption="Adding and editing assignments in one step"
                  label="Animation: an admin clicks Assign Contact and adds a person's contact type and ICA assignment in one form, with Mastercard's approval coming at the end"
                />
              </Decision>

              <Decision n="02" title="Find and verify without leaving the page">
                <p className="rcs-p">A contact modal and saved filters let admins check someone in place instead of re-running their search.</p>
                <Quote by="Existing Mastercard research">To view email and phone, have to click into the profiles of huge corporations… and then go back and make the whole search again.</Quote>
                <Clip
                  name="modal-and-filter"
                  width={1852}
                  height={1157}
                  reduced={reduced}
                  caption="Contact modal and saved filters"
                  label="Animation: an admin filters the contacts table, then opens a contact's details in a modal showing their assignment, contact type, company and when they were last active"
                />
              </Decision>

              <Decision n="03" title="Contact types, grouped and defined in one place">
                <p className="rcs-p">Definitions that were scattered across the platform now live in one reference, grouped by category, so admins find the types that apply to them.</p>
                <Quote by="Security admin">Everyone is supposed to have contact names for 5 pages of [contact types]? Good lord.</Quote>
                <Clip
                  name="contact-types"
                  width={1850}
                  height={1150}
                  reduced={reduced}
                  caption="Every contact type in one place"
                  label="Animation: an admin opens the Contact Types tab, where every contact type and its definition is listed in one place"
                />
              </Decision>

              <p className="mc-also"><B>Also shipped. </B>Contacts one click from home, and columns admins can rearrange, resize and sort.</p>
            </section>

            {/* Outcome */}
            <section id="outcome" className="rcs-section">
              <div className="rcs-impact il-impact ca-band mc-band">
                <div className="rcs-impact__head">
                  <p className="rcs-mono rcs-impact__eyebrow">Outcome</p>
                  <h2 className="rcs-impact__h2">User testing showed a 48% decrease in the amount of time to complete tasks.</h2>
                  <p className="rcs-impact__lede">We tested the new experience against the old one with users using randomized A/B testing, and measured that it took 48% less time to do routine tasks like looking up, updating, and editing contacts.</p>
                </div>
                <div className="il-turnaround" role="img" aria-label="Time to complete routine contact tasks: the new experience took 48% less time than the old one">
                  <div>
                    <span className="rcs-mono">Old</span>
                    <div><span className="il-turnaround__bar" style={{ width: '72%' }} /><span>Baseline</span></div>
                  </div>
                  <div>
                    <span className="rcs-mono">New</span>
                    <div><span className="il-turnaround__bar" style={{ width: '37%' }} /><span>48% less time</span></div>
                  </div>
                </div>
              </div>

              <h3 className="rcs-h3">Our prototypes shaped the Contacts page Mastercard built next.</h3>
              <p className="rcs-p">We presented our findings and prototypes to key stakeholders on Connect. After Connect’s rebrand and restructuring, Mastercard used our prototypes to inform its new Contacts page design.</p>
            </section>

            {/* Reflections */}
            <section id="reflections" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reflections</p>
              <h2 className="rcs-h2">What I’d carry forward</h2>
              <div className="rcs-reflections">
                <div className="rcs-reflection">
                  <h3>Advocating is part of the job.</h3>
                  <p>This was the first time I pushed back on a client’s brief, and it became the most rewarding part of the project.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Look past the slice you’re handed.</h3>
                  <p>Admins’ real job was routing Mastercard’s notifications across the whole platform. Next time, I’d start with an operational fix, like routing to teams instead of individuals, before any UI changes. People leave; teams mostly don’t.</p>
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
