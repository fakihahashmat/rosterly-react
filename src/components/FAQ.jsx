import React, { useState } from "react";
import { FAQS } from "../data.js";

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section id="faq" className="rl-section">
      <div className="rl-wrap">
        <div className="rl-section-head">
          <div className="rl-eyebrow">FAQ</div>
          <h2>Common questions before hiring.</h2>
        </div>
        <div>
          {FAQS.map((f, i) => (
            <div className="rl-faq-item" key={f.q}>
              <div className="rl-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span>{f.q}</span>
                <span className={`rl-plus${openFaq === i ? " open" : ""}`}>+</span>
              </div>
              <div className={`rl-faq-a${openFaq === i ? " open" : ""}`}>{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
