import React from "react";
import { PROCESS } from "../data.js";

export default function Process() {
  return (
    <section id="process" className="rl-section">
      <div className="rl-wrap">
        <div className="rl-section-head">
          <div className="rl-eyebrow">Onboarding</div>
          <h2>From first call to first shift, in four steps.</h2>
        </div>
        <div>
          {PROCESS.map((p) => (
            <div className="rl-process-item" key={p.n}>
              <div className="rl-process-num">{p.n}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
              <div className="rl-process-time">{p.time}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
