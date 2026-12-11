import { experience, research } from '../data/profile';
import SectionHead from './SectionHead';
import { ArrowUpRight } from './Icons';

function DeployMetric({ m }) {
  return (
    <div className="glass" style={{ borderRadius: 20, padding: 18, alignSelf: 'start' }} data-inview>
      <p className="eyebrow">{m.label}</p>
      <div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
        {[{ k: 'Before', v: m.from }, { k: 'After', v: m.to }].map((r, i) => (
          <div key={r.k}>
            <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span className="faint">{r.k}</span>
              <span className="tnum">{i ? '10–15' : `~${r.v}`} {m.unit}</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ '--v': r.v / m.from, '--d': `${i * 300}ms`, opacity: i ? 1 : 0.4 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section page">
      <SectionHead index="03" eyebrow="Experience" title="Where I've" accent="led & engineered." />
      <div className="timeline">
        <div className="tl-progress" aria-hidden="true"><i /></div>
        {experience.map((e, i) => (
          <article key={e.org} className="tl-item reveal" style={{ '--d': `${i * 60}ms` }}>
            <div>
              <p className="mono faint tnum" style={{ fontSize: 12.5 }}>{e.period}</p>
              <p style={{ marginTop: 8, fontSize: 15, fontWeight: 500 }}>
                {e.href ? (
                  <a href={e.href} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {e.org} <ArrowUpRight width={14} height={14} />
                  </a>
                ) : (
                  e.org
                )}
              </p>
            </div>
            <div>
              <h3 className="tl-role">{e.role}</h3>
              <ul className="tl-points">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            {e.metric ? <DeployMetric m={e.metric} /> : <div className="hidden min-[900px]:block" />}
          </article>
        ))}
      </div>

      <div style={{ display: 'grid', gap: 16, marginTop: 48 }} className="min-[768px]:!grid-cols-2">
        {research.map((r, i) => (
          <div key={r.org} className="glass reveal" style={{ '--d': `${i * 90}ms`, borderRadius: 'var(--r-lg)', padding: 28 }}>
            <p className="eyebrow">Research · Present</p>
            <h3 className="display" style={{ fontSize: 28, marginTop: 14, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              {r.org}
            </h3>
            <p className="faint" style={{ marginTop: 4, fontSize: 14 }}>{r.role}</p>
            <p className="muted" style={{ marginTop: 14, fontSize: 15, lineHeight: 1.6 }}>{r.note}</p>
            {r.href && (
              <a href={r.href} target="_blank" rel="noreferrer" className="mono" style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginTop: 16, fontSize: 12.5, minHeight: 44 }}>
                {r.href.replace('https://', '')} <ArrowUpRight width={14} height={14} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
