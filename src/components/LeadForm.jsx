import React, { useState } from "react";

export default function LeadForm() {
  const [form, setForm] = useState({ name: "", email: "", business: "", need: "" });
  const [status, setStatus] = useState("");

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: point this at your form backend (e.g. Formspree) or an API route.
    setStatus("Thanks — we will be in touch within one business day.");
    setForm({ name: "", email: "", business: "", need: "" });
  };

  return (
    <section className="rl-section rl-lead-section" id="lead">
      <div className="rl-wrap rl-lead-grid">
        <div>
          <div className="rl-eyebrow">Get started</div>
          <h2 style={{ fontSize: 32, marginTop: 14 }}>Tell us who you need to hire.</h2>
          <p style={{ color: "var(--muted)", marginTop: 14, maxWidth: 420 }}>
            Fill this out and we'll follow up within one business day with next steps and a rough scope.
          </p>
        </div>
        <form className="rl-lead-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input id="name" type="text" required placeholder="Your name" value={form.name} onChange={handleChange("name")} />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required placeholder="you@company.com" value={form.email} onChange={handleChange("email")} />
          </div>
          <div>
            <label htmlFor="business">Business type</label>
            <input id="business" type="text" placeholder="e.g. clinic, retail store, agency" value={form.business} onChange={handleChange("business")} />
          </div>
          <div>
            <label htmlFor="need">What do you need help with?</label>
            <textarea id="need" rows={4} placeholder="Tell us a bit about your workflow" value={form.need} onChange={handleChange("need")} />
          </div>
          <button type="submit" className="rl-btn-primary">Send inquiry</button>
          <div className="rl-form-status">{status}</div>
        </form>
      </div>
    </section>
  );
}
