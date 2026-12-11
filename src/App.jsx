import { useEffect } from 'react';
import GlassDefs from './components/GlassDefs';
import Cursor from './components/Cursor';
import Ambient from './components/Ambient';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Work from './components/Work';
import Archive from './components/Archive';
import Experience from './components/Experience';
import Analytics from './components/Analytics';
import Stack from './components/Stack';
import Recognition from './components/Recognition';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import { useTheme } from './hooks/useTheme';
import { useGlobalReveal } from './hooks/useInView';
import { usePointerSheen } from './hooks/usePointerSheen';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useScrollMotion } from './hooks/useScrollMotion';

export default function App() {
  const { theme, setTheme } = useTheme();
  useGlobalReveal();
  usePointerSheen();
  useSmoothScroll();
  useScrollMotion();

  // True refraction only where backdrop-filter: url() is supported (Chromium).
  useEffect(() => {
    const brands = navigator.userAgentData?.brands?.map((b) => b.brand) ?? [];
    if (brands.some((b) => /Chromium|Google Chrome|Microsoft Edge/.test(b))) {
      document.documentElement.classList.add('lg-refract');
    }
  }, []);

  return (
    <>
      <GlassDefs />
      <Ambient />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] btn btn-solid">
        Skip to work
      </a>
      <Nav theme={theme} setTheme={setTheme} />
      <Hero />
      <main>
        <Stats />
        <Work />
        <Archive />
        <Experience />
        <Analytics />
        <Stack />
        <Recognition />
        <Testimonials />
      </main>
      <Contact />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
