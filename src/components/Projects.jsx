import React, { useEffect, useRef, useState } from 'react';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolio';
import { ProjectSchematic } from './PixelArtwork';
import { gsap, ScrollTrigger, useGSAP } from '../hooks/gsapSetup';

const STACK_BASE_TOP = 100;
const STACK_STEP = 16;
const STACK_BASE_TOP_MOBILE = 80;
const STACK_STEP_MOBILE = 10;
const TOTAL_STACK_CARDS = FEATURED_PROJECTS.length + 1; // 4 projects + 1 GitHub end card

/* Purely decorative 16x5 pixel-art activity grid (NOT real contribution data, no GitHub logo) */
const DECOR_GRID_LEVELS = [
  0, 1, 2, 0, 3, 2, 1, 0, 1, 3, 2, 1, 0, 2, 3, 1,
  1, 3, 1, 2, 0, 1, 3, 2, 0, 2, 3, 0, 1, 1, 2, 3,
  2, 0, 3, 1, 2, 3, 0, 1, 3, 1, 0, 2, 3, 2, 0, 1,
  0, 2, 1, 3, 2, 0, 2, 3, 1, 0, 2, 3, 1, 0, 3, 2,
  1, 0, 2, 1, 3, 2, 1, 0, 2, 3, 1, 0, 2, 3, 1, 0,
];

function DecorativeActivityGrid() {
  return (
    <div className="pixel-activity-grid" aria-hidden="true">
      {DECOR_GRID_LEVELS.map((lvl, i) => (
        <span key={i} className={`activity-cell activity-lvl-${lvl}`} />
      ))}
    </div>
  );
}

export function Projects() {
  const stackRef = useRef(null);
  const slotRefs = useRef([]);
  const innerRefs = useRef([]);
  const dimRefs = useRef([]);
  const [canStack, setCanStack] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Enable sticky card stack on both desktop and mobile unless reduced motion is preferred
  useEffect(() => {
    const checkFit = () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const mobile = window.innerWidth <= 980;
      setIsMobile(mobile);

      if (prefersReduced) {
        setCanStack(false);
        return;
      }

      setCanStack(true);
    };

    const raf = window.requestAnimationFrame(checkFit);
    window.addEventListener('resize', checkFit);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', checkFit);
    };
  }, []);

  // GSAP scrubbed scale + dim overlay on covered cards, reversible & behind matchMedia
  useGSAP(
    () => {
      if (!canStack) {
        innerRefs.current.forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'transform' });
        });
        dimRefs.current.forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'opacity' });
        });
        return undefined;
      }

      const mm = gsap.matchMedia();

      const buildStackTriggers = (baseTop, step, targetScale, targetDim) => {
        const slots = slotRefs.current.filter(Boolean);
        const inners = innerRefs.current.filter(Boolean);
        const dims = dimRefs.current.filter(Boolean);

        slots.forEach((_, idx) => {
          if (idx === slots.length - 1) return;

          const nextSlot = slots[idx + 1];
          const cardInner = inners[idx];
          const dimOverlay = dims[idx];
          if (!nextSlot || !cardInner || !dimOverlay) return;

          const nextStickyTop = baseTop + step * (idx + 1);
          const triggerStart = `top ${window.innerHeight * 0.92}px`;
          const triggerEnd = `top ${nextStickyTop}px`;

          gsap.fromTo(
            cardInner,
            { scale: 1, transformOrigin: 'center top' },
            {
              scale: targetScale,
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlot,
                start: triggerStart,
                end: triggerEnd,
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );

          gsap.fromTo(
            dimOverlay,
            { opacity: 0 },
            {
              opacity: targetDim,
              ease: 'none',
              scrollTrigger: {
                trigger: nextSlot,
                start: triggerStart,
                end: triggerEnd,
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        ScrollTrigger.refresh();
      };

      mm.add('(min-width: 981px) and (prefers-reduced-motion: no-preference)', () => {
        buildStackTriggers(STACK_BASE_TOP, STACK_STEP, 0.94, 0.14);
      });

      mm.add('(max-width: 980px) and (prefers-reduced-motion: no-preference)', () => {
        buildStackTriggers(STACK_BASE_TOP_MOBILE, STACK_STEP_MOBILE, 0.95, 0.12);
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        innerRefs.current.forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'transform' });
        });
        dimRefs.current.forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'opacity' });
        });
      });

      return () => mm.revert();
    },
    { scope: stackRef, dependencies: [canStack] }
  );

  // Light up each project schematic's data flow when its card becomes active
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        slotRefs.current.filter(Boolean).forEach((slot) => {
          ScrollTrigger.create({
            trigger: slot,
            start: 'top 72%',
            end: 'bottom 28%',
            toggleClass: { targets: slot, className: 'is-flow-active' },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: stackRef }
  );

  const baseTop = isMobile ? STACK_BASE_TOP_MOBILE : STACK_BASE_TOP;
  const step = isMobile ? STACK_STEP_MOBILE : STACK_STEP;

  // Keyboard accessibility: never leave focus hidden behind a newer stacked card
  const handleCardFocus = (idx) => {
    if (!canStack) return;
    const slot = slotRefs.current[idx];
    if (!slot) return;
    const targetTop =
      slot.getBoundingClientRect().top + window.scrollY - (baseTop + step * idx);
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  const finalIdx = FEATURED_PROJECTS.length;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head reveal-wrap">
          <span className="kicker">03 · projects</span>
          <h2 className="section-title">apps &amp; systems i&apos;ve built</h2>
          <p className="section-sub">
            Flagship data engineering, cloud, AI, security, and hardware builds.
          </p>
        </div>

        <div
          ref={stackRef}
          className={`featured-stack ${canStack ? 'is-stacking' : 'is-list'}`}
        >
          {FEATURED_PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
              className="stack-slot"
              style={
                canStack
                  ? {
                      top: `${baseTop + step * idx}px`,
                      zIndex: idx + 1,
                    }
                  : undefined
              }
              onFocusCapture={() => handleCardFocus(idx)}
            >
              <div
                ref={(el) => {
                  innerRefs.current[idx] = el;
                }}
                className="stack-card-inner"
              >
                <article
                  className={`px-frame px-corners-2 project-frame ${
                    idx % 2 === 1 ? 'project-reverse' : ''
                  }`}
                  data-cursor-view={proj.github ? 'true' : undefined}
                >
                  <div className="project-card px-corners-2">
                    <div className="project-visual">
                      <ProjectSchematic scheme={proj.scheme} />
                    </div>
                    <div className="project-body">
                      <div className="project-meta">
                        <span className="proj-num">{proj.index}</span>
                        <span className="proj-type">{proj.type}</span>
                      </div>
                      <h3 className="proj-title">{proj.title}</h3>
                      <p className="proj-tagline">{proj.tagline}</p>
                      <p className="proj-desc">{proj.description}</p>
                      <ul className="proj-points">
                        {proj.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                      <div className="skill-tags">
                        {proj.tech.map((t) => (
                          <span key={t} className="skill-pill px-corners">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="proj-footer">
                        <span className="proj-role">role: {proj.role}</span>
                        {proj.github && (
                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-pixel btn-pixel-dark btn-sm"
                          >
                            github ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Reversible dim scrim animated via opacity only */}
                  <div
                    ref={(el) => {
                      dimRefs.current[idx] = el;
                    }}
                    className="stack-dim-overlay px-corners-2"
                    aria-hidden="true"
                  />
                </article>
              </div>
            </div>
          ))}

          {/* 5th and final stack card: "more builds on github" */}
          <div
            ref={(el) => {
              slotRefs.current[finalIdx] = el;
            }}
            className="stack-slot"
            style={
              canStack
                ? {
                    top: `${baseTop + step * finalIdx}px`,
                    zIndex: finalIdx + 1,
                  }
                : undefined
            }
            onFocusCapture={() => handleCardFocus(finalIdx)}
          >
            <div
              ref={(el) => {
                innerRefs.current[finalIdx] = el;
              }}
              className="stack-card-inner"
            >
              <article
                className="px-frame px-corners-2 project-frame github-end-frame"
                data-cursor-view="true"
              >
                <div className="github-end-card px-corners-2">
                  <div className="github-end-copy">
                    <h3 className="github-end-title">more builds on github</h3>
                    <p className="github-end-sub">see my other code and experiments</p>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-pixel btn-pixel-paper"
                    >
                      visit my github ↗
                    </a>
                  </div>

                  <div className="github-end-art" aria-hidden="true">
                    <DecorativeActivityGrid />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
