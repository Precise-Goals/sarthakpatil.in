import { useEffect, useState } from 'react';
import { stats } from '../data/profile';
import { prefersReducedMotion, useInView } from '../hooks/useInView';

function Counter({ value, decimals = 0, prefix = '', suffix = '', start }) {
  const [n, setN] = useState(() => (prefersReducedMotion() ? value : 0));
  useEffect(() => {
    if (!start || prefersReducedMotion()) return;
    let raf;
    const t0 = performance.now();
    const dur = 1600;
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  const shown = decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN');
  return (
    <span className="tnum">
      {prefix}
      {shown}
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section aria-label="At a glance" className="page" style={{ paddingTop: 24 }}>
      <div ref={ref} className="stats">
        {stats.map((s, i) => (
          <div key={s.label} className="stat" style={{ '--c': ['var(--c-orange)', 'var(--c-pink)', 'var(--c-blue)'][i % 3] }}>
            <div className="stat-value">
              <Counter {...s} start={inView} />
            </div>
            <p style={{ marginTop: 12, fontSize: 14, fontWeight: 500 }}>{s.label}</p>
            <p className="mono faint" style={{ marginTop: 4, fontSize: 11.5 }}>{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
