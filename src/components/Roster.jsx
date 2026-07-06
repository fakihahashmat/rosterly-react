import React from "react";
import { ROSTER } from "../data.js";

export default function Roster() {
  return (
    <section id="roster" className="rl-section">
      <div className="rl-wrap">
        <div className="rl-section-head">
          <div className="rl-eyebrow">The roster</div>
          <h2>Every role, filled by someone who never clocks out.</h2>
          <p>Each agent is trained specifically on your business — your products, your policies, your tone. You choose the roles you need.</p>
        </div>
        <div className="rl-roster-grid">
          {ROSTER.map((r) => (
            <div className="rl-role-card" key={r.name}>
              <div className="rl-role-tag">{r.tag}</div>
              <h3>{r.name}</h3>
              <p>{r.desc}</p>
              <div className="rl-role-meta"><span>Availability</span><b>{r.avail}</b></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
