import { useEffect, useRef, useState } from 'react';
import { THEMES } from '../hooks/useTheme';
import { profile } from '../data/profile';
import { prefersReducedMotion, setMotion } from '../hooks/useInView';
import { ArrowUpRight, Close, Contrast, Download, Menu } from './Icons';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'archive', label: 'Archive' },
  { id: 'experience', label: 'Experience' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ theme, setTheme }) {
  const [active, setActive] = useState('');
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef(null);
  const progress = useRef(null);

  // Active section, hide-on-scroll-down, and scroll progress.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.current?.style.setProperty('--p', max > 0 ? y / max : 0);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    // Sections without a nav link (stack, words) still clear the highlight.
    [...LINKS.map((l) => l.id), 'stack', 'words'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  // Close popovers on outside click / Escape.
  useEffect(() => {
    const onDown = (e) => {
      if (themeRef.current && !themeRef.current.contains(e.target)) setThemeOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setThemeOpen(false);
        setMenu(false);
      }
    };
    addEventListener('pointerdown', onDown);
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('pointerdown', onDown);
      removeEventListener('keydown', onKey);
    };
  }, []);

  const pick = (id, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTheme(id, r.left + r.width / 2, r.top + r.height / 2);
  };

  return (
    <>
      <div ref={progress} className="progress" aria-hidden="true" />
      <div className="nav-wrap">
        <nav className={`nav glass ${hidden && !menu && !themeOpen ? 'hidden-up' : ''}`} aria-label="Primary">
          <a href="#top" className="nav-link" style={{ color: 'var(--fg)', fontWeight: 600 }} aria-label="Sarthak Patil, back to top">
            <span className="display" style={{ fontSize: 17, letterSpacing: '-0.04em' }}>SP</span>
            <span className="serif faint" style={{ fontSize: 17, marginLeft: 2 }}>/</span>
          </a>
          <div className="nav-desktop" style={{ gap: 2 }}>
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={`nav-link ${active === l.id ? 'active' : ''}`} aria-current={active === l.id ? 'true' : undefined}>
                {l.label}
              </a>
            ))}
            <a href={profile.blog} target="_blank" rel="noreferrer" className="nav-link" style={{ gap: 2 }}>
              Writing <ArrowUpRight width={13} height={13} />
            </a>
          </div>

          <div ref={themeRef} style={{ position: 'relative' }}>
            <button
              className="icon-btn"
              aria-label="Change theme"
              aria-haspopup="menu"
              aria-expanded={themeOpen}
              title="Theme"
              onClick={() => setThemeOpen((v) => !v)}
            >
              <Contrast />
            </button>
            <div className={`theme-menu glass ${themeOpen ? 'open' : ''}`} role="menu" aria-label="Monochrome themes">
              <p className="eyebrow" style={{ padding: '8px 10px 6px' }}>Monochrome</p>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  role="menuitemradio"
                  aria-checked={theme === t.id}
                  className="theme-opt"
                  onClick={(e) => pick(t.id, e)}
                  tabIndex={themeOpen ? 0 : -1}
                >
                  <span className="swatch" style={{ '--a': t.a, '--b': t.b }} />
                  <span style={{ flex: 1 }}>{t.label}</span>
                  <span className="mono faint" style={{ fontSize: 11 }}>{t.note}</span>
                </button>
              ))}
              <div style={{ height: 1, background: 'var(--line)', margin: '6px 4px' }} />
              <button
                role="menuitemcheckbox"
                aria-checked={!prefersReducedMotion()}
                className="theme-opt"
                onClick={() => setMotion(prefersReducedMotion())}
                tabIndex={themeOpen ? 0 : -1}
              >
                <span className="motion-switch" aria-hidden="true"><i /></span>
                <span style={{ flex: 1 }}>Motion</span>
                <span className="mono faint" style={{ fontSize: 11 }}>{prefersReducedMotion() ? 'Off' : 'On'}</span>
              </button>
            </div>
          </div>

          <a href={profile.resume} download className="btn btn-solid nav-desktop" style={{ minHeight: 40, padding: '0 16px', fontSize: 14 }} data-magnetic>
            Résumé <Download width={16} height={16} />
          </a>
          <button
            className="icon-btn nav-mobile-only"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-sheet"
            onClick={() => setMenu((v) => !v)}
          >
            {menu ? <Close /> : <Menu />}
          </button>
        </nav>
      </div>

      <div id="mobile-sheet" className={`sheet glass nav-mobile-only ${menu ? 'open' : ''}`} aria-hidden={!menu}>
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
            {l.label}
            <span className="mono faint" style={{ fontSize: 12 }}>{active === l.id ? '●' : ''}</span>
          </a>
        ))}
        <a href={profile.blog} target="_blank" rel="noreferrer" tabIndex={menu ? 0 : -1}>
          Writing <ArrowUpRight />
        </a>
        <a href={profile.resume} download tabIndex={menu ? 0 : -1} style={{ background: 'var(--fg)', color: 'var(--bg)', marginTop: 8 }}>
          Download résumé <Download />
        </a>
      </div>
    </>
  );
}
