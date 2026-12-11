import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion, useInView } from '../hooks/useInView';

/** Loops a step counter while the visual is on screen. */
function useStepper(count, interval, active) {
  const [step, setStep] = useState(prefersReducedMotion() ? count - 1 : 0);
  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (count + 2)), interval);
    return () => clearInterval(id);
  }, [active, count, interval]);
  return step;
}

/* Horizon: one full self-healing loop.
   healthy → db fails → watchdog counts 3 misses → root cause → Kahn-ordered recovery by tier → verified. */
const PHASES = ['Detect', 'Diagnose', 'Plan', 'Recover', 'Verify'];
function Dag({ active }) {
  const nodes = [
    { id: 'db', x: 80, y: 95, o: 0 },
    { id: 'cache', x: 80, y: 205, o: 0 },
    { id: 'auth', x: 230, y: 60, o: 1 },
    { id: 'queue', x: 230, y: 240, o: 1 },
    { id: 'api', x: 380, y: 150, o: 2 },
    { id: 'worker', x: 530, y: 235, o: 3 },
    { id: 'web', x: 530, y: 70, o: 3 },
  ];
  const edges = [
    ['db', 'auth'], ['db', 'api'], ['cache', 'queue'], ['cache', 'api'],
    ['auth', 'api'], ['queue', 'api'], ['queue', 'worker'], ['api', 'web'], ['api', 'worker'],
  ];
  const by = Object.fromEntries(nodes.map((n) => [n.id, n]));
  // Services that depend (transitively) on db go down with it.
  const blast = new Set(['db', 'auth', 'api', 'web', 'worker']);
  const reduced = prefersReducedMotion();
  const [t, setT] = useState(reduced ? 13 : 0);
  useEffect(() => {
    if (!active || reduced) return;
    const id = setInterval(() => setT((v) => (v + 1) % 15), 750);
    return () => clearInterval(id);
  }, [active, reduced]);

  // Timeline: 0-1 healthy · 2-4 misses · 5 diagnose · 6 plan · 7-10 recover tiers 0..3 · 11-14 verified
  const failed = t >= 2 && t <= 10;
  const misses = t >= 2 ? Math.min(t - 1, 3) : 0;
  const tier = t >= 7 ? t - 7 : -1; // highest recovered tier
  const phase = t < 2 ? -1 : t <= 4 ? 0 : t === 5 ? 1 : t === 6 ? 2 : t <= 10 ? 3 : 4;
  const up = (n) => !failed || !blast.has(n.id) || (t >= 7 && n.o <= tier);
  const status =
    t < 2 ? 'all services healthy'
      : t <= 4 ? `watchdog · db heartbeat missed ${misses}/3`
        : t === 5 ? 'root cause → db (Sarvam AI diagnosis)'
          : t === 6 ? 'plan → Kahn order · no cycles (Tarjan SCC)'
            : t <= 10 ? `recovering tier ${tier} of 3`
              : '✓ recovered · audit entry written';

  return (
    <svg viewBox="0 0 620 330" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animated recovery loop: the database fails, a watchdog confirms after three missed heartbeats, the root cause is diagnosed, and services restart tier by tier in topological order">
      {edges.map(([a, b], i) => {
        const A = by[a];
        const B = by[b];
        const lit = up(A) && up(B);
        const d = `M${A.x + 34},${A.y} C${(A.x + B.x) / 2},${A.y} ${(A.x + B.x) / 2},${B.y} ${B.x - 34},${B.y}`;
        return <path key={i} d={d} fill="none" strokeWidth={lit ? 1.4 : 1} className={lit ? 'v-stroke' : 'v-faint'} strokeDasharray={lit ? undefined : '3 5'} style={{ transition: 'stroke 300ms' }} />;
      })}
      {nodes.map((n) => {
        const ok = up(n);
        const root = n.id === 'db' && failed && t < 7;
        return (
          <g key={n.id}>
            {root && <circle cx={n.x} cy={n.y} r="44" fill="none" stroke="var(--c-pink)" strokeDasharray="2 6" opacity="0.9" />}
            <rect x={n.x - 34} y={n.y - 16} width="68" height="32" rx="16" className={ok ? 'v-fill' : 'v-bg'} stroke={ok ? 'none' : root ? 'var(--c-pink)' : 'var(--fg-3)'} strokeDasharray={ok ? undefined : '4 3'} style={{ transition: 'fill 300ms' }} />
            <text x={n.x} y={n.y + 4} textAnchor="middle" className="v-text" style={{ fill: ok ? 'var(--bg)' : 'var(--fg-3)', transition: 'fill 300ms' }}>
              {root ? `${n.id} ✕` : n.id}
            </text>
          </g>
        );
      })}
      {/* Phase rail */}
      {PHASES.map((p, i) => (
        <g key={p} transform={`translate(${24 + i * 118} 286)`}>
          <rect width="104" height="4" rx="2" style={{ fill: i === phase ? (i === 4 ? 'var(--c-blue)' : i === 0 ? 'var(--c-pink)' : 'var(--c-orange)') : i < phase ? 'var(--fg)' : 'var(--line-strong)', transition: 'fill 300ms' }} />
          <text y="20" className="v-text" style={{ fill: i === phase ? 'var(--fg)' : 'var(--fg-3)', fontSize: 10.5 }}>{String(i + 1).padStart(2, '0')} {p}</text>
        </g>
      ))}
      <text x="24" y="28" className="v-text" style={{ fill: phase === 0 ? 'var(--c-pink)' : phase === 4 ? 'var(--c-blue)' : phase > 0 ? 'var(--c-orange)' : 'var(--fg)', transition: 'fill 300ms' }}>{status}</text>
    </svg>
  );
}

/* Intel agent framework: OpenVINO vs stock runtime. */
function Speedup() {
  return (
    <svg viewBox="0 0 300 375" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Bar chart: stock Python runtime 1.0×, OpenVINO 1.6× inference throughput">
      <text x="24" y="40" className="v-text">workflow.yaml</text>
      {['nodes:', '  - plan → retrieve', '  - retrieve → reason', '  - reason → act', 'runtime: openvino'].map((l, i) => (
        <text key={l} x="24" y={66 + i * 18} className="v-text" style={{ fill: i === 4 ? 'var(--fg)' : 'var(--fg-3)' }}>{l}</text>
      ))}
      <line x1="24" x2="276" y1="330" y2="330" className="v-faint" />
      {[{ label: 'stock', v: 1, x: 60 }, { label: 'openvino', v: 1.6, x: 170 }].map((b, i) => {
        const hgt = b.v * 110;
        return (
          <g key={b.label}>
            <rect x={b.x} y={330 - hgt} width="70" height={hgt} rx="6" className={`col-fill ${i ? 'v-fill' : 'v-fill-2'}`} style={{ '--d': `${300 + i * 250}ms` }} />
            <text x={b.x + 35} y={322 - hgt} textAnchor="middle" className="v-text" style={{ fill: 'var(--fg)' }}>{b.v.toFixed(1)}×</text>
            <text x={b.x + 35} y="350" textAnchor="middle" className="v-text">{b.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* Expendry: daily EXPEN rewards stop at the 50-token cap. */
function Token({ active }) {
  const days = [22, 38, 50, 31, 50, 44, 50, 27, 50, 41, 36, 50];
  const step = useStepper(days.length, 260, active);
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Illustration: daily token rewards per contributor, capped at 50 EXPEN">
      <line x1="40" x2="570" y1="70" y2="70" className="v-stroke" strokeDasharray="4 6" strokeWidth="1" />
      <text x="40" y="58" className="v-text" style={{ fill: 'var(--fg)' }}>50 EXPEN daily cap · enforced on-chain</text>
      <line x1="40" x2="570" y1="250" y2="250" className="v-faint" />
      {days.map((v, i) => {
        const h = (v / 50) * 180;
        const shown = i < step;
        return (
          <rect
            key={i}
            x={52 + i * 43}
            y={250 - h}
            width="28"
            height={h}
            rx="5"
            className={v === 50 ? 'v-fill' : 'v-fill-2'}
            style={{ transformOrigin: `0 250px`, transformBox: 'view-box', transform: shown ? 'scaleY(1)' : 'scaleY(0)', transition: 'transform 500ms cubic-bezier(.16,1,.3,1)' }}
          />
        );
      })}
      <text x="40" y="276" className="v-text" style={{ fill: 'var(--fg-3)' }}>ERC-20 · gasless operator minting · illustrative</text>
    </svg>
  );
}

/* FinVoice: live voice waveform with languages cycling. Bars are updated via refs, not React state. */
function Wave({ active }) {
  const langs = ['English', 'हिन्दी', 'मराठी', 'தமிழ்', 'বাংলা', 'ગુજરાતી', 'తెలుగు', 'ಕನ್ನಡ'];
  const bars = 48;
  const rects = useRef([]);
  const label = useRef(null);
  useEffect(() => {
    const draw = (time) => {
      const t = time / 1000;
      for (let i = 0; i < bars; i++) {
        const env = Math.sin((i / bars) * Math.PI);
        const h = 8 + env * (40 + 60 * Math.abs(Math.sin(t * 3 + i * 0.45) * Math.cos(t * 1.7 + i * 0.2)));
        const r = rects.current[i];
        if (r) {
          r.setAttribute('y', (150 - h / 2).toFixed(1));
          r.setAttribute('height', h.toFixed(1));
        }
      }
      if (label.current) label.current.textContent = `“₹2 lakh to savings” · ${langs[Math.floor(t / 1.6) % langs.length]}`;
    };
    draw(1200);
    if (!active || prefersReducedMotion()) return;
    let raf;
    const loop = (now) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animated voice waveform cycling through Indian languages">
      {Array.from({ length: bars }).map((_, i) => {
        const env = Math.sin((i / bars) * Math.PI);
        return <rect key={i} ref={(el) => (rects.current[i] = el)} x={36 + i * 11.2} y="146" width="5" height="8" rx="2.5" className="v-fill" opacity={0.35 + env * 0.65} />;
      })}
      <text ref={label} x="300" y="262" textAnchor="middle" className="v-text" style={{ fill: 'var(--fg)', fontSize: 14 }} />
      <text x="300" y="44" textAnchor="middle" className="v-text" style={{ fill: 'var(--fg-3)' }}>● push-to-talk · voice activity detected</text>
    </svg>
  );
}

/* Segmentia: a scanline sweeps terrain and leaves a class mask. */
function Segment({ active }) {
  const cols = 20;
  const rows = 15;
  const step = useStepper(cols, 120, active);
  const cls = (x, y) => {
    const horizon = 5 + Math.sin(x * 0.5) * 1.2;
    if (y < horizon) return 0; // sky
    const trail = Math.abs(x - (10 + (y - 8) * 0.6)) < 2.2 + (y - 6) * 0.25;
    if (trail) return 3; // drivable trail
    if ((x * 7 + y * 3) % 11 < 3 && y > 8) return 2; // rocks
    return 1; // vegetation
  };
  const fills = ['var(--bg-3)', 'var(--fg-3)', 'var(--fg-2)', 'var(--fg)'];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a semantic segmentation mask sweeping across offroad terrain">
      {Array.from({ length: rows }).map((_, y) =>
        Array.from({ length: cols }).map((_, x) => (
          <rect
            key={`${x}-${y}`}
            x={x * 20 + 1}
            y={y * 20 + 1}
            width="18"
            height="18"
            rx="3"
            style={{ fill: x < step ? fills[cls(x, y)] : 'var(--line)', transition: 'fill 300ms' }}
          />
        )),
      )}
      {step < cols && <line x1={step * 20} x2={step * 20} y1="0" y2="300" className="v-stroke" strokeWidth="2" />}
    </svg>
  );
}

/* Falitric: 72-hour energy yield forecast. */
function Forecast() {
  const pts = Array.from({ length: 73 }, (_, h) => {
    const day = Math.max(0, Math.sin(((h % 24) - 6) / 12 * Math.PI));
    const cloud = 0.75 + 0.25 * Math.sin(h * 0.37);
    return [30 + (h / 72) * 340, 240 - day * cloud * 170];
  });
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${d} L370,240 L30,240 Z`;
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Line chart: forecast solar energy yield over the next 72 hours, peaking each midday">
      {[0, 24, 48, 72].map((h) => (
        <g key={h}>
          <line x1={30 + (h / 72) * 340} x2={30 + (h / 72) * 340} y1="50" y2="240" className="v-faint" strokeDasharray="2 4" />
          <text x={30 + (h / 72) * 340} y="262" textAnchor="middle" className="v-text">{h}h</text>
        </g>
      ))}
      <path d={area} style={{ fill: 'var(--line)' }} />
      <path d={d} fill="none" className="v-stroke draw" strokeWidth="2" pathLength="1000" />
      <text x="30" y="36" className="v-text" style={{ fill: 'var(--fg-3)' }}>GPT-Neo · weather → yield · illustrative</text>
    </svg>
  );
}

/* Quake model: evaluation metrics. */
function Metrics() {
  const m = [
    { k: 'Accuracy', v: 0.9998 },
    { k: 'F1', v: 0.9999 },
    { k: 'ROC-AUC', v: 1.0 },
  ];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="LightGBM evaluation: accuracy 0.9998, F1 0.9999, ROC-AUC 1.0">
      {m.map((r, i) => (
        <g key={r.k} transform={`translate(30 ${70 + i * 70})`}>
          <text className="v-text" y="-12">{r.k}</text>
          <text className="v-text" x="340" y="-12" textAnchor="end" style={{ fill: 'var(--fg)' }}>{r.v.toFixed(4)}</text>
          <rect width="340" height="10" rx="5" style={{ fill: 'var(--line)' }} />
          <rect width={340 * r.v} height="10" rx="5" className="v-fill row-fill" style={{ '--d': `${200 + i * 200}ms` }} />
        </g>
      ))}
    </svg>
  );
}

const MAP = { dag: Dag, speedup: Speedup, token: Token, wave: Wave, segment: Segment, forecast: Forecast, metrics: Metrics };

export default function Visual({ kind }) {
  const [ref, inView] = useInView({ once: false, threshold: 0.35 });
  const C = MAP[kind];
  return (
    <div ref={ref} className={inView ? 'in' : ''} style={{ position: 'absolute', inset: 0 }}>
      <C active={inView} />
    </div>
  );
}
