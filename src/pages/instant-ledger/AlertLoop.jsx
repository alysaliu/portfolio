import { useEffect, useMemo, useRef, useState } from 'react';
import './alerts.css';

// Animated decision 03 mock: a cursor clicks "View" on an inline alert and the list
// below updates. Ported from the handoff's DuplicatesAlert / UnrelatedAlert components:
// the scene markup is the design file's own HTML, and this component runs the same
// timeline by toggling classes on the stage. Plays while at least half visible,
// resets when scrolled away, and shows the finished state under reduced motion.

const IDLE = { phase: 'idle', pos: 'start', cur: false, instant: false, fade: false };

export default function AlertLoop({ markup, label, reduced }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const [s, setS] = useState(reduced ? { ...IDLE, phase: 'open', instant: true } : IDLE);
  const html = useMemo(() => ({ __html: markup }), [markup]);

  // Scale the 700×300 scene to the frame width.
  useEffect(() => {
    const root = rootRef.current;
    const fit = () => {
      const w = root.clientWidth;
      if (w > 0) root.style.setProperty('--ila-s', (w / 700).toFixed(4));
    };
    fit();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  // The mock's buttons and checkboxes are decoration: keep them out of the tab order.
  useEffect(() => { stageRef.current?.setAttribute('inert', ''); }, []);

  useEffect(() => {
    if (reduced) { setS({ ...IDLE, phase: 'open', instant: true }); return undefined; }

    const root = rootRef.current;
    const stage = stageRef.current;
    let timers = [];
    let visible = false;
    let dead = false;
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const T = (ms, fn) => timers.push(setTimeout(() => { if (!dead && visible) fn(); }, ms));
    const nextFrame = (fn) => requestAnimationFrame(() => requestAnimationFrame(() => { if (!dead) fn(); }));

    // Aim the cursor at the View button, in scene coordinates.
    const measure = () => {
      const view = stage.querySelector('[data-view]');
      if (!view) return;
      const sr = stage.getBoundingClientRect();
      const br = view.getBoundingClientRect();
      const k = sr.width / 700;
      if (!k) return;
      stage.style.setProperty('--tx', `${((br.left - sr.left) / k + (br.width / k) * 0.56 - 3.3).toFixed(1)}px`);
      stage.style.setProperty('--ty', `${((br.top - sr.top) / k + (br.height / k) * 0.62 - 1.7).toFixed(1)}px`);
    };

    const run = () => {
      clear();
      measure();
      T(200, () => setS((p) => ({ ...p, cur: true })));
      T(350, () => setS((p) => ({ ...p, pos: 'target' })));
      T(1350, () => setS((p) => ({ ...p, phase: 'hover' })));
      T(1600, () => setS((p) => ({ ...p, phase: 'press' })));
      T(1760, () => setS((p) => ({ ...p, phase: 'open' })));
      T(2250, () => setS((p) => ({ ...p, pos: 'away', cur: false })));
      T(5400, () => setS((p) => ({ ...p, fade: true })));
      T(5740, () => {
        setS({ ...IDLE, instant: true });
        nextFrame(() => {
          setS(IDLE);
          timers.push(setTimeout(() => { if (!dead && visible) run(); }, 300));
        });
      });
    };

    const reset = () => {
      clear();
      setS({ ...IDLE, instant: true });
      nextFrame(() => setS(IDLE));
    };

    let io;
    const start = () => {
      if (dead) return;
      if (typeof IntersectionObserver === 'undefined') { visible = true; run(); return; }
      io = new IntersectionObserver((entries) => {
        const e = entries[entries.length - 1];
        const vis = e.isIntersecting && e.intersectionRatio >= 0.5;
        if (vis === visible) return;
        visible = vis;
        if (vis) { clear(); timers.push(setTimeout(run, 250)); } else reset();
      }, { threshold: [0, 0.5, 1] });
      io.observe(root);
    };
    // Measure only after Geist has loaded, so the cursor lands on the button.
    if (document.fonts?.ready) document.fonts.ready.then(start, start); else start();

    return () => { dead = true; clear(); io?.disconnect(); };
  }, [reduced]);

  const cls = ['ila', `is-${s.phase}`, `pos-${s.pos}`];
  if (s.cur) cls.push('cur-on');
  if (s.instant) cls.push('instant');
  if (s.fade) cls.push('fading');

  return (
    <div className="ila-root" ref={rootRef} role="img" aria-label={label}>
      <div className={cls.join(' ')} ref={stageRef} aria-hidden="true" dangerouslySetInnerHTML={html} />
    </div>
  );
}
