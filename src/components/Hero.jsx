import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { prefersReducedMotion } from '../hooks/useInView';
import avatar from '../assets/avatar.png';
import { ArrowRight, Download } from './Icons';

/** Dot matrix that parts around the pointer like liquid and settles back with a spring. */
function DotField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots = [];
    let raf = 0;
    let running = true;
    let t = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const build = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 640 ? 22 : w > 1600 ? 32 : 28;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const color = () => getComputedStyle(document.documentElement).getPropertyValue('--dot').trim() || '255,255,255';
    let rgb = color();
    const themeObs = new MutationObserver(() => (rgb = color()));
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    let lastMove = 0;
    let tick = 0;
    const frame = () => {
      // Idle (no pointer for 1.5s): only the slow swell is moving, so draw every other frame.
      tick++;
      if (!reduced && performance.now() - lastMove > 1500 && tick % 2) {
        if (running) raf = requestAnimationFrame(frame);
        return;
      }
      t += 0.012;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${rgb})`;
      const R = Math.min(220, w * 0.28);
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        let near = 0;
        const dist = dx > -R && dx < R && dy > -R && dy < R ? Math.hypot(dx, dy) : R;
        if (dist < R) {
          near = 1 - dist / R;
          const f = near * near * 5;
          d.vx += (dx / (dist || 1)) * f;
          d.vy += (dy / (dist || 1)) * f;
        }
        // Slow ambient swell keeps the field alive without the pointer.
        const swell = reduced ? 0 : Math.sin(d.ox * 0.008 + t) * Math.cos(d.oy * 0.01 + t * 0.8) * 3;
        d.vx += (d.ox - d.x) * 0.06;
        d.vy += (d.oy + swell - d.y) * 0.06;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;
        const disp = Math.min(Math.hypot(d.x - d.ox, d.y - d.oy) / 30, 1);
        const a = 0.16 + near * 0.6 + disp * 0.2;
        const s = 1.6 + near * 3;
        ctx.globalAlpha = a;
        ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
      }
      if (running && !reduced) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      lastMove = performance.now();
      if (reduced) frame();
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    const vis = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(frame);
    });

    build();
    frame();
    vis.observe(canvas);
    const ro = new ResizeObserver(() => {
      build();
      if (reduced) frame();
    });
    ro.observe(canvas);
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      vis.disconnect();
      ro.disconnect();
      themeObs.disconnect();
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}

/** A liquid-glass lens floating over the dot field; it leans toward the pointer and refracts what's beneath. */
function Lens() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !matchMedia('(hover: hover)').matches) return;
    const tgt = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      cur.x += (tgt.x - cur.x) * 0.06;
      cur.y += (tgt.y - cur.y) * 0.06;
      el.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(${(cur.x * 0.05).toFixed(2)}deg)`;
      raf = Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) return;
      tgt.x = (e.clientX - (r.left + r.width / 2 - cur.x)) * 0.08;
      tgt.y = (e.clientY - (r.top + r.height / 2 - cur.y)) * 0.08;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="hero-lens-wrap" aria-hidden="true">
      <div ref={ref} className="hero-lens glass">
        <span className="mono">PUNE · 18.52°N</span>
      </div>
    </div>
  );
}

/** Glass fact widgets orbiting the lens; each drifts at its own scroll depth (data-speed) and bobs gently. */
const FLOATERS = [
  { v: '7×', l: 'national hackathon wins', c: 'var(--c-orange)', pos: { right: '23%', top: '13%' }, speed: 0.22 },
  { v: '1.6×', l: 'OpenVINO inference', c: 'var(--c-blue)', pos: { right: '5%', top: '20%' }, speed: 0.42 },
  { v: 'O(V+E)', l: 'recovery planning', c: 'var(--c-pink)', pos: { right: '27%', top: '56%' }, speed: 0.55 },
  { v: '22+', l: 'languages, by voice', c: 'var(--c-orange)', pos: { right: '6%', top: '60%' }, speed: 0.3 },
];
function Floaters() {
  return (
    <div className="floaters" aria-hidden="true">
      {FLOATERS.map((f, i) => (
        <div key={f.v} className="floater-wrap" data-speed={f.speed} style={f.pos}>
          <div className="floater glass" style={{ '--c': f.c, '--i': i }}>
            <i className="floater-dot" />
            <b className="tnum">{f.v}</b>
            <span>{f.l}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="role-ticker" aria-live="off">
      {profile.roles.map((r, k) => {
        const off = k === i ? 0 : k === (i - 1 + profile.roles.length) % profile.roles.length ? -110 : 110;
        return (
          <span key={r} style={{ transform: `translateY(${off}%)`, opacity: k === i ? 1 : 0 }} aria-hidden={k !== i}>
            {r}
          </span>
        );
      })}
    </span>
  );
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  // Start the hero choreography as the preloader curtain lifts.
  useEffect(() => {
    if (window.__appReady) {
      const id = requestAnimationFrame(() => setLoaded(true));
      return () => cancelAnimationFrame(id);
    }
    const go = () => setLoaded(true);
    addEventListener('app:ready', go, { once: true });
    return () => removeEventListener('app:ready', go);
  }, []);
  const [first, last] = profile.name.split(' ');


  return (
    <header id="top" className={`hero ${loaded ? 'is-in' : ''}`}>
      <div className="hero-bg">
        <DotField />
        <div className="hero-vignette" />
      </div>
      <Lens />
      <Floaters />
      <div className={`page ${loaded ? 'in' : ''}`} style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
        <div className="glass reveal" style={{ '--d': '200ms', display: 'inline-flex', alignItems: 'center', gap: 14, padding: '8px 18px 8px 8px', borderRadius: 999, marginBottom: 'clamp(28px, 5vw, 48px)', pointerEvents: 'auto' }}>
          <img src={avatar} alt="Portrait of Sarthak Patil" className="avatar" width="56" height="56" style={{ width: 40, height: 40 }} />
          <span style={{ display: 'grid', gap: 2 }}>
            <span style={{ fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="live-dot" aria-hidden="true" /> {profile.status}
            </span>
            <span className="mono faint" style={{ fontSize: 11.5 }}>{profile.location} · {profile.handle}</span>
          </span>
        </div>

        <h1 className="display hero-name" aria-label={profile.name}>
          <span className="mask-line"><span style={{ '--d': '80ms' }}>{first}</span></span>
          <span className="mask-line">
            <span style={{ '--d': '200ms' }}>
              {last}<span className="serif grad-text" style={{ fontWeight: 400 }}>.</span>
            </span>
          </span>
        </h1>

        <div style={{ display: 'grid', gap: 32, marginTop: 'clamp(28px, 4vw, 48px)', gridTemplateColumns: 'minmax(0,1fr)', alignItems: 'end' }} className="md:!grid-cols-[1fr_auto]">
          <div className="reveal" style={{ '--d': '420ms', maxWidth: 620 }}>
            <p className="display" style={{ fontSize: 'clamp(22px, 2.6vw, 34px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
              <RoleTicker />
              <span className="sr-only">{profile.roles.join(', ')}</span>
            </p>
            <p className="muted" style={{ marginTop: 14, fontSize: 17, lineHeight: 1.6 }}>{profile.intro}</p>
          </div>
          <div className="reveal" style={{ '--d': '560ms', display: 'flex', flexWrap: 'wrap', gap: 10, pointerEvents: 'auto' }}>
            <a href="#work" className="btn btn-solid" data-magnetic>
              See selected work <ArrowRight className="arrow" />
            </a>
            <a href={profile.resume} download className="btn btn-ghost glass" data-magnetic>
              Résumé <Download />
            </a>
          </div>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true" style={{ position: 'absolute', left: '50%', bottom: 18 }} />
    </header>
  );
}
