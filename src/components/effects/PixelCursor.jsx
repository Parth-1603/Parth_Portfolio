import React, { useEffect, useRef } from 'react';
import { gsap } from '../../hooks/gsapSetup';

const BURST_COLORS = ['#8cc8f5', '#ffb547', '#6b911e'];

function PixelArrowIcon() {
  return (
    <svg width="20" height="22" viewBox="0 0 10 11" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M0 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1H5v2h1v1H4v1H3V8H2V7H0V0z" fill="#1c2431" />
      <path d="M1 1h1v1h1v1h1v1h1v1h1v1H4v1H3v1H2V6H1V1z" fill="#f5f1e4" />
    </svg>
  );
}

function PixelHandIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="0" width="2" height="5" fill="#1c2431" />
      <rect x="6" y="2" width="1" height="3" fill="#1c2431" />
      <rect x="7" y="3" width="2" height="3" fill="#1c2431" />
      <rect x="2" y="4" width="2" height="3" fill="#1c2431" />
      <rect x="3" y="5" width="6" height="5" fill="#1c2431" />
      <rect x="4" y="1" width="1" height="5" fill="#f5f1e4" />
      <rect x="5" y="3" width="1" height="3" fill="#f5f1e4" />
      <rect x="6" y="4" width="1" height="2" fill="#f5f1e4" />
      <rect x="7" y="4" width="1" height="2" fill="#f5f1e4" />
      <rect x="3" y="5" width="1" height="2" fill="#f5f1e4" />
      <rect x="4" y="6" width="4" height="3" fill="#f5f1e4" />
    </svg>
  );
}

export function PixelCursor() {
  const layerRef = useRef(null);
  const pointerRef = useRef(null);
  const arrowRef = useRef(null);
  const handRef = useRef(null);
  const trailerRef = useRef(null);

  useEffect(() => {
    const canUseCursor =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUseCursor) return undefined;

    const layer = layerRef.current;
    const pointer = pointerRef.current;
    const arrow = arrowRef.current;
    const hand = handRef.current;
    const trailer = trailerRef.current;
    if (!layer || !pointer || !arrow || !hand || !trailer) return undefined;

    // Hide native cursor ONLY after custom cursor has mounted
    document.body.classList.add('pixel-cursor-mounted');

    const pointerX = gsap.quickTo(pointer, 'x', { duration: 0.01 });
    const pointerY = gsap.quickTo(pointer, 'y', { duration: 0.01 });
    const trailerX = gsap.quickTo(trailer, 'x', { duration: 0.22, ease: 'power3.out' });
    const trailerY = gsap.quickTo(trailer, 'y', { duration: 0.22, ease: 'power3.out' });

    let lastTrailTime = 0;
    let currentState = 'default';

    const setCursorState = (next) => {
      if (next === currentState) return;
      currentState = next;

      layer.dataset.state = next;
      if (next === 'text') {
        document.body.classList.add('pixel-cursor-text');
        gsap.set(pointer, { opacity: 0 });
        gsap.set(trailer, { opacity: 0 });
      } else {
        document.body.classList.remove('pixel-cursor-text');
        gsap.set(pointer, { opacity: next === 'view' ? 0.2 : 1 });
        gsap.set(trailer, { opacity: 1 });
        gsap.set(arrow, { display: next === 'pointer' ? 'none' : 'block' });
        gsap.set(hand, { display: next === 'pointer' ? 'block' : 'none' });
      }
    };

    const detectState = (target) => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor-view="true"]')) return 'view';
      if (target.closest('a, button, [role="button"]')) return 'pointer';
      if (
        target.matches(
          'p, h1, h2, h3, h4, li, strong, em, input, textarea, .proj-role, .card-sub, .exp-desc, .exp-prev, .goal-desc, .more-desc'
        )
      ) {
        return 'text';
      }
      return 'default';
    };

    const spawnHeroTrail = (x, y) => {
      const now = performance.now();
      if (now - lastTrailTime < 55) return;
      lastTrailTime = now;

      const dot = document.createElement('span');
      dot.className = 'pixel-trail-dot';
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];
      layer.appendChild(dot);

      gsap.fromTo(
        dot,
        { opacity: 0.48, scale: 1 },
        {
          opacity: 0,
          scale: 0.4,
          y: 8,
          duration: 0.45,
          ease: 'steps(4)',
          onComplete: () => dot.remove(),
        }
      );
    };

    const spawnClickBurst = (x, y) => {
      const count = 6 + Math.floor(Math.random() * 3); // 6 to 8 tiny pixels
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const dist = 16 + Math.random() * 18;
        const px = document.createElement('span');
        px.className = 'pixel-burst-dot';
        px.style.left = `${x}px`;
        px.style.top = `${y}px`;
        px.style.background = BURST_COLORS[i % BURST_COLORS.length];
        layer.appendChild(px);

        gsap.fromTo(
          px,
          { x: 0, y: 0, opacity: 1, scale: 1 },
          {
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            opacity: 0,
            scale: 0.35,
            duration: 0.42 + Math.random() * 0.14,
            ease: 'power2.out',
            onComplete: () => px.remove(),
          }
        );
      }
    };

    const onMove = (e) => {
      const { clientX, clientY, target } = e;
      pointerX(clientX);
      pointerY(clientY);
      trailerX(clientX);
      trailerY(clientY);

      setCursorState(detectState(target));

      if (target instanceof Element && target.closest('#home')) {
        spawnHeroTrail(clientX, clientY);
      }
    };

    const onClick = (e) => {
      spawnClickBurst(e.clientX, e.clientY);
    };

    const onLeave = () => {
      gsap.set([pointer, trailer], { opacity: 0 });
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('click', onClick, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click', onClick);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('pixel-cursor-mounted', 'pixel-cursor-text');
    };
  }, []);

  return (
    <div ref={layerRef} className="pixel-cursor-layer" data-state="default" aria-hidden="true">
      <div ref={trailerRef} className="pixel-cursor-trailer">
        <span className="pixel-cursor-label">view</span>
      </div>
      <div ref={pointerRef} className="pixel-cursor-pointer">
        <span ref={arrowRef} className="pixel-cursor-arrow">
          <PixelArrowIcon />
        </span>
        <span ref={handRef} className="pixel-cursor-hand" style={{ display: 'none' }}>
          <PixelHandIcon />
        </span>
      </div>
    </div>
  );
}
