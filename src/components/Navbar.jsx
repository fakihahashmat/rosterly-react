import React from "react";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  return (
    <nav className="rl-nav">
      <div className="rl-wrap">
        <div className="rl-logo">Roster<span>ly</span></div>
        <div className="rl-nav-links">
          <a href="#roster" onClick={(e) => { e.preventDefault(); scrollToId("roster"); }}>Agents</a>
          <a href="#process" onClick={(e) => { e.preventDefault(); scrollToId("process"); }}>How it works</a>
          <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToId("pricing"); }}>Pricing</a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); scrollToId("faq"); }}>FAQ</a>
        </div>
        <button className="rl-nav-cta" onClick={() => scrollToId("lead")}>Get a quote</button>
      </div>
    </nav>
  );
}
