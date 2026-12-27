import { useEffect } from 'react';
import { gsap } from './gsapSetup';

const MAX_PULL = 6; // Maximum 6px magnetic pull

/**
 * Applies a subtle magnetic pull (<= 6px) to elements matching selector inside containerRef.
 * Active only on fine pointers with no reduced motion.
 */
export function useMagnetic(containerRef, selector = '[data-magnetic]') {
  useEffect(() => {
    const canMagnet =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canMagnet || !containerRef.current) return undefined;

    const elements = Array.from(containerRef.current.querySelectorAll(selector));
    const cleanups = elements.map((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });

      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        xTo(Math.max(-MAX_PULL, Math.min(MAX_PULL, relX * MAX_PULL)));
        yTo(Math.max(-MAX_PULL, Math.min(MAX_PULL, relY * MAX_PULL)));
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);

      return () => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        gsap.set(el, { clearProps: 'x,y' });
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [containerRef, selector]);
}
