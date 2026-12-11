import { skills } from '../data/profile';
import SectionHead from './SectionHead';

function Marquee({ items, dir = 'normal', dur = '50s' }) {
  return (
    <div className="marquee" data-skew aria-hidden="true">
      {[0, 1].map((k) => (
        <div key={k} className="marquee-track" style={{ '--dir': dir, '--dur': dur }}>
          {items.map((s) => (
            <span key={s} className="marquee-item">
              {s}
              <span className="serif" style={{ marginLeft: 56, opacity: 0.4 }}>✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Stack() {
  const all = skills.flatMap((s) => s.items);
  const half = Math.ceil(all.length / 2);
  return (
    <section id="stack" className="section" style={{ paddingBottom: 0 }}>
      <div className="page">
        <SectionHead index="05" eyebrow="Toolkit" title="Fluent across" accent="the whole stack." />
      </div>
      <div style={{ display: 'grid', gap: 8 }}>
        <Marquee items={all.slice(0, half)} />
        <Marquee items={all.slice(half)} dir="reverse" dur="58s" />
      </div>
      <div className="page" style={{ marginTop: 72 }}>
        <div style={{ display: 'grid', gap: 0, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', borderTop: '1px solid var(--line)' }}>
          {skills.map((g, i) => (
            <div key={g.group} className="reveal" style={{ '--d': `${(i % 3) * 70}ms`, padding: '28px 24px 28px 0', borderBottom: '1px solid var(--line)' }}>
              <p className="eyebrow" style={{ marginBottom: 14 }}>{g.group}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {g.items.map((s) => (
                  <span key={s} className="chip" style={{ color: 'var(--fg)' }}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
