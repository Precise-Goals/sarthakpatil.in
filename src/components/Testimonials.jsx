import { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data/profile';
import { prefersReducedMotion } from '../hooks/useInView';
import SectionHead from './SectionHead';
import { ArrowRight } from './Icons';

const initials = (n) =>
  n
    .replace(/[^A-Za-z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || n[0];

const DURATION = 7000;

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const bar = useRef(null);
  const n = testimonials.length;
  const go = (d) => setI((v) => (v + d + n) % n);

  // Autoplay with a progress hairline; pauses on hover/focus, never runs for reduced motion.
  useEffect(() => {
    const el = bar.current;
    if (!el || paused || prefersReducedMotion()) return;
    el.style.transition = 'none';
    el.style.transform = 'scaleX(0)';
    void el.offsetWidth;
    el.style.transition = `transform ${DURATION}ms linear`;
    el.style.transform = 'scaleX(1)';
    const id = setTimeout(() => setI((v) => (v + 1) % n), DURATION);
    return () => clearTimeout(id);
  }, [i, paused, n]);

  const t = testimonials[i];

  return (
    <section id="words" className="section page" aria-roledescription="carousel" aria-label="Client testimonials">
      <SectionHead index="07" eyebrow="Kind words" title="Before the" accent="résumé, the clients.">
        From the Precise Goals freelance years (2022–23), building and securing Discord communities for clients.
      </SectionHead>

      <div
        className="panel glass reveal"
        style={{ padding: 'clamp(28px, 5vw, 64px)' }}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div style={{ display: 'grid', minHeight: 'clamp(220px, 26vw, 300px)' }}>
          {testimonials.map((q, k) => (
            <figure
              key={q.name}
              aria-hidden={k !== i}
              style={{
                gridArea: '1 / 1',
                opacity: k === i ? 1 : 0,
                transform: k === i ? 'none' : 'translateY(8px)',
                transition: 'opacity 300ms var(--ease-out), transform 300ms var(--ease-out)',
                pointerEvents: k === i ? 'auto' : 'none',
              }}
            >
              <blockquote className="serif" style={{ fontSize: 'clamp(26px, 3.6vw, 48px)', lineHeight: 1.18, letterSpacing: '-0.015em', maxWidth: '30ch' }}>
                “{q.quote}”
              </blockquote>
            </figure>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 20, marginTop: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }} aria-live="polite">
            <span aria-hidden="true" style={{ width: 48, height: 48, borderRadius: 999, display: 'grid', placeItems: 'center', background: 'var(--fg)', color: 'var(--bg)', fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '-0.02em' }}>
              {initials(t.name)}
            </span>
            <span>
              <span style={{ display: 'block', fontWeight: 500 }}>{t.name}</span>
              <span className="mono faint" style={{ fontSize: 12 }}>{t.context}</span>
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="mono faint tnum" style={{ fontSize: 12, marginRight: 8 }}>
              {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
            <button className="icon-btn glass" onClick={() => go(-1)} aria-label="Previous testimonial">
              <ArrowRight style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button className="icon-btn glass" onClick={() => go(1)} aria-label="Next testimonial">
              <ArrowRight />
            </button>
          </div>
        </div>
        <div style={{ height: 1, background: 'var(--line)', marginTop: 28, overflow: 'hidden' }} aria-hidden="true">
          <div ref={bar} style={{ height: '100%', background: 'var(--fg)', transformOrigin: '0 50%', transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  );
}
