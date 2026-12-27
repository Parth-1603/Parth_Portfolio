import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../hooks/gsapSetup';

/**
 * Gradually warms page accents & sky tint from day to sunset as the visitor nears #contact.
 * Pure opacity/transform overlay — zero React state updates on scroll.
 */
export function DayToSunset() {
  const veilRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!veilRef.current) return;
        gsap.fromTo(
          veilRef.current,
          { opacity: 0 },
          {
            opacity: 0.16,
            ease: 'none',
            scrollTrigger: {
              trigger: '#contact',
              start: 'top 140%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (veilRef.current) gsap.set(veilRef.current, { opacity: 0 });
      });

      return () => mm.revert();
    },
    { scope: veilRef }
  );

  return <div ref={veilRef} className="sunset-warm-veil" aria-hidden="true" />;
}
