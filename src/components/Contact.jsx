import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { ArrowUpRight, Copy, Download } from './Icons';

function LocalTime() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-IN', { timeZone: profile.timezone, hour: '2-digit', minute: '2-digit', hour12: false });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tnum">{t} IST</span>;
}

export default function Contact() {
  const [toast, setToast] = useState(false);
  const timer = useRef(0);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="section page" style={{ paddingBottom: 40 }}>
      <p className="eyebrow reveal"><span style={{ color: 'var(--fg)' }}>08</span> — Contact</p>
      <h2 className="display contact-title" style={{ marginTop: 28 }}>
        <span className="mask-line"><span>Let's build</span></span>
        <span className="mask-line"><span className="serif grad-text" style={{ '--d': '120ms' }}>something precise.</span></span>
      </h2>

      <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 48 }}>
        <a href={`mailto:${profile.email}`} className="btn btn-solid" data-magnetic style={{ minHeight: 56, padding: '0 26px', fontSize: 16 }}>
          {profile.email} <ArrowUpRight className="arrow" />
        </a>
        <button className="btn btn-ghost glass" onClick={copy} data-magnetic style={{ minHeight: 56 }} aria-label="Copy email address">
          <Copy /> Copy email
        </button>
        <a href={profile.resume} download className="btn btn-ghost glass" data-magnetic style={{ minHeight: 56 }}>
          <Download /> Résumé (PDF)
        </a>
      </div>

      <div className="reveal" style={{ display: 'grid', gap: 32, marginTop: 'clamp(80px, 12vw, 140px)', paddingTop: 28, borderTop: '1px solid var(--line)', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))' }}>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul style={{ marginTop: 10 }}>
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 36, fontSize: 15 }}>
                  {l.label} <ArrowUpRight width={14} height={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Based in</p>
          <p style={{ marginTop: 18, fontSize: 15 }}>{profile.location}</p>
          <p className="mono faint" style={{ marginTop: 6, fontSize: 12.5 }}>Local time · <LocalTime /></p>
        </div>
        <div>
          <p className="eyebrow">Colophon</p>
          <p className="muted" style={{ marginTop: 18, fontSize: 14, lineHeight: 1.6 }}>
            Designed and built by {profile.name} in React. Inter Tight, Instrument Serif and JetBrains Mono. Four monochrome themes, lit by orange, hot pink and neon blue.
          </p>
        </div>
      </div>

      <div className="mono faint" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginTop: 56, fontSize: 12 }}>
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <a href="#top" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>Back to top ↑</a>
      </div>

      <div className={`toast glass ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        {toast ? 'Email copied to clipboard' : ''}
      </div>
    </footer>
  );
}
