import React, { useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { gsap, useGSAP } from '../hooks/gsapSetup';
import { useMagnetic } from '../hooks/useMagnetic';
import { PixelClouds } from './effects/PixelClouds';

export function Hero({ loaderDone = false }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const statsRef = useRef(null);

  useMagnetic(sectionRef, '[data-magnetic]');

  // Stepped 8-bit letter drop entrance after PixelLoader finishes
  useGSAP(
    () => {
      if (!loaderDone) return undefined;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const letters = gsap.utils.toArray('.hero-letter');
        if (!letters.length) return;
        gsap.fromTo(
          letters,
          { y: -26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.032,
            ease: 'steps(3)',
            clearProps: 'transform',
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.hero-letter', { opacity: 1, y: 0, clearProps: 'transform' });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [loaderDone] }
  );

  // Scroll parallax + one-shot stats count up (9.6, 8+, 2028; "acm" stays static)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        '(min-width: 781px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            bgRef.current,
            { yPercent: 0, scale: 1.06 },
            {
              yPercent: 18,
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );

          gsap.fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: 68,
              opacity: 0.25,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      );

      mm.add(
        '((max-width: 780px), (hover: none), (pointer: coarse)) and (prefers-reduced-motion: no-preference)',
        () => {
          gsap.fromTo(
            bgRef.current,
            { yPercent: 0, scale: 1.04 },
            {
              yPercent: 8,
              scale: 1.04,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      );

      // Count-up stats once when visible
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counters = gsap.utils.toArray('.stat-count');
        counters.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          const decimals = Number(el.dataset.decimals || 0);
          const suffix = el.dataset.suffix || '';
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 1.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 92%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([bgRef.current, contentRef.current], { clearProps: 'transform,opacity' });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const letters = Array.from(PROFILE.headline);

  return (
    <section ref={sectionRef} id="home" className="hero">
      <img
        ref={bgRef}
        src="./art/valley-day.webp"
        alt=""
        width="1344"
        height="756"
        className="hero-bg"
        aria-hidden="true"
      />
      <PixelClouds />
      <div className="hero-sky-veil" aria-hidden="true" />

      <div ref={contentRef} className="container hero-content">
        <div className="hero-pill px-corners">
          <span className="hero-dot" aria-hidden="true" />
          <span>nerul, navi mumbai · open to internships</span>
        </div>

        <h1 className="hero-title" aria-label={PROFILE.headline}>
          {letters.map((ch, i) => (
            <span
              key={i}
              className="hero-letter"
              aria-hidden="true"
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h1>
        <p className="hero-sub">{PROFILE.subtitle}</p>

        <div className="hero-ctas">
          <a href="#projects" className="btn-pixel btn-pixel-dark" data-magnetic>
            see my work
          </a>
          <a
            href="./Parth_Patil_Resume.pdf"
            download="Parth_Patil_Resume.pdf"
            className="btn-pixel btn-pixel-paper"
            data-magnetic
          >
            download resume
          </a>
          <a href="#contact" className="btn-pixel btn-pixel-paper" data-magnetic>
            get in touch
          </a>
        </div>
      </div>

      <div ref={statsRef} className="hero-stats-wrap container">
        <div className="px-frame px-corners-2 stats-frame">
          <div className="stats-bar px-corners-2">
            <div className="stat-item">
              <span className="stat-val stat-count" data-target="9.6" data-decimals="1">
                9.6
              </span>
              <span className="stat-lbl">b.e. ai &amp; ds cgpa</span>
            </div>
            <div className="stat-item">
              <span className="stat-val stat-count" data-target="4" data-decimals="0">
                4
              </span>
              <span className="stat-lbl">featured projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-val">acm</span>
              <span className="stat-lbl">joint secretary</span>
            </div>
            <div className="stat-item">
              <span className="stat-val stat-count" data-target="2028" data-decimals="0">
                2028
              </span>
              <span className="stat-lbl">graduating class</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
