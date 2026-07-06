import React from "react";

export default function CaseStudy() {
  return (
    <section className="rl-section">
      <div className="rl-wrap">
        <div className="rl-section-head">
          <div className="rl-eyebrow">Results</div>
          <h2>What hiring an agent actually looks like.</h2>
        </div>
        <div className="rl-case">
          <div>
            <blockquote>
              "We stopped losing after-hours leads the week Rosterly's sales agent
              went live. It felt like adding a full-time front desk person overnight."
            </blockquote>
            <cite>— Operations Lead, Marlowe Retail</cite>
          </div>
          <div className="rl-case-stats">
            <div><div className="rl-stat-num">42%</div><div className="rl-stat-label">Fewer missed inquiries</div></div>
            <div><div className="rl-stat-num">3.1s</div><div className="rl-stat-label">Avg. response time</div></div>
            <div><div className="rl-stat-num">24/7</div><div className="rl-stat-label">Coverage, no overtime</div></div>
            <div><div className="rl-stat-num">11 days</div><div className="rl-stat-label">Time to launch</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
