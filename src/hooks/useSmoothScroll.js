import { useEffect } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion } from './useInView';

/**
 * Inertial smooth scrolling (Lenis) with eased in-page anchor jumps.
 * Native scroll stays the source of truth, so IntersectionObservers and scroll listeners keep working.
 * Disabled for reduced-motion users and on touch (native momentum is already smooth there).
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      autoRaf: true,
    });

    // Hold scrolling while the preloader is up.
    const resume = () => lenis.start();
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
      lenis.destroy();
    };
  }, []);
}
