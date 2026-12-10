import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../hooks/useInView';

/**
 * Liquid cursor: a precise dot plus a glass blob that trails, stretches along its
 * velocity, swells over interactive elements and shows a label on [data-cursor].
 * Also drives magnetic pull on [data-magnetic]. Fine pointers only.
 */
export default function Cursor() {
  const dot = useRef(null);
  const blob = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    const reduced = prefersReducedMotion();
    document.documentElement.classList.add('has-cursor');

    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const cur = { x: pos.x, y: pos.y };
    let vx = 0;
    let vy = 0;
    let raf = 0;
    let visible = false;
    let magnet = null;

    const setVisible = (v) => {
      visible = v;
      dot.current.style.opacity = v ? 1 : 0;
      blob.current.style.opacity = v ? 1 : 0;
    };
    setVisible(false);

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) {
        cur.x = pos.x;
        cur.y = pos.y;
        setVisible(true);
      }
      dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      wake();

      const target = e.target.closest?.('a, button, [data-cursor], input, label, [role="button"]');
      const text = target?.getAttribute('data-cursor');
      blob.current.dataset.state = text ? 'label' : target ? 'hover' : '';
      label.current.textContent = text || '';

      // Magnetic pull
      const m = e.target.closest?.('[data-magnetic]');
      if (magnet && magnet !== m) {
        magnet.style.transform = '';
        magnet = null;
      }
      if (m && !reduced) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
        m.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      }
    };
    const onDown = () => (blob.current.dataset.state = 'down');
    const onUp = () => (blob.current.dataset.state = '');
    const onLeave = () => setVisible(false);

    const tick = () => {
      const ease = reduced ? 1 : 0.16;
      const nx = cur.x + (pos.x - cur.x) * ease;
      const ny = cur.y + (pos.y - cur.y) * ease;
      vx = nx - cur.x;
      vy = ny - cur.y;
      cur.x = nx;
      cur.y = ny;
      const speed = Math.min(Math.hypot(vx, vy) / 40, 0.45);
      const angle = (Math.atan2(vy, vx) * 180) / Math.PI;
      blob.current.style.transform = reduced
        ? `translate3d(${cur.x}px, ${cur.y}px, 0)`
        : `translate3d(${cur.x}px, ${cur.y}px, 0) rotate(${angle}deg) scale(${1 + speed}, ${1 - speed * 0.6})`;
      // Keep the label upright while the blob rotates.
      label.current.style.transform = `rotate(${-angle}deg)`;
      // Sleep once settled; the next pointermove wakes the loop.
      if (Math.abs(pos.x - cur.x) < 0.1 && Math.abs(pos.y - cur.y) < 0.1) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <>
      <div ref={blob} className="cursor-blob" aria-hidden="true">
        <div className="cursor-blob-inner">
          <span ref={label} className="cursor-label" />
        </div>
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
