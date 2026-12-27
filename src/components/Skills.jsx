import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="section section-paper-2">
      <div className="container">
        <div className="section-head reveal-wrap">
          <span className="kicker">04 · skills</span>
          <h2 className="section-title">what i use</h2>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="reveal-wrap" data-reveal-stagger>
              <div className="px-frame px-corners-2 px-lift">
                <div className="skill-card px-corners-2">
                  <h3 className="mini-heading">{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item} className="skill-pill px-corners">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
