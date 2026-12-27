import React, { useEffect, useRef } from 'react';
import { PROFILE, NAV_LINKS } from '../data/portfolio';
import { PixelAvatar } from './PixelArtwork';
import { gsap, ScrollTrigger } from '../hooks/gsapSetup';

export function Header({ activeNav, menuOpen, setMenuOpen }) {
  const headerRef = useRef(null);

  // Close mobile menu with Escape key for keyboard accessibility
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  // Hide nav on scroll down, show on scroll up (never hide while mobile menu is open)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(header, { yPercent: 0 });
      return undefined;
    }

    const showAnim = gsap.to(header, {
      yPercent: -135,
      duration: 0.28,
      ease: 'power2.out',
      paused: true,
    });

    const st = ScrollTrigger.create({
      start: 100,
      end: 'max',
      onUpdate: (self) => {
        if (menuOpen) {
          showAnim.reverse();
          return;
        }
        if (self.direction === 1 && self.scroll() > 140) {
          showAnim.play();
        } else if (self.direction === -1) {
          showAnim.reverse();
        }
      },
    });

    return () => {
      st.kill();
      showAnim.kill();
      gsap.set(header, { clearProps: 'transform' });
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <nav className="nav-outer px-frame px-corners-2" aria-label="main">
        <div className="nav-inner px-corners-2">
          <a href="#home" className="nav-brand">
            <PixelAvatar className="nav-avatar" />
            <span>{PROFILE.shortName}</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${activeNav === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="nav-right">
            <a href="#contact" className="btn-pixel btn-pixel-dark nav-cta">
              say hi
            </a>
            <button
              type="button"
              className="mobile-menu-btn px-corners"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? '×' : '≡'}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="mobile-drawer px-frame px-corners-2">
          <div className="mobile-drawer-inner px-corners-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
