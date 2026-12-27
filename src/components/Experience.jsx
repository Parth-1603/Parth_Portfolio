import React from 'react';
import { EXPERIENCE_HIGHLIGHTS } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section section-paper-2">
      <div className="container">
        <div className="section-head reveal-wrap">
          <span className="kicker">02 · experience &amp; highlights</span>
          <h2 className="section-title">leadership &amp; wins</h2>
          <p className="section-sub">
            Community roles across ACM and CSI student chapters, plus competition recognition at E-CELL SIESGST.
          </p>
        </div>

        <div className="exp-grid">
          {EXPERIENCE_HIGHLIGHTS.map((item) => (
            <div key={item.index} className="reveal-wrap" data-reveal-stagger>
              <article className="px-frame px-corners-2 px-lift">
                <div className="exp-card px-corners-2">
                  <div className={`exp-strip exp-strip-${item.accent}`}>
                    <span className="exp-badge">{item.badge}</span>
                    <span className="exp-num">{item.index}</span>
                  </div>
                  <div className="exp-body">
                    <h3 className="exp-org">{item.org}</h3>
                    <p className="exp-role">{item.role}</p>
                    <p className="exp-period">{item.period}</p>
                    <p className="exp-prev">{item.prevRole}</p>
                    <p className="exp-desc">{item.description}</p>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
