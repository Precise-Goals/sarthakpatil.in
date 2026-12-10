import { useMemo, useState } from 'react';
import { archive, archiveFilters, recentlyActive, github } from '../data/profile';
import SectionHead from './SectionHead';
import { ArrowUpRight, Fork, Star } from './Icons';

export default function Archive() {
  const [filter, setFilter] = useState('All');
  const [nonce, setNonce] = useState(0);
  const counts = useMemo(
    () => Object.fromEntries(archiveFilters.map((f) => [f, f === 'All' ? archive.length : archive.filter((a) => a.tags.includes(f)).length])),
    [],
  );
  const rows = filter === 'All' ? archive : archive.filter((a) => a.tags.includes(filter));

  return (
    <section id="archive" className="section page">
      <SectionHead index="02" eyebrow="Project archive" title="The long" accent="tail of the work.">
        {github.snapshot.repos} public repositories since 2023. Here are the ones worth opening, filterable by domain.
      </SectionHead>

      <div className="filters reveal" role="group" aria-label="Filter projects by domain">
        {archiveFilters.map((f) => (
          <button
            key={f}
            className="filter"
            aria-pressed={filter === f}
            onClick={() => {
              setFilter(f);
              setNonce((n) => n + 1);
            }}
          >
            {f}
            <span className="count">{counts[f]}</span>
          </button>
        ))}
      </div>

      <div role="list" aria-live="polite" key={nonce}>
        {rows.map((r, i) => (
          <a
            key={r.name}
            href={r.href}
            target="_blank"
            rel="noreferrer"
            role="listitem"
            className="row enter"
            style={{ '--d': `${Math.min(i, 10) * 35}ms` }}
            data-cursor="View"
          >
            <span className="mono faint tnum hidden min-[900px]:block" style={{ fontSize: 12 }}>{r.year}</span>
            <span className="row-name">{r.name}</span>
            <span className="row-desc">{r.desc}</span>
            <span className="mono faint hidden min-[900px]:block" style={{ fontSize: 12 }}>{r.lang}</span>
            <span className="mono faint tnum hidden min-[900px]:flex" style={{ fontSize: 12, gap: 10, alignItems: 'center' }}>
              {r.stars ? (<><Star width={13} height={13} /> {r.stars}</>) : null}
              {r.forks ? (<><Fork width={13} height={13} /> {r.forks}</>) : null}
            </span>
            <ArrowUpRight className="row-arrow" style={{ gridRow: 1, gridColumn: -2 }} />
          </a>
        ))}
        <div style={{ borderTop: '1px solid var(--line)' }} />
      </div>

      <p className="mono faint reveal" style={{ marginTop: 28, fontSize: 12.5, display: 'flex', flexWrap: 'wrap', gap: '6px 14px', alignItems: 'center' }}>
        <span className="live-dot" aria-hidden="true" /> Recently active on GitHub:
        {recentlyActive.map((n) => (
          <a key={n} href={`https://github.com/${github.user}?tab=repositories&q=${n}`} target="_blank" rel="noreferrer" style={{ color: 'var(--fg)' }}>
            {n}
          </a>
        ))}
        <a href={`https://github.com/${github.user}?tab=repositories`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', textUnderlineOffset: 4 }}>
          All {github.snapshot.repos} repositories →
        </a>
      </p>
    </section>
  );
}
