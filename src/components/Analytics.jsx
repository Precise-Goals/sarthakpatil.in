import { useEffect, useMemo, useRef, useState } from 'react';
import { github } from '../data/profile';
import SectionHead from './SectionHead';
import { ArrowUpRight } from './Icons';

/* Shared hover tooltip, positioned in viewport coords. */
function useTooltip() {
  const ref = useRef(null);
  const show = (e, html) => {
    const el = ref.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.innerHTML = html;
    el.style.left = `${r.left + r.width / 2}px`;
    el.style.top = `${r.top}px`;
    el.classList.add('show');
  };
  const hide = () => ref.current?.classList.remove('show');
  const node = <div ref={ref} className="tooltip glass" role="tooltip" />;
  return { show, hide, node };
}

const fmtDate = (s) => new Date(`${s}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/* Live contribution calendar (public proxy of GitHub's calendar), with a graceful fallback. */
function Heatmap({ tip }) {
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${github.user}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => setState({ status: 'ok', days: d.contributions, total: d.total?.lastYear }))
      .catch((err) => {
        if (err?.name !== 'AbortError') setState({ status: 'error' });
      });
    return () => ctrl.abort();
  }, []);

  const view = useMemo(() => {
    if (state.status !== 'ok') return null;
    const days = state.days;
    const pad = new Date(`${days[0].date}T00:00:00`).getDay();
    const cells = [...Array(pad).fill(null), ...days];
    const weeks = Math.ceil(cells.length / 7);
    const months = [];
    let lastM = -1;
    for (let w = 0; w < weeks; w++) {
      const d = cells[w * 7] || cells[w * 7 + 6];
      if (!d) continue;
      const m = new Date(`${d.date}T00:00:00`).getMonth();
      if (m !== lastM) {
        months.push({ w, label: new Date(`${d.date}T00:00:00`).toLocaleString('en', { month: 'short' }) });
        lastM = m;
      }
    }
    let best = days[0];
    let streak = 0;
    let longest = 0;
    for (const d of days) {
      if (d.count > best.count) best = d;
      streak = d.count ? streak + 1 : 0;
      longest = Math.max(longest, streak);
    }
    const active = days.filter((d) => d.count).length;
    return { cells, weeks, months, best, longest, active };
  }, [state]);

  const size = 13;
  const gap = 3;

  return (
    <div className="panel glass c-12 reveal">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'end', marginBottom: 24 }}>
        <div>
          <p className="eyebrow">Contribution activity · last 12 months</p>
          <p className="display tnum" style={{ fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 500, marginTop: 10 }}>
            {state.status === 'ok' ? state.total?.toLocaleString('en-IN') : `${(github.snapshot.contributions / 1000).toFixed(1)}K`}
            <span className="faint" style={{ fontSize: '0.4em', letterSpacing: '-0.02em', marginLeft: 10 }}>contributions</span>
          </p>
        </div>
        {view && (
          <dl className="mono" style={{ display: 'flex', gap: 28, fontSize: 12 }}>
            {[
              ['Active days', view.active],
              ['Longest streak', `${view.longest}d`],
              ['Peak day', view.best.count],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="faint">{k}</dt>
                <dd className="tnum" style={{ fontSize: 18, marginTop: 4, color: 'var(--fg)' }}>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {state.status === 'loading' && <div className="skeleton" style={{ width: '100%', aspectRatio: `${53 * (size + gap)} / ${7 * (size + gap) + 18}`, minHeight: 110, marginBottom: 6 }} aria-label="Loading contribution calendar" />}
      {state.status === 'error' && (
        <p className="muted" style={{ fontSize: 14, padding: '28px 0' }}>
          The live calendar couldn't load just now. The snapshot shows {github.snapshot.activeDays} active days and {github.snapshot.weeklyAvg} contributions a week.{' '}
          <a href={`https://github.com/${github.user}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>See it on GitHub</a>
        </p>
      )}
      {view && (
        <div className="heat-scroll" data-lenis-prevent ref={(el) => el && (el.scrollLeft = el.scrollWidth)}>
          <svg
            viewBox={`0 0 ${view.weeks * (size + gap)} ${7 * (size + gap) + 18}`}
            style={{ width: '100%', minWidth: 720, display: 'block' }}
            role="img" aria-label={`Contribution calendar: ${state.total} contributions in the last year`}>
            {view.months.map((m) => (
              <text key={`${m.w}-${m.label}`} x={m.w * (size + gap)} y="10" className="v-text" style={{ fontSize: 10 }}>{m.label}</text>
            ))}
            {view.cells.map((d, i) =>
              d ? (
                <rect
                  key={d.date}
                  className="heat-cell"
                  x={Math.floor(i / 7) * (size + gap)}
                  y={(i % 7) * (size + gap) + 18}
                  width={size}
                  height={size}
                  rx="3"
                  style={{ fill: `var(--heat-${d.level})` }}
                  onPointerEnter={(e) => tip.show(e, `<b class="tnum">${d.count}</b> <span class="faint">contribution${d.count === 1 ? '' : 's'} · ${fmtDate(d.date)}</span>`)}
                  onPointerLeave={tip.hide}
                />
              ) : null,
            )}
          </svg>
        </div>
      )}
      <div className="mono faint" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6, fontSize: 11, marginTop: 12 }}>
        Less {[0, 1, 2, 3, 4].map((l) => <span key={l} style={{ width: 11, height: 11, borderRadius: 3, background: `var(--heat-${l})` }} />)} More
      </div>
    </div>
  );
}

function Languages() {
  return (
    <div className="panel glass c-7 reveal" data-inview>
      <p className="eyebrow">Language mix · by code volume</p>
      {/* Stacked overview bar with 2px surface gaps between segments. */}
      <div style={{ display: 'flex', gap: 2, height: 14, margin: '22px 0 26px', borderRadius: 999, overflow: 'hidden' }} aria-hidden="true">
        {github.languages.map((l, i) => (
          <span key={l.name} style={{ flex: l.pct, background: 'var(--fg)', opacity: 1 - i * 0.11 }} />
        ))}
      </div>
      <div style={{ display: 'grid', gap: 14 }}>
        {github.languages.map((l, i) => (
          <div key={l.name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
              <span>{l.name}</span>
              <span className="mono faint tnum" style={{ fontSize: 12 }}>{l.pct.toFixed(1)}%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ '--v': l.pct / github.languages[0].pct, '--d': `${i * 70}ms` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReposPerYear({ tip }) {
  const max = Math.max(...github.reposPerYear.map((r) => r.count));
  const H = 200;
  return (
    <div className="panel glass c-5 reveal" data-inview style={{ '--d': '100ms' }}>
      <p className="eyebrow">Repositories created per year</p>
      <svg viewBox="0 0 320 260" style={{ width: '100%', marginTop: 20 }} role="img" aria-label={github.reposPerYear.map((r) => `${r.year}: ${r.count}`).join(', ')}>
        {[0, 0.5, 1].map((g) => (
          <line key={g} x1="0" x2="320" y1={220 - g * H} y2={220 - g * H} className="v-faint" strokeDasharray={g ? '2 4' : undefined} />
        ))}
        {github.reposPerYear.map((r, i) => {
          const h = (r.count / max) * H;
          const x = 18 + i * 78;
          return (
            <g key={r.year} onPointerEnter={(e) => tip.show(e, `<b class="tnum">${r.count}</b> <span class="faint">repositories in ${r.year}</span>`)} onPointerLeave={tip.hide}>
              <rect x={x - 8} y="10" width="66" height="214" fill="transparent" />
              <path
                className="col-fill v-fill"
                d={`M${x},220 V${224 - h} q0,-4 4,-4 h42 q4,0 4,4 V220 Z`}
                style={{ '--d': `${i * 120}ms`, opacity: i === github.reposPerYear.length - 1 ? 1 : 0.55 }}
              />
              <text x={x + 25} y={212 - h} textAnchor="middle" className="v-text tnum" style={{ fill: 'var(--fg)' }}>{r.count}</text>
              <text x={x + 25} y="242" textAnchor="middle" className="v-text">{r.year}</text>
            </g>
          );
        })}
      </svg>
      <p className="muted" style={{ fontSize: 14, marginTop: 8 }}>Output roughly <b style={{ color: 'var(--fg)' }}>3.9×</b> from 2024 to 2026.</p>
    </div>
  );
}

function StarsForks({ tip }) {
  const max = Math.max(...github.topRepos.flatMap((r) => [r.stars, r.forks]));
  const scale = (v) => Math.sqrt(v / max); // sqrt keeps small star counts visible next to 44 forks
  return (
    <div className="panel glass c-12 reveal" data-inview>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
        <p className="eyebrow">Top repositories · stars & forks</p>
        <div className="mono" style={{ display: 'flex', gap: 16, fontSize: 12 }} aria-label="Legend">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><i style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--fg)' }} /> Stars</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <i style={{ width: 10, height: 10, borderRadius: 3, background: 'repeating-linear-gradient(45deg, var(--fg-3) 0 2px, transparent 2px 4px)', boxShadow: 'inset 0 0 0 1px var(--fg-3)' }} /> Forks
          </span>
          <span className="faint">√ scale</span>
        </div>
      </div>
      <div style={{ display: 'grid', gap: 18, marginTop: 24 }} className="min-[900px]:!grid-cols-2 min-[900px]:!gap-x-12">
        {github.topRepos.map((r, i) => (
          <div key={r.name} onPointerEnter={(e) => tip.show(e, `<b>${r.name}</b> <span class="faint">· ${r.stars} stars · ${r.forks} forks</span>`)} onPointerLeave={tip.hide}>
            <p style={{ fontSize: 14, marginBottom: 8 }}>{r.name}</p>
            {[{ v: r.stars, k: 'stars' }, { v: r.forks, k: 'forks' }].map((b, j) => (
              <div key={b.k} style={{ display: 'grid', gridTemplateColumns: '1fr 36px', alignItems: 'center', gap: 10, marginTop: j ? 4 : 0 }}>
                <div className="bar-track" style={{ height: 6 }}>
                  <div
                    className="bar-fill"
                    style={{
                      '--v': b.v ? scale(b.v) : 0,
                      '--d': `${i * 80 + j * 120}ms`,
                      background: j ? 'repeating-linear-gradient(45deg, var(--fg-3) 0 2px, transparent 2px 4px)' : undefined,
                      boxShadow: j ? 'inset 0 0 0 1px var(--fg-3)' : undefined,
                    }}
                  />
                </div>
                <span className="mono tnum faint" style={{ fontSize: 11.5, textAlign: 'right' }}>{b.v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function LiveCounts() {
  const [d, setD] = useState(null);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${github.user}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j && setD(j))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  const items = [
    ['Repositories', d?.public_repos ?? github.snapshot.repos],
    ['Followers', d?.followers ?? github.snapshot.followers],
    ['Stars earned', github.snapshot.stars],
    ['Forks', github.snapshot.forks],
  ];
  return (
    <div className="stats reveal" style={{ marginBottom: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
      {items.map(([k, v]) => (
        <div key={k} className="stat">
          <div className="stat-value tnum">{v}</div>
          <p className="mono faint" style={{ marginTop: 10, fontSize: 11.5 }}>{k}{d && (k === 'Repositories' || k === 'Followers') ? ' · live' : ''}</p>
        </div>
      ))}
    </div>
  );
}

export default function Analytics() {
  const tip = useTooltip();
  return (
    <section id="analytics" className="section page">
      <SectionHead index="04" eyebrow="Proof of work" title="Open source," accent="by the numbers.">
        Pulled live from GitHub where possible, with a December 2026 snapshot as the fallback. Hover any mark for exact values.
      </SectionHead>
      <LiveCounts />
      <div className="charts">
        <Heatmap tip={tip} />
        <Languages />
        <ReposPerYear tip={tip} />
        <StarsForks tip={tip} />
      </div>
      <a href={`https://github.com/${github.user}`} target="_blank" rel="noreferrer" className="btn btn-ghost reveal" style={{ marginTop: 24 }} data-magnetic>
        github.com/{github.user} <ArrowUpRight />
      </a>
      {tip.node}
    </section>
  );
}
