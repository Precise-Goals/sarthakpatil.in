import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './useInView';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll choreography (GSAP ScrollTrigger). Everything is transform/opacity, scrubbed or
 * triggered once, and only registered when the user hasn't asked for reduced motion.
 */
export function useScrollMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('all', () => {
      if (prefersReducedMotion()) return;
      // Hero: background drifts slower, foreground lifts and fades; floating widgets at their own depths.
      const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-bg', { yPercent: 30, ease: 'none', scrollTrigger: hero });
      gsap.to('.hero > .page', { yPercent: -14, opacity: 0, ease: 'none', scrollTrigger: hero });
      gsap.utils.toArray('[data-speed]').forEach((el) => {
        gsap.to(el, { y: () => -innerHeight * parseFloat(el.dataset.speed), ease: 'none', scrollTrigger: { ...hero, invalidateOnRefresh: true } });
      });

      // Stats cascade in.
      gsap.from('.stat', {
        y: 48,
        opacity: 0,
        rotate: 2,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '.stats', start: 'top 88%' },
      });

      // Work cards enter tilted back in 3D and flatten as they rise into view.
      gsap.utils.toArray('.bento > article').forEach((el, i) => {
        gsap.fromTo(
          el,
          { rotateX: 16, y: 110, opacity: 0, transformPerspective: 1400, transformOrigin: '50% 100%' },
          { rotateX: 0, y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: `top ${98 - (i % 2) * 3}%`, end: 'top 58%', scrub: 0.7 } },
        );
      });

      // Experience: a progress line fills while each role lights its node as it passes.
      gsap.fromTo(
        '.tl-progress i',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } },
      );
      gsap.utils.toArray('.tl-item').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 70%', end: 'bottom 70%', toggleClass: 'is-active' });
      });

      // Podium rows slide in, panels rise.
      gsap.from('.podium li', {
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.podium', start: 'top 85%' },
      });

      // Contact title grows into place.
      gsap.fromTo(
        '.contact-title',
        { scale: 0.86, yPercent: 18, transformOrigin: '0% 100%' },
        { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top 30%', scrub: 0.6 } },
      );
    });

    // Late layout changes (fonts, live GitHub data) shift positions; re-measure once things settle.
    const t = setTimeout(() => ScrollTrigger.refresh(), 2500);
    return () => {
      clearTimeout(t);
      mm.revert();
    };
  }, []);
}
