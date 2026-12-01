import { useEffect, useRef, useState } from 'react';
import Nav from '../../components/Nav.jsx';
import NextThumb from '../NextThumb.jsx';
import '../rhythm/RhythmPage.css';
import '../instant-ledger/InstantLedgerPage.css';
import './CaseFileSyncingPage.css';

// Case file syncing case study at /case-file-syncing. A mockup in the Instant Ledger
// format: copy from the "Case File Syncing — Portfolio Write-up" doc, gray boxes where
// videos and screenshots still need to be added.

const MEDIA = 'assets/work/case-file-syncing/';

const SECTIONS = [
  { id: 'tldr', label: 'TL;DR' },
  { id: 'problem', label: 'Problem' },
  { id: 'testing', label: 'Feedback' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'walkthrough', label: 'Walkthrough' },
  { id: 'impact', label: 'Impact' },
  { id: 'reflections', label: 'Reflections' },
];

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

// Muted looping video. Below the fold it loads only when it nears the viewport and
// pauses when scrolled away. Under reduced motion it stays on its poster with controls.
function Video({ name, width, height, label, eager = false, controls = false, reduced }) {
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
      controls={controls || reduced}
    />
  );
}

function Media({ caption, children }) {
  return (
    <figure className="il-media">
      {children}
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

const B = ({ children }) => <span className="rcs-em">{children}</span>;
const Note = ({ label, children }) => (
  <p className="rcs-p rcs-p--sm"><span className="rcs-tradeoff">{label}: </span>{children}</p>
);

export default function CaseFileSyncingPage() {
  const current = useCurrentSection();
  const reduced = useReducedMotion();

  useEffect(() => { document.title = 'Case file syncing case study — Alysa Liu'; }, []);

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
              <h1 className="rcs-h1">Case file syncing</h1>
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
                name="case-file-sync-hero"
                width={1920}
                height={1200}
                eager
                reduced={reduced}
                label="Product demo: a paralegal asks Supio’s agent to create a case for Maria Rivera using the files from her SmartAdvocate case. The agent finds the matching SmartAdvocate case and creates the case, and on the case home the SmartAdvocate status counts up from 0 of 17 files to synced just now."
              />
            </div>

            {/* TL;DR */}
            <section id="tldr" className="rcs-section rcs-section--tldr">
              <p className="rcs-mono rcs-eyebrow">TL;DR</p>
              <p className="rcs-p"><B>Problem. </B>When Supio launched its agent-first experience, it left out the file autosync firms relied on in the legacy product. Sync became customers’ top request, and only 11% of firms had moved to the agent.</p>
              <p className="rcs-p"><B>What I did. </B>I tested engineering’s v1 end to end, then pushed for autosync that runs quietly, one status button instead of a wall of icons, errors users can act on, and a way to undo a link.</p>
              <p className="rcs-p"><B>Result. </B>Agent migration rose from 11% to 94% of firms, with $2.2M in projected annual savings.</p>
              <div className="rcs-meta">
                <div>
                  <p className="rcs-mono rcs-muted">My role</p>
                  <div>Product Designer: end-to-end UX testing, product direction for autosync, sync status and error design, unlinking</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Timeline</p>
                  <div>July–August 2026<br />v1 and v2</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Team</p>
                  <div>Michael Oneppo, PM<br />John Gayman, Engineer</div>
                </div>
                <div>
                  <p className="rcs-mono rcs-muted">Works with</p>
                  <div>Case management systems like Filevine, Litify and Clio</div>
                </div>
              </div>
            </section>

            {/* Problem */}
            <section id="problem" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">The problem</p>
              <h2 className="rcs-h2">Sync was firms’ top request. Only 11% had moved to the agent.</h2>
              <p className="rcs-p">When Supio launched its agent-first experience, it left out the file autosync firms relied on in the legacy product over concerns about very large files.</p>
              <p className="rcs-p">Sync became customers’ top request for months. <B>Only 11% of firms had moved to the agent, and firms that moved without sync were a churn risk.</B> Their files lived in case management systems like Filevine, Litify and Clio, so sync had to work with all of them.</p>
            </section>

            {/* Testing and feedback */}
            <section id="testing" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Testing and feedback</p>
              <h2 className="rcs-h2">Engineering built the feature. I tested it and gave feedback.</h2>
              <p className="rcs-p">Once engineering had a working build, I tested it end to end and brought my findings to the team. Two problems stood out that the team took on for v1.</p>
              <Cards
                items={[
                  ['New files never arrived', 'Files added in the external system never reached Supio, with no way to force a sync or start over.'],
                  ['A wall of icons to audit', 'Every row in the file tree carried a status icon, so users opened a case to work and got a wall of icons to audit.'],
                ]}
              />
              <Media caption="The first build: a status icon on every row">
                <div className="il-frame cfs-frame--inset">
                  <img
                    src="assets/work/case-file-syncing/v1-file-tree.png"
                    width="1840"
                    height="844"
                    loading="lazy"
                    decoding="async"
                    alt="The first build's file tree: every folder and file has its own status, such as Up to date, Source changed, 1 needs attention, Not in case yet and Can't sync, next to its source, last modified date and size"
                  />
                </div>
              </Media>
            </section>

            {/* Decisions */}
            <section id="decisions" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">What I advocated for</p>
              <h2 className="rcs-h2">Sync users can trust without managing it</h2>

              <Decision n="01" title="Sync should be a given">
                <p className="rcs-p">I pointed the team to products like Google Drive, where sync runs quietly and users don’t manage it. We shifted to autosync on case load and removed the per-row icons: if a file is in the list, it’s current.</p>
                <Note label="Tradeoff">to address engineering’s concern about large files, we capped autosync at 5 GB, with manual upload for anything bigger.</Note>
              </Decision>

              <Decision n="02" title="Quiet, but never silent">
                <p className="rcs-p">A single split button replaced the row icons. One side shows connector status and opens a Manage Connections panel; the other forces a sync. When files fail, the button shows how many.</p>
                <Media caption="One status button instead of a status on every row">
                  <div className="il-frame">
                    <Video
                      name="files-status-cleanup"
                      width={1920}
                      height={1200}
                      reduced={reduced}
                      label="Animation: in the case’s Files tab, the Status column with a status on every folder and file fades out, leaving a clean file list. The view zooms in on the new split button, which reads SmartAdvocate & Box · 2 issues, then zooms back out."
                    />
                  </div>
                </Media>
              </Decision>

              <Decision n="03" title="Errors you can act on">
                <p className="rcs-p">Errors now fall into three buckets, each with one bulk fix: locked files (unlock), too large (upload manually), and everything else (retry). Dismissed errors stay dismissed unless the file changes.</p>
                <Note label="Tradeoff">I pushed for specific errors in v1, but the system couldn’t tell them apart yet, so they shipped in v2.</Note>
                <Media caption="Three error buckets, one fix each">
                  <div className="il-frame cfs-frame--inset">
                    <img
                      src="assets/work/case-file-syncing/error-buckets.png"
                      width="2000"
                      height="970"
                      loading="lazy"
                      decoding="async"
                      alt="The issues panel: “10 files didn't sync”, grouped into Locked files (3) with an Unlock button and Too large (2) with an Upload button, each listing its files with source and size, and a third Couldn't sync group with a Retry button below"
                    />
                  </div>
                </Media>
              </Decision>

              <Decision n="04" title="Let firms undo a link">
                <p className="rcs-p">I first raised unlinking as a billing problem: some firms pay per case, so a wrong link wasted a paid case. Engineering saw it as too big a lift, since unlinking and relinking meant deleting files and handling duplicates.</p>
                <p className="rcs-p">Then on-call tickets started bringing in hundreds of cases a week that needed relinking. I went through them case by case and found <B>most weren’t users picking the wrong source. The folder had moved in the external system, and our link broke.</B></p>
                <p className="rcs-p">We fixed that for the connectors where we could. For the rest, there was no reliable fix, so unlinking shipped in v2 as the fallback, and for when users actually linked the wrong case.</p>
              </Decision>
            </section>

            {/* Walkthrough */}
            <section id="walkthrough" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Final product</p>
              <h2 className="rcs-h2">End-to-end walkthrough</h2>
              <div className="rcs-morning">
                <div className="il-frame">
                  <Video
                    name="case-file-sync-demo"
                    width={1920}
                    height={1296}
                    controls
                    reduced={reduced}
                    label="Captioned walkthrough: the agent creates a case and links a SmartAdvocate source, files sync in, and the status flags 3 issues. In Manage connections, View in Files jumps to the 3 files that didn’t sync. The user unlocks 2 password-protected files with one password and dismisses the 6.2 GB dashcam video, and the status returns to synced."
                  />
                </div>
              </div>
              <ol className="rcs-steps">
                <li><span className="rcs-steps__n">1</span><p className="rcs-p rcs-p--sm"><B>Create the case with agent</B> and name a source.</p></li>
                <li><span className="rcs-steps__n">2</span><p className="rcs-p rcs-p--sm"><B>Files sync in.</B></p></li>
                <li><span className="rcs-steps__n">3</span><p className="rcs-p rcs-p--sm"><B>See 3 issues are flagged:</B> 2 locked files and 1 video over 5 GB.</p></li>
                <li><span className="rcs-steps__n">4</span><p className="rcs-p rcs-p--sm"><B>Click View in Files</B> to jump to files that didn’t sync.</p></li>
                <li><span className="rcs-steps__n">5</span><p className="rcs-p rcs-p--sm"><B>Resolve them:</B> unlock the locked files, dismiss the video file error since it’s not needed for the case.</p></li>
              </ol>
            </section>

            {/* Impact */}
            <section id="impact" className="rcs-impact il-impact">
              <div className="rcs-impact__head">
                <p className="rcs-mono rcs-impact__eyebrow">Impact</p>
                <h2 className="rcs-impact__h2">11% to 94% of firms on the agent</h2>
                <p className="rcs-impact__lede">Agent migration reached 94% of firms in Q4 2026, with their top request solved.</p>
              </div>
              <div className="il-turnaround" role="img" aria-label="Firms on the agent: 11% before sync, 94% in Q4 2026">
                <div>
                  <span className="rcs-mono">Before</span>
                  <div><span className="il-turnaround__bar" style={{ width: '11%', minWidth: 14 }} /><span>11% of firms</span></div>
                </div>
                <div>
                  <span className="rcs-mono">Q4 2026</span>
                  <div><span className="il-turnaround__bar" style={{ width: '73%' }} /><span>94% of firms</span></div>
                </div>
              </div>
              <div className="rcs-outcomes">
                {[
                  ['Business outcome', '$2.2M', 'Projected annual savings in processing costs, traced to the 5 GB cap that made autosync safe to ship'],
                  ['Adoption', '+25%', 'More firms linking a source'],
                  ['Reliability', '−48%', 'Fewer sync errors'],
                  ['Support', '0 tickets', 'About sync; customers fixed issues themselves with the error buckets'],
                ].map(([label, value, note]) => (
                  <div key={label} className="rcs-outcome">
                    <p className="rcs-mono">{label}</p>
                    <p className="rcs-outcome__value">{value}</p>
                    <p className="rcs-outcome__note">{note}</p>
                  </div>
                ))}
              </div>
              <p className="il-impact__foot">Adoption, error and support figures are from the three months after v2.</p>
            </section>

            {/* Reflections */}
            <section id="reflections" className="rcs-section">
              <p className="rcs-mono rcs-eyebrow">Reflections</p>
              <h2 className="rcs-h2">What I’d carry forward</h2>
              <div className="rcs-reflections">
                <div className="rcs-reflection">
                  <h3>Simple is a design decision, not a default.</h3>
                  <p>Sync is one of the most complex systems in Supio, and users see almost none of it: a list they can trust, one status button, and errors only when they matter. <B>Most of my work was deciding what to hide</B>, and, with unlinking, finding the real cause behind the tickets before designing the fix.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Good precedents can come from other industries.</h3>
                  <p>Google Drive Desktop has nothing to do with legal tech, but it gave the team a shared picture of sync that just works. Pointing to a model people already use made autosync an easier case to make than arguing from first principles.</p>
                </div>
                <div className="rcs-reflection">
                  <h3>Disagree, commit, and stay ready.</h3>
                  <p>Unlinking didn’t make v1, and I committed to the team’s call. But if a proposal of mine becomes relevant again, I want to be ready to bring it back. When the relink tickets came in, I could dig into the cases and help the team pivot quickly.</p>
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
