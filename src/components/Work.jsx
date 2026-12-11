import { featured } from '../data/profile';
import { prefersReducedMotion } from '../hooks/useInView';
import SectionHead from './SectionHead';
import Visual from './Visuals';
import { ArrowUpRight } from './Icons';

function tilt(e) {
  if (prefersReducedMotion() || !matchMedia('(hover: hover)').matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(1200px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateZ(0)`;
}
const untilt = (e) => (e.currentTarget.style.transform = '');

const ACCENTS = ['var(--c-blue)', 'var(--c-orange)', 'var(--c-pink)'];

function Card({ p, i }) {
  return (
    <article className={`span-${p.span}`} style={{ '--accent': ACCENTS[i % 3] }}>
      <div className="card glass" onPointerMove={tilt} onPointerLeave={untilt}>
        <div className="card-visual">
          <Visual kind={p.visual} />
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>{p.kicker}</p>
              <h3 className="card-title">{p.title}</h3>
            </div>
            <a href={p.href} target="_blank" rel="noreferrer" className="icon-btn glass" aria-label={`${p.title} on GitHub`} data-cursor="Open" style={{ flexShrink: 0 }}>
              <ArrowUpRight />
            </a>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px 12px', paddingBottom: 14, borderBottom: '1px solid var(--line)' }}>
            <p className="mono" style={{ fontSize: 12, color: 'var(--fg)' }}><span style={{ color: 'var(--accent)' }}>✦</span> {p.award}</p>
            <p style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
              <b className="display tnum" style={{ fontSize: 22, fontWeight: 600 }}>{p.metric.value}</b>
              <span className="mono faint" style={{ fontSize: 11, marginLeft: 8 }}>{p.metric.label}</span>
            </p>
          </div>
          <ul>
            {p.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto', paddingTop: 6 }}>
            {p.stack.map((s) => (
              <span key={s} className="chip">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section page">
      <SectionHead index="01" eyebrow="Selected work" title="Systems that" accent="recover, reason & ship.">
        Seven builds across infrastructure, agents, Web3 and applied ML, each with a working mechanism you can watch. Most were built under hackathon clocks and then hardened.
      </SectionHead>
      <div className="bento">
        {featured.map((p, i) => (
          <Card key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
