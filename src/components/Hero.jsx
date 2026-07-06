import React from "react";
import Scene3D from "./Scene3D.jsx";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="rl-hero">
      <div className="rl-wrap rl-hero-grid">
        <div>
          <div className="rl-eyebrow">Now onboarding new clients</div>
          <h1>Hire an AI employee<br /><em>before</em> your next hire lands.</h1>
          <p className="rl-lead">
            Rosterly builds custom AI agents and chatbots for support, sales, and
            operations — trained on your business, live within weeks, working 24/7.
          </p>
          <div className="rl-hero-ctas">
            <button className="rl-btn-primary" onClick={() => scrollToId("lead")}>Book a free consultation</button>
            <button className="rl-btn-secondary" onClick={() => scrollToId("roster")}>See the roster</button>
          </div>
        </div>

        <div className="rl-stage">
          <div className="rl-scene3d">
            <Scene3D />
          </div>
          <div className="rl-id-card">
            <div className="rl-id-top">
              <div>
                <div className="rl-id-name">Aria</div>
                <div className="rl-id-role">Support Agent · Hired by Northline Clinics</div>
              </div>
              <div className="rl-id-avatar"></div>
            </div>
            <div className="rl-chat-log">
              <div className="rl-bubble in">Hi, can I reschedule my Thursday appointment?</div>
              <div className="rl-bubble out">Of course — I have openings Wed 2pm or Fri 10am. Want me to book one?</div>
              <div className="rl-bubble in">Fri 10am works</div>
            </div>
            <div className="rl-id-footer">
              <span>STATUS: <b style={{ color: "var(--warm)" }}>ON SHIFT</b></span>
              <span>RESPONSE: 1.2s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
