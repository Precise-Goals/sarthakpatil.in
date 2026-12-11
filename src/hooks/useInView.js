import { useEffect, useRef, useState } from 'react';

/** Returns [ref, inView]. Fires once by default. */
export function useInView({ once = true, threshold = 0.2, rootMargin = '0px 0px -8% 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);

  return [ref, inView];
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>_+';
/** Decodes an element's text from random glyphs, left to right (~600ms). */
function scramble(el) {
  if (prefersReducedMotion()) return;
  const final = el.textContent;
  let frame = 0;
  const total = 24;
  const step = () => {
    const done = Math.floor((frame / total) * final.length);
    el.textContent = final
      .split('')
      .map((ch, i) => (i < done || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
      .join('');
    if (frame++ < total) requestAnimationFrame(step);
    else el.textContent = final;
  };
  requestAnimationFrame(step);
}

/** Adds `.in` to every `.reveal` / `.mask-line` / `[data-inview]` element as it scrolls in. */
export function useGlobalReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            if (e.target.hasAttribute('data-scramble')) scramble(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    // All reveal targets are mounted by the time this effect runs (child effects run first).
    document.querySelectorAll('.reveal:not(.in), .mask-line:not(.in), [data-inview]:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** True only when the visitor turned motion off with the site's own toggle (the OS setting is not used). */
export const prefersReducedMotion = () => typeof document !== 'undefined' && document.documentElement.dataset.motion === 'off';

export function setMotion(on) {
  try {
    localStorage.setItem('sp-motion', on ? 'on' : 'off');
  } catch {
    /* storage blocked: still apply for this page view */
  }
  document.documentElement.dataset.motion = on ? 'on' : 'off';
  location.reload(); // effects initialise once, so re-run them cleanly
}
