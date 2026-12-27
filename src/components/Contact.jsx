import React, { useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import { useMagnetic } from '../hooks/useMagnetic';

export function Contact({ onCopyEmail }) {
  const sectionRef = useRef(null);
  useMagnetic(sectionRef, '[data-magnetic]');

  return (
    <section ref={sectionRef} id="contact" className="contact-hero">
      <img
        src="./art/contact-bg.webp"
        alt=""
        width="739"
        height="415"
        loading="lazy"
        className="contact-bg"
        aria-hidden="true"
      />
      <div className="contact-veil" aria-hidden="true" />

      <div className="container contact-inner">
        <div className="reveal-wrap">
          <div className="px-frame px-corners-2 contact-card-frame">
            <div className="contact-card px-corners-2">
              <span className="kicker">05 · contact</span>
              <h2 className="contact-title">building something? say hi.</h2>
              <p className="contact-sub">
                Open to software engineering, web development, data engineering, cloud, and DevOps
                internships or collaborations.
              </p>

              <div className="contact-actions">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-pixel btn-pixel-dark"
                  data-magnetic
                >
                  email me
                </a>
                <button
                  type="button"
                  className="btn-pixel btn-pixel-paper"
                  onClick={onCopyEmail}
                  data-magnetic
                >
                  copy email
                </button>
                <a href={PROFILE.phoneHref} className="btn-pixel btn-pixel-paper" data-magnetic>
                  {PROFILE.phone}
                </a>
              </div>

              <div className="contact-socials">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  github ↗
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin ↗
                </a>
                <a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer">
                  instagram ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer-bar">
          <span>© {new Date().getFullYear()} parth patil · nerul, navi mumbai</span>
          <a href="#top" className="back-to-top px-corners">
            back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
