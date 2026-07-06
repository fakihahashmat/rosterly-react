import React from "react";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Pricing() {
  return (
    <section id="pricing" className="rl-section">
      <div className="rl-wrap">
        <div className="rl-section-head">
          <div className="rl-eyebrow">Pricing</div>
          <h2>Straightforward engagement, scoped to your team.</h2>
        </div>
        <div className="rl-pricing-grid">
          <div className="rl-price-card">
            <div className="rl-price-name">Starter</div>
            <div className="rl-price-amount">$750<span>/one-time setup</span></div>
            <ul className="rl-price-feats">
              <li>1 custom agent</li>
              <li>Website chat widget</li>
              <li>2 weeks of tuning</li>
              <li>Email support</li>
            </ul>
            <button className="rl-btn-secondary" onClick={() => scrollToId("lead")}>Get started</button>
          </div>

          <div className="rl-price-card featured">
            <div className="rl-price-name">Growth</div>
            <div className="rl-price-amount">$1,900<span>/one-time setup</span></div>
            <ul className="rl-price-feats">
              <li>Up to 3 custom agents</li>
              <li>Website + WhatsApp + IG</li>
              <li>4 weeks of tuning</li>
              <li>Priority support</li>
              <li>Monthly performance review</li>
            </ul>
            <button className="rl-btn-primary" onClick={() => scrollToId("lead")}>Get started</button>
          </div>

          <div className="rl-price-card">
            <div className="rl-price-name">Custom</div>
            <div className="rl-price-amount">Let's talk</div>
            <ul className="rl-price-feats">
              <li>Unlimited agents</li>
              <li>Custom integrations</li>
              <li>Dedicated build team</li>
              <li>SLA-backed support</li>
            </ul>
            <button className="rl-btn-secondary" onClick={() => scrollToId("lead")}>Talk to us</button>
          </div>
        </div>
      </div>
    </section>
  );
}
