import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useInView';

/**
 * Interactive ambient background: three soft monochrome light pools behind all content.
 * Each drifts slowly and follows the pointer at its own depth; scroll adds gentle parallax.
 * Transform-only, one rAF loop, paused when the tab is hidden.
 */
const BLOBS = [
  { rgb: 'var(--c-orange-rgb)', size: 62, x: 0.78, y: 0.18, depth: 0.09, drift: 0.00023, amp: 70, alpha: 1 },
  { rgb: 'var(--c-pink-rgb)', size: 48, x: 0.12, y: 0.62, depth: -0.06, drift: 0.00017, amp: 90, alpha: 0.8 },
  { rgb: 'var(--c-blue-rgb)', size: 52, x: 0.55, y: 0.95, depth: 0.04, drift: 0.00029, amp: 60, alpha: 0.6 },
];

export default function Ambient() {
  const refs = useRef([]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ptr = { x: innerWidth / 2, y: innerHeight / 2 };
    const cur = BLOBS.map(() => ({ x: 0, y: 0 }));
    let raf = 0;

    const place = (time) => {
      const sy = scrollY;
      BLOBS.forEach((b, i) => {
        const tx = (ptr.x - innerWidth / 2) * b.depth + (reduced ? 0 : Math.sin(time * b.drift + i * 2) * b.amp);
        const ty = (ptr.y - innerHeight / 2) * b.depth + (reduced ? 0 : Math.cos(time * b.drift * 1.3 + i) * b.amp) - sy * b.depth * 0.6;
        cur[i].x += (tx - cur[i].x) * 0.05;
        cur[i].y += (ty - cur[i].y) * 0.05;
        const el = refs.current[i];
        if (el) el.style.transform = `translate3d(${cur[i].x.toFixed(1)}px, ${cur[i].y.toFixed(1)}px, 0)`;
      });
    };
    const loop = (t) => {
      place(t);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      ptr.x = e.clientX;
      ptr.y = e.clientY;
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(loop);
    };

    place(0);
    if (!reduced) raf = requestAnimationFrame(loop);
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      {BLOBS.map((b, i) => (
        <span
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className="ambient-blob"
          style={{ width: `${b.size}vmax`, height: `${b.size}vmax`, left: `calc(${b.x * 100}% - ${b.size / 2}vmax)`, top: `calc(${b.y * 100}% - ${b.size / 2}vmax)`, opacity: b.alpha, '--rgb': b.rgb }}
        />
      ))}
    </div>
  );
}
