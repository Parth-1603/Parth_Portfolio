import React from 'react';
import { PROFILE, CERTIFICATIONS, NOW_ITEMS, GOALS } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head reveal-wrap">
          <span className="kicker">01 · about me</span>
          <h2 className="section-title">a bit about me</h2>
        </div>

        <div className="about-grid">
          <div className="about-photos reveal-wrap">
            <div className="px-frame px-corners-2 photo-frame">
              <div className="photo-inner px-corners-2">
                <img
                  src="./art/about-coder.webp"
                  alt="Pixel-art illustration of a developer coding on an alpine cliff overlooking a waterfall"
                  width="895"
                  height="963"
                  loading="lazy"
                  className="portrait-img portrait-coder"
                />
              </div>
            </div>
            <div className="photo-caption">
              <span>parth patil</span>
              <span>sies gst · 2024–2028</span>
            </div>

            <div className="px-frame px-corners-2 now-frame">
              <div className="now-card px-corners-2">
                <h3 className="mini-heading">right now</h3>
                <ul className="now-list">
                  {NOW_ITEMS.map((item) => (
                    <li key={item.tag}>
                      <span className="now-tag px-corners">{item.tag}</span>
                      <p>{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="about-text-col reveal-wrap">
            <p className="lead-text">
              I&apos;m an aspiring software, web development, and cloud engineer pursuing a{' '}
              <strong>B.E. in Artificial Intelligence and Data Science</strong> at SIES Graduate
              School of Technology, Navi Mumbai.
            </p>
            <p className="body-text">
              I work across full-stack web development, data engineering, Python, JavaScript,
              AWS, Docker, Kubernetes, and CI/CD—building scalable web applications, automating
              infrastructure, and applying AI to solve real engineering problems. Outside of
              code, I serve as Joint Secretary of the SIESGST ACM Student Chapter.
            </p>

            <div className="about-cards-grid">
              <div className="px-frame px-corners-2">
                <div className="info-card px-corners-2">
                  <h3 className="mini-heading">education</h3>
                  <div className="edu-list">
                    {PROFILE.education.map((edu) => (
                      <div key={edu.degree} className="edu-item">
                        <p className="card-title">{edu.degree}</p>
                        <p className="card-sub">{edu.school}</p>
                        <div className="card-meta">
                          <span className="chip px-corners">{edu.score}</span>
                          <span className="chip px-corners">{edu.period}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-frame px-corners-2">
                <div className="info-card px-corners-2">
                  <h3 className="mini-heading">certifications &amp; awards</h3>
                  <ul className="cert-list">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        <strong>{c.title}</strong>
                        <span>{c.issuer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Folded Goals ("where i'm headed") */}
        <div className="about-goals-wrap">
          <div className="reveal-wrap">
            <h3 className="mini-heading">where i&apos;m headed</h3>
          </div>
          <div className="goals-grid">
            {GOALS.map((goal) => (
              <div key={goal.index} className="reveal-wrap">
                <div className="px-frame px-corners-2 px-lift">
                  <div className="goal-card px-corners-2">
                    <span className="goal-num">{goal.index}</span>
                    <h4 className="goal-title">{goal.title}</h4>
                    <p className="goal-desc">{goal.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
