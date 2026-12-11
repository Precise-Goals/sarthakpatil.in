import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './useInView';

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis inertial scroll driven by GSAP's ticker, so smooth scrolling and every ScrollTrigger
 * share one clock (no drift between the two). Also handles eased anchors and velocity skew.
 * Reduced motion: native scroll; ScrollTrigger still works on it.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    if (prefersReducedMotion()) {
      addEventListener('app:ready', refresh, { once: true });
      return () => removeEventListener('app:ready', refresh);
    }

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1, autoRaf: false });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Scroll velocity drives a subtle skew on [data-skew] elements; the loop sleeps when settled.
    const skewEls = [...document.querySelectorAll('[data-skew]')];
    const setters = skewEls.map((el) => gsap.quickSetter(el, 'skewX', 'deg'));
    let vel = 0;
    let cur = 0;
    let vraf = 0;
    const vtick = () => {
      cur += (vel - cur) * 0.12;
      const deg = Math.max(-6, Math.min(6, -cur * 0.25));
      setters.forEach((s) => s(deg));
      vraf = Math.abs(cur) > 0.02 || Math.abs(vel) > 0.02 ? requestAnimationFrame(vtick) : 0;
    };
    lenis.on('scroll', (e) => {
      vel = e.velocity;
      if (!vraf && setters.length) vraf = requestAnimationFrame(vtick);
    });

    // Hold scrolling while the preloader is up, then re-measure triggers once layout has settled.
    const resume = () => {
      lenis.start();
      refresh();
    };
    if (!window.__appReady) {
      lenis.stop();
      addEventListener('app:ready', resume, { once: true });
    }

    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === '#top' ? 0 : -24, duration: 1.4 });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      removeEventListener('app:ready', resume);
      cancelAnimationFrame(vraf);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
}
