import { useEffect, useRef, useState } from 'react';
import { CircleCheck, CircleDollarSign, CreditCard, DollarSign, Highlighter, RefreshCw, Timer } from 'lucide-react';
import Nav from '../../components/Nav.jsx';
import NextThumb from '../NextThumb.jsx';
import AlertLoop from './AlertLoop.jsx';
import duplicatesMarkup from './duplicates-alert.html?raw';
import unrelatedMarkup from './unrelated-alert.html?raw';
import '../rhythm/RhythmPage.css';
import './InstantLedgerPage.css';

// Instant Ledger case study at /instant-ledger. Copy, structure and styles follow
// instant-ledger-handoff (content.md + design-source/Main.dc.html). Shares the Rhythm
// page's .rcs tokens and layout; Instant Ledger–only pieces are prefixed il-.

const MEDIA = 'assets/work/instant-ledger/';

const SECTIONS = [
  { id: 'tldr', label: 'TL;DR' },
  { id: 'context', label: 'Context' },
  { id: 'problem', label: 'Problem' },
  { id: 'domain', label: 'Domain' },
  { id: 'iteration-1', label: 'Iteration 1' },
  { id: 'research', label: 'Iteration 2' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'impact', label: 'Impact' },
  { id: 'reflections', label: 'Reflections' },
];

const SETTLEMENT = [
  ['Attorney fees', 33, '#005A8E', true, 'What the law firm collects, usually a set share of the settlement'],
  ['Medical bills owed', 22, '#0078BD', true, 'What each facility is still owed: billed, minus insurance paid, minus adjustments'],
  ['Liens', 12, '#9CCBF0', false, 'Repayment claimed by parties who already paid, like a health insurer. Firms negotiate these down.'],
  ['Client take-home', 33, '#DDEEFD', false, 'What’s left for the client after everything else is paid'],
];

const SUMMARY_TILES = [
  [CircleDollarSign, '#DDEEFD', '#0078BD', 'Total billed', '$24,500.00'],
  [CircleCheck, '#E3F3E6', '#2E8540', 'Adjusted', '$6,200.00'],
  [CreditCard, '#E4E8FB', '#4458C9', 'Paid', '$9,800.00'],
  [Timer, '#FDECC8', '#B7791F', 'Owed', '$8,500.00'],
];

const BILLS = [
  ['Mercy General ER', '$4,210.00', true],
  ['Lakeshore Imaging', '$2,650.00', true],
  ['Westside Chiropractic', '$1,140.00', false],
  ['Bayview Ortho', '$525.00', true],
];

const DESCOPED = [
  [Highlighter, 'Highlighting the line item in the source document', 'No engineering bandwidth', 'A source link that opens the file, and users can chat with the agent to learn more'],
  [DollarSign, 'Lines connecting each line item to its payments and adjustments', 'Added visual noise, and no front-end bandwidth', 'Payments and adjustments nested under each line item'],
  [RefreshCw, 'Creating and updating the ledger automatically', 'Too expensive to process', 'Suggested files, confirmed by the user, then one click to generate'],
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

// Muted looping video. Below the fold it loads only when it nears the viewport and
// pauses when scrolled away. Under reduced motion it stays on its poster with controls.
function Video({ name, poster, width, height, label, eager = false, controls = false, reduced }) {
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
      poster={`${MEDIA}${poster ?? `${name}-poster.jpg`}`}
      width={width}
      height={height}
      aria-label={label}
      autoPlay={!reduced}
      muted
      loop
      playsInline
      preload={reduced ? 'none' : eager ? 'auto' : 'metadata'}
      controls={controls || reduced}
    />
  );
}

function Media({ caption, children }) {
  return (
    <figure className="il-media">
      <div className="il-frame">{children}</div>
      {caption && <figcaption className="rcs-mono rcs-muted rcs-caption">{caption}</figcaption>}
    </figure>
  );
}

function Cards({ items }) {
  return (
    <div className="il-cards">
      {items.map(([title, body]) => (
        <div key={title} className="rcs-finding">
          <p className="rcs-finding__title">{title}</p>
          <p className="rcs-finding__body">{body}</p>
        </div>
      ))}
    </div>
  );
}

function Callout({ eyebrow, children }) {
  return (
    <div className="il-callout">
      <p className="rcs-mono">{eyebrow}</p>
      <p className="il-callout__text">{children}</p>
    </div>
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

function Competitor({ title, source, children }) {
  return (
    <figure className="il-comp">
      <div className="il-comp__frame">{children}</div>
      <figcaption className="il-comp__cap">
        <span className="il-comp__title">{title}</span>
        <span className="rcs-mono">{source}</span>
      </figcaption>
    </figure>
  );
}

const B = ({ children }) => <span className="rcs-em">{children}</span>;
const Note = ({ label, children }) => (
  <p className="rcs-p rcs-p--sm"><span className="rcs-tradeoff">{label}: </span>{children}</p>
);

export default function InstantLedgerPage() {
  const current = useCurrentSection();
  const reduced = useReducedMotion();

  useEffect(() => { document.title = 'Instant Ledger case study — Alysa Liu'; }, []);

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
              <h1 className="rcs-h1">Instant Ledger: Scaling case finances</h1>
              <div className="rcs-chips">
                <span className="rcs-mono rcs-chip rcs-chip--shipped"><span className="rcs-dot" />Shipped</span>
                <span className="rcs-mono rcs-chip">B2B SaaS</span>
                <span className="rcs-mono rcs-chip">AI</span>
                <span className="rcs-mono rcs-chip">Legal tech</span>
                <span className="rcs-mono rcs-chip">Web app</span>
              </div>
            </header>

            <div className="il-hero il-frame">
              <Video
                name="instant-ledger-hero"
                width={1920}
                height={1200}
                eager
                reduced={reduced}
                label="Product demo: a paralegal types “Build a ledger for Rivera, Daniel” into Supio’s home chat. The ledger builds with the headline numbers on top: total charges, adjustments, insurance paid, patient paid and balance. It scrolls through the facility cards, the Bayview Regional Medical Center card expands to its line items, and the view pulls back to the full case workspace with the agent chat beside the ledger."
              />
            </div>

            {/* TL;DR */}
            <section id="tldr" className="rcs-section rcs-section--tldr">
              <p className="rcs-mono rcs-eyebrow">TL;DR</p>
              <p className="rcs-p"><B>Problem. </B>Supio doubled its signed firms in a year, but case finances still ran through a manual ops process. Turnaround slipped to 3–5 days, even for our highest-priority firms.</p>
              <p className="rcs-p"><B>What I did. </B>Leadership committed to a self-serve tool, and I designed it. When a competitive review showed the first version wouldn’t sell, I redesigned it as a ledger built for scanning: headline numbers for attorneys, verifiable detail for paralegals.</p>
              <p className="rcs-p"><B>Result. </B>Same-day case finances, and manual ops processing went to zero while firm volume kept growing.</p>
              <div className="rcs-meta">
                <div>
                  <p className="rcs-mono rcs-muted">My role</p>
                  <div>Product Designer, partnering closely with the PM</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Timeline</p>
                  <div>Sep 2025 – Jan 2026</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Team</p>
                  <div>PM<br />Backend engineers on data extraction<br />Front-end engineer</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Users</p>
                  <div>Attorneys and paralegals at personal injury firms</div>
                </div>
              </div>
            </section>

            {/* Context */}
            <section id="context" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Business context</p>
              <h2 className="rcs-h2">Signed firms doubled. Case finances still took 3–5 days.</h2>
              <p className="rcs-p">Supio helps personal injury firms build their cases with AI. Case finances, the medical damages ledger that tells a firm what’s owed and to whom, still ran through a manual ops process that couldn’t scale with our growth, and the company didn’t want to keep adding ops headcount to keep up.</p>
              <p className="rcs-p">Leadership committed to a self-serve tool, and I was brought in to design it with two goals:</p>
              <Cards
                items={[
                  ['Same-day turnaround', 'From request to a completed ledger, without waiting on a queue.'],
                  ['Ops off the critical path', 'Firms build and fix ledgers themselves, so volume can grow without the ops team.'],
                ]}
              />
            </section>

            {/* Problem */}
            <section id="problem" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">The user problem</p>
              <h2 className="rcs-h2">A self-serve ledger only works if firms can read and trust it on their own.</h2>
              <Callout eyebrow="North star">Can an attorney get the answer, and a paralegal verify it, without anyone from Supio in the loop?</Callout>
              <p className="rcs-p">PI firms worked from spreadsheet-style ledgers that listed every line item but didn’t help anyone read them, so getting to what’s owed meant digging through rows and rebuilding the picture by hand. <B>Attorneys need the top-line numbers, paralegals need to verify the detail, and both need to trust a number before relying on it.</B></p>
            </section>

            {/* Domain */}
            <section id="domain" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Learning the domain</p>
              <h2 className="rcs-h2">Before designing, I learned how personal injury damages work.</h2>
              <p className="rcs-p">I worked closely with the PM to build real expertise in how a PI case gets paid out: insurance, liens and how ledgers are put together.</p>

              <div className="il-settle">
                <p className="rcs-mono rcs-muted">Where a settlement goes · illustrative proportions</p>
                <div
                  className="il-settle__chart"
                  role="img"
                  aria-label="A settlement split four ways: attorney fees, medical bills owed, liens, and the client's take-home. The ledger works out the medical bills owed and the liens."
                >
                  <div className="il-settle__head">
                    <span className="il-settle__title">Settlement</span>
                    <span className="rcs-mono rcs-muted il-mono-sm">100%</span>
                  </div>
                  <div className="il-settle__bar">
                    {SETTLEMENT.map(([name, pct, color, light]) => (
                      <div key={name} style={{ flexBasis: `${pct}%`, background: color, color: light ? '#fff' : 'var(--rcs-ink)' }}>
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="il-settle__bracket">
                    <div style={{ flexBasis: '33%' }} />
                    <div className="il-settle__brace" style={{ flexBasis: '34%' }}>
                      <div />
                      <span className="rcs-mono il-mono-sm">What the ledger works out</span>
                    </div>
                  </div>
                </div>
                <div className="il-settle__legend">
                  {SETTLEMENT.map(([name, , color, , desc]) => (
                    <div key={name}>
                      <span aria-hidden="true" style={{ background: color }} />
                      <div>
                        <span className="il-settle__name">{name}</span>
                        <span className="il-settle__desc">{desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="il-group">
                <p className="rcs-mono rcs-muted">Jobs to be done</p>
                <Cards
                  items={[
                    ['Attorneys need the top-line numbers', 'What’s owed, how much a case is worth, at a glance.'],
                    ['Paralegals need to check it', 'Every number traceable back to its source.'],
                    ['The numbers need to be right', 'Every dollar the ledger gets wrong comes out of the client’s share or the firm’s.'],
                  ]}
                />
              </div>

              <Callout eyebrow="What this meant for the design: trust">Every decision followed two rules: always show our work, and always let users correct anything where their judgment is better.</Callout>
            </section>

            {/* Iteration 1 */}
            <section id="iteration-1" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Iteration 1</p>
              <h2 className="rcs-h2">Good enough to retain, not to sell.</h2>
              <p className="rcs-p">We released the first version to a small beta group of 10 customers. It worked for them and made case finances self-serve. But it wasn’t different enough to win new deals. When our CEO reviewed competitors, the gap was clear:</p>
              <ul className="il-list rcs-p">
                <li>It showed every line item in a spreadsheet-style layout: cleaner, but the same mental model.</li>
                <li>Users still had to pick the relevant source files themselves before the ledger could be built.</li>
              </ul>
              <div className="il-stack">
                <Media caption="Before">
                  <img
                    src={`${MEDIA}old-spreadsheet-ledger.png`}
                    width="2962"
                    height="1176"
                    loading="lazy"
                    decoding="async"
                    alt="The original ledger: a spreadsheet of every line item, with columns for billed amount, adjustment, insurance payment, patient payment, medical specials, balance and source, and a total row at the bottom"
                  />
                </Media>
                <Media caption="Iteration 1: cleaner, same model">
                  <img
                    src={`${MEDIA}iteration-1.png`}
                    width="2470"
                    height="1446"
                    loading="lazy"
                    decoding="async"
                    alt="Iteration 1: a cleaner billing table with every facility as a collapsible row showing its record count and total amount, plus Expand all, Show duplicates and Add Bills controls"
                  />
                </Media>
              </div>
            </section>

            {/* Iteration 2 */}
            <section id="research" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Iteration 2</p>
              <h2 className="rcs-h2">Drawing inspiration from competitors, and testing again</h2>
              <p className="rcs-p">The CEO’s review pointed us to Eve and EvenUp. Neither made users pick source files, and both had stronger summary views.</p>
              <p className="rcs-p">We incorporated what made sense for our business and customers, added some general usability improvements, and brought it back to the beta group for testing.</p>

              <div className="il-stack">
                <Competitor title="A top-level summary" source="Seen in Eve · for attorneys">
                  <div className="il-tiles">
                    {SUMMARY_TILES.map(([Icon, bg, fg, label, value]) => (
                      <div key={label} className="il-tile">
                        <span className="il-tile__icon" style={{ background: bg }} aria-hidden="true">
                          <Icon size={16} color={fg} strokeWidth={2} />
                        </span>
                        <span className="il-tile__label">{label}</span>
                        <span className="il-tile__value">{value}</span>
                      </div>
                    ))}
                  </div>
                </Competitor>

                <div className="il-comp-row">
                  <Competitor title="Highlighting source line items" source="Seen in EvenUp · for paralegals">
                    <div className="il-doc">
                      <div className="il-doc__head">
                        <span>Lakeshore_Statement.pdf · p.1</span>
                        <span className="rcs-mono">Source</span>
                      </div>
                      {[70, 45, 85].map((w) => <div key={w} className="il-doc__line" style={{ width: `${w}%` }} />)}
                      <div className="il-doc__hit">
                        <span>CT cervical spine</span>
                        <span>$2,650.00</span>
                      </div>
                      {[60, 75].map((w) => <div key={w} className="il-doc__line" style={{ width: `${w}%` }} />)}
                    </div>
                  </Competitor>

                  <Competitor title="A big toggle to include or exclude each bill" source="Seen in EvenUp · for paralegals">
                    <div className="il-bills">
                      <div className="il-bills__row il-bills__row--head">
                        <span className="rcs-mono">Bill</span>
                        <span className="rcs-mono">Amount</span>
                        <span className="rcs-mono">Included</span>
                      </div>
                      {BILLS.map(([name, amount, on]) => (
                        <div key={name} className={`il-bills__row${on ? '' : ' is-off'}`}>
                          <span>{name}</span>
                          <span>{amount}</span>
                          <span className={`il-toggle${on ? ' is-on' : ''}`} role="img" aria-label={on ? 'Included' : 'Excluded'}><span /></span>
                        </div>
                      ))}
                    </div>
                  </Competitor>
                </div>
              </div>

              <p className="rcs-mono rcs-muted il-results-label">Results</p>
              <Cards
                items={[
                  ['Attorneys loved the summary', 'The high-level view answered “How much is owed, and to who?” at a glance.'],
                  ['Paralegals loved include / exclude', 'Now they have better control on counts toward the case.'],
                  ['Picking files was 33% faster', 'Auto-selecting suggested files cut time by a third.'],
                ]}
              />
            </section>

            {/* Decisions */}
            <section id="decisions" className="rcs-section">
              <aside className="il-note" aria-label="Note on the rebrand">
                <p className="rcs-mono rcs-muted">A note on the visuals</p>
                <p>I redesigned these components when Supio went through a product rebrand between iteration 1 and 2, which accounts for the big visual difference. The decisions below are about structure, not styling.</p>
              </aside>
              <p className="rcs-mono rcs-eyebrow">The redesign</p>
              <h2 className="rcs-h2">A ledger built for both scanning and verification</h2>
              <p className="rcs-p">Each decision drew on what competitors and beta customers showed us, and each followed the trust rules.</p>

              <Decision n="01" title="Headline numbers for attorneys">
                <p className="rcs-p">Adapted from Eve’s summary header, which attorneys in the beta loved. Billed, owed and adjusted sit up top, so attorneys see what’s claimable at a glance.</p>
                <Media caption="Headline numbers up top">
                  <Video name="d01-ledger-scroll" width={1752} height={1180} reduced={reduced} label="Animation: scrolling the redesigned ledger. A summary header shows total charges, adjustments, insurance paid, patient paid and balance, above facility cards that each show billed, adjustments, insurance paid and balance" />
                </Media>
              </Decision>

              <Decision n="02" title="Grouped by facility for paralegals">
                <p className="rcs-p">Line items are grouped into cards by facility, the way PI firms think about who they owe, with detail revealed on expand.</p>
                <Media caption="Grouped by facility">
                  <Video name="d02-facility-cards" width={1888} height={1252} reduced={reduced} label="Animation: facility cards in the ledger, each showing its name, line item count, date range, billed amount, adjustments, insurance paid, patient paid and balance" />
                </Media>
              </Decision>

              <Decision n="03" title="Show our work for duplicates and unrelated charges">
                <p className="rcs-p">Supio does the first pass itself: it excludes pre-incident and unrelated charges and merges duplicates. An inline alert lets users review and reverse any call.</p>
                <Note label="Why it matters">an accurate amount owed to each facility, so the firm doesn’t overpay and negotiates liens from a stronger position.</Note>
                <div className="il-stack">
                  <Media caption="Duplicates merged, one click to review">
                    <AlertLoop
                      markup={duplicatesMarkup}
                      reduced={reduced}
                      label="Animation: a “3 duplicates detected” alert sits above the Bayview Regional Medical Center card. Clicking View closes the alert, switches the toolbar to Hide duplicates, and reveals the merged duplicate chest X-ray line under its original, each tagged Original or Duplicate"
                    />
                  </Media>
                  <Media caption="Unrelated charges excluded, one click to review">
                    <AlertLoop
                      markup={unrelatedMarkup}
                      reduced={reduced}
                      label="Animation: a “2 unrelated line items detected” alert sits above the Coastline Physical Therapy card, which lists six visits. Clicking View closes the alert, and the card switches to the two January and February charges tagged Unrelated"
                    />
                  </Media>
                </div>
              </Decision>

              <Decision n="04" title="Suggested files, not manual picking">
                <p className="rcs-p">Suggested bills are pre-selected, so users confirm instead of hand-picking, then one click builds the ledger.</p>
                <Note label="Tradeoff">a ledger that built itself was too expensive to process. Confirming suggestions kept most of the speed: about a third less time on that screen.</Note>
                <Media caption="Bills pre-selected; click a file to check it">
                  <Video name="d04-select-sources" width={1600} height={988} reduced={reduced} label="Animation: the Select case data sources modal opens with 6 bills pre-selected across the Intake, Bayview Regional and Treating Providers folders. The list scrolls to show the checked bills further down, then the user clicks the Harbor_Ortho_Billing_Records.pdf row, not its checkbox, and the preview switches to that facility's billing record while the file stays selected" />
                </Media>
              </Decision>

              <Decision n="05" title="Quick edits in the ledger, the agent for sweeping changes">
                <p className="rcs-p">On competitors’ platforms, fixing an amount likely meant waiting 1–3 days on support. We kept instant edits in the ledger, with the agent beside it for bigger changes. More ownership, more trust.</p>
                <Media caption="Quick fix: edit an amount in place">
                  <Video name="d05-quick-edit" width={1600} height={1000} reduced={reduced} label="Animation: in the Bayview Regional Medical Center card, the user clicks the billed amount for a CT head scan, types 2410 in place of 2140 and presses Enter. The line's balance and the card's billed total and balance update immediately" />
                </Media>
                <Media caption="Bigger asks: have the agent update lines from a source document">
                  <Video name="d05-agent-edit" width={1600} height={932} reduced={reduced} label="Animation: in a new chat session, the user tells the agent that Medicare paid some of the Harbor Ortho visits and asks it to update the paid amounts from the conditional payment letter. The agent reads the letter, opens the Harbor Orthopedic and Spine card, and fills in Medicare's payments on three visits: $258.40 for the 3/21 new patient visit and $137.60 for each follow-up. Those rows' paid and balance amounts update, and the facility balance drops from $1,713.60 to $1,180.00, leaving only the unpaid 5/30 injections" />
                </Media>
              </Decision>

              <Decision n="06" title="What we descoped">
                <div className="rcs-table-wrap">
                  <table className="rcs-table">
                    <thead>
                      <tr>
                        <th scope="col" className="rcs-mono">What</th>
                        <th scope="col" className="rcs-mono">Why we cut it</th>
                        <th scope="col" className="rcs-mono">What we did instead</th>
                      </tr>
                    </thead>
                    <tbody>
                      {DESCOPED.map(([Icon, what, why, instead]) => (
                        <tr key={what}>
                          <td className="rcs-table__want">
                            <span>
                              <Icon size={16} color="#0078BD" strokeWidth={2} aria-hidden="true" />
                              <span>{what}</span>
                            </span>
                          </td>
                          <td>{why}</td>
                          <td>{instead}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Decision>
            </section>

            {/* Walkthrough */}
            <section id="walkthrough" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Final product</p>
              <h2 className="rcs-h2">One case, two users</h2>
              <div className="rcs-morning">
                <div className="il-frame">
                  <Video
                    name="instant-ledger-demo"
                    width={1920}
                    height={1296}
                    controls
                    reduced={reduced}
                    label="Product demo: a paralegal asks Supio to build a ledger for Rivera, Daniel, confirms the pre-selected bills, reviews the flagged unrelated charges and merged duplicates, fixes a billed amount in place, and the attorney reads the headline numbers"
                  />
                </div>
              </div>
              <ol className="rcs-steps">
                <li><span className="rcs-steps__n">1</span><p className="rcs-p rcs-p--sm"><B>A paralegal asks Supio</B> to build a ledger for the case.</p></li>
                <li><span className="rcs-steps__n">2</span><p className="rcs-p rcs-p--sm"><B>They confirm the suggested bills.</B> Supio has already pre-selected them, so this takes seconds.</p></li>
                <li><span className="rcs-steps__n">3</span><p className="rcs-p rcs-p--sm"><B>Supio builds the ledger.</B> Duplicates are already caught, and pre-incident charges are flagged.</p></li>
                <li><span className="rcs-steps__n">4</span><p className="rcs-p rcs-p--sm"><B>The paralegal works through the review,</B> checking flagged items against what Supio found and fixing anything that looks wrong.</p></li>
                <li><span className="rcs-steps__n">5</span><p className="rcs-p rcs-p--sm"><B>The attorney reads the headline numbers:</B> billed, owed and adjusted. They have their answer without touching a row.</p></li>
              </ol>
            </section>

            {/* Impact */}
            <section id="impact" className="rcs-impact il-impact">
              <div className="rcs-impact__head">
                <p className="rcs-mono rcs-impact__eyebrow">Impact</p>
                <h2 className="rcs-impact__h2">3–5 days to same day. Both goals met.</h2>
                <p className="rcs-impact__lede">Case finances went to same-day turnaround, and manual ops processing went to zero while firm volume kept growing.</p>
              </div>
              <div className="il-turnaround" role="img" aria-label="Turnaround: 3 to 5 days before, same day after">
                <div>
                  <span className="rcs-mono">Before</span>
                  <div><span className="il-turnaround__bar" style={{ width: '72%' }} /><span>3–5 days</span></div>
                </div>
                <div>
                  <span className="rcs-mono">After</span>
                  <div><span className="il-turnaround__bar" style={{ width: 14 }} /><span>Same day</span></div>
                </div>
              </div>
              <div className="rcs-outcomes">
                {[
                  ['Business outcome', '0 manual ops', 'Ledgers no longer queue for the ops team, as firm volume grew'],
                  ['Product outcome', '68% of cases', 'Active cases with a ledger generated'],
                  ['User outcome', '~⅓ less time', 'On file selection, from auto-selected bills'],
                ].map(([label, value, note]) => (
                  <div key={label} className="rcs-outcome">
                    <p className="rcs-mono">{label}</p>
                    <p className="rcs-outcome__value">{value}</p>
                    <p className="rcs-outcome__note">{note}</p>
                  </div>
                ))}
              </div>
              <p className="il-impact__foot">
                <span>Accuracy held: </span>about one ledger a month was escalated by a customer for accuracy, where managing accuracy used to be an ongoing process for the team.{' '}
                <span>Adoption was voluntary first: </span>beta customers who opted in didn’t opt back out, and we launched publicly [X months] later.
              </p>
            </section>

            {/* Reflections */}
            <section id="reflections" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reflections</p>
              <h2 className="rcs-h2">What I’d carry forward</h2>
              <div className="rcs-reflections">
                <div className="rcs-reflection">
                  <h3>Bring in competitive research, sales and marketing earlier.</h3>
                  <p>Iteration 1 worked for current users, but we only learned it wouldn’t sell after the CEO’s review. On a key product change, I’d look at competitors up front and check the direction with sales early.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Agree on success metrics and baselines before launch.</h3>
                  <p>We were so focused on the business outcome that we didn’t set out to move product and user metrics. I’d agree on measures of success first and capture baselines before go-live.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Designing for trust with AI means giving users the reins.</h3>
                  <p>Showing our work and letting users correct anything was the biggest thing we pushed for. <B>It’s a principle I bring to every AI-forward project.</B></p>
                </div>
              </div>
            </section>

            <footer className="rcs-footer">
              <p className="rcs-thanks">Thanks for reading!</p>
              <div className="rcs-rule" />
              <p className="rcs-mono rcs-muted">Up next</p>
              <div className="rcs-next">
                {[
                  ['Rhythm for AEs', 'Salesloft', 'Shipped', 'rhythm', 'rhythm'],
                  ['Case file syncing', 'Supio', '2026', 'case-file-syncing', 'case-file-syncing'],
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
