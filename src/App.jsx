import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, NAV_LINKS } from './data/portfolio';
import { gsap, ScrollTrigger, useGSAP } from './hooks/gsapSetup';
import { useLenis } from './hooks/useLenis';
import { PixelLoader } from './components/effects/PixelLoader';
import { ScrollProgress } from './components/effects/ScrollProgress';
import { PixelCursor } from './components/effects/PixelCursor';
import { DayToSunset } from './components/effects/DayToSunset';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Toast } from './components/Toast';

export default function App() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [activeNav, setActiveNav] = useState('home');
  const [loaderDone, setLoaderDone] = useState(false);

  useLenis({ menuOpen });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      const setupReveals = (yOffset, duration) => {
        const wraps = gsap.utils.toArray('.reveal-wrap');
        wraps.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: yOffset },
            {
              opacity: 1,
              y: 0,
              duration,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
        ScrollTrigger.refresh();
      };

      mm.add(
        '(min-width: 781px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => setupReveals(28, 0.65)
      );

      mm.add(
        '((max-width: 780px), (hover: none), (pointer: coarse)) and (prefers-reduced-motion: no-preference)',
        () => setupReveals(18, 0.5)
      );

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.reveal-wrap', { opacity: 1, y: 0, clearProps: 'transform' });
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('email copied!');
    } catch {
      showToast(PROFILE.email);
    }
  };

  return (
    <div ref={rootRef} className="site" id="top">
      <PixelLoader onDone={() => setLoaderDone(true)} />
      <ScrollProgress />
      <PixelCursor />
      <DayToSunset />

      <Header
        activeNav={activeNav}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <Hero loaderDone={loaderDone} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact onCopyEmail={copyEmail} />
      </main>

      <Toast message={toast} />
    </div>
  );
}
