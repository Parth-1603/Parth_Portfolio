import React from 'react';
import { GOALS } from '../data/portfolio';

export function Goals() {
  return (
    <section id="goals" className="section">
      <div className="container">
        <div className="section-head reveal-wrap">
          <span className="kicker">04 · goals</span>
          <h2 className="section-title">where i&apos;m headed</h2>
        </div>

        <div className="goals-grid">
          {GOALS.map((goal) => (
            <div key={goal.index} className="reveal-wrap" data-reveal-stagger>
              <div className="px-frame px-corners-2 px-lift">
                <div className="goal-card px-corners-2">
                  <span className="goal-num">{goal.index}</span>
                  <h3 className="goal-title">{goal.title}</h3>
                  <p className="goal-desc">{goal.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
