import { certifications, leadership, wins } from '../data/profile';
import SectionHead from './SectionHead';

export default function Recognition() {
  return (
    <section id="recognition" className="section page">
      <SectionHead index="06" eyebrow="Recognition & leadership" title="Seven wins." accent="Sixty-plus arenas.">
        National hackathon winner, finalist in 15+ events across 60+ hackathons and CTFs, and a builder of communities as well as code.
      </SectionHead>

      <div className="charts">
        <div className="panel glass c-7 reveal">
          <p className="eyebrow">Podiums</p>
          <ol className="podium" style={{ marginTop: 12 }}>
            {wins.map((w, i) => (
              <li key={w.title} style={{ display: 'grid', gridTemplateColumns: '32px 1fr auto', alignItems: 'baseline', gap: 12, padding: '16px 0', borderTop: i ? '1px solid var(--line)' : 'none' }}>
                <span className="mono faint tnum" style={{ fontSize: 12 }}>{String(i + 1).padStart(2, '0')}</span>
                <span className="display" style={{ fontSize: 'clamp(20px, 2.2vw, 26px)', fontWeight: 500, letterSpacing: '-0.025em' }}>{w.title}</span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--fg-2)', textAlign: 'right' }}>{w.result}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="c-5" style={{ display: 'grid', gap: 16 }}>
          {leadership.map((l, i) => (
            <div key={l.role} className="panel glass reveal" style={{ '--d': `${i * 90}ms`, display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'end' }}>
              <div>
                <p className="eyebrow">{l.org}</p>
                <p style={{ marginTop: 10, fontSize: 17, fontWeight: 500 }}>{l.role}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p className="display tnum" style={{ fontSize: 40, fontWeight: 500 }}>{l.metric}</p>
                <p className="mono faint" style={{ fontSize: 11, marginTop: 6 }}>{l.unit}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="panel glass c-12 reveal">
          <p className="eyebrow">Certifications</p>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '0 32px', marginTop: 12 }}>
            {certifications.map((c) => (
              <li key={c} style={{ padding: '14px 0', borderTop: '1px solid var(--line)', fontSize: 14.5, color: 'var(--fg-2)' }}>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
