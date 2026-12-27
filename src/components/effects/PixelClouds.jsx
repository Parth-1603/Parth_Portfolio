import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../hooks/gsapSetup';

function PixelCloudSvg({ variant = 1 }) {
  if (variant === 2) {
    return (
      <svg width="132" height="44" viewBox="0 0 22 7" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="6" y="0" width="8" height="2" fill="#f5f1e4" />
        <rect x="3" y="2" width="15" height="2" fill="#f5f1e4" />
        <rect x="0" y="4" width="22" height="2" fill="#f5f1e4" />
        <rect x="1" y="6" width="20" height="1" fill="#cfe8fb" />
      </svg>
    );
  }
  return (
    <svg width="168" height="52" viewBox="0 0 28 8" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="9" y="0" width="9" height="2" fill="#f5f1e4" />
      <rect x="5" y="2" width="17" height="2" fill="#f5f1e4" />
      <rect x="2" y="4" width="24" height="2" fill="#f5f1e4" />
      <rect x="0" y="5" width="28" height="2" fill="#f5f1e4" />
      <rect x="1" y="7" width="26" height="1" fill="#cfe8fb" />
    </svg>
  );
}

export function PixelClouds() {
  const wrapRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const clouds = gsap.utils.toArray('.pixel-cloud');
        clouds.forEach((cloud, i) => {
          const depth = Number(cloud.dataset.depth || 1);
          // Gentle horizontal pixel drift
          gsap.to(cloud, {
            x: i % 2 === 0 ? 36 * depth : -32 * depth,
            duration: 9 + i * 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });

          // Vertical parallax depth on scroll
          gsap.to(cloud, {
            yPercent: 28 * depth,
            ease: 'none',
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className="pixel-clouds" aria-hidden="true">
      <div className="pixel-cloud pixel-cloud-1" data-depth="0.6">
        <PixelCloudSvg variant={1} />
      </div>
      <div className="pixel-cloud pixel-cloud-2" data-depth="1.1">
        <PixelCloudSvg variant={2} />
      </div>
      <div className="pixel-cloud pixel-cloud-3" data-depth="0.85">
        <PixelCloudSvg variant={2} />
      </div>
    </div>
  );
}
