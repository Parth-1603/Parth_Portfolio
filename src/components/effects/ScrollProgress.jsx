import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../hooks/gsapSetup';

/**
 * Scroll progress bar driven directly by GSAP ScrollTrigger via DOM ref.
 * Zero React re-renders on scroll.
 */
export function ScrollProgress() {
  const barRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!barRef.current) return;
        gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' });
        gsap.to(barRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.1,
          },
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (barRef.current) gsap.set(barRef.current, { scaleX: 0 });
      });

      return () => mm.revert();
    },
    { scope: barRef }
  );

  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />;
}
