"use client";
import { useState } from "react";

export default function ContactPage() {
const [status, setStatus] = useState<"idle" | "sent">("idle");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Get in Touch</p>
        <h1 className="page-hero__title">Let&apos;s Start <em>Your Journey</em></h1>
        <p className="page-hero__desc">
          Ready to begin your publishing journey? We would love to hear from you and discuss how we can help
          bring your faith-inspired message to the world.
        </p>
      </div>

      <section className="section section--light">
        <div className="section__inner">
          <div className="contact__grid">
            <form className="contact__form fade-up" onSubmit={handleSubmit}>
              <div className="contact__row">
                <div className="form__group">
                  <label className="form__label">First Name</label>
                  <input type="text" className="form__input" placeholder="Jane" required />
                </div>
                <div className="form__group">
                  <label className="form__label">Last Name</label>
                  <input type="text" className="form__input" placeholder="Doe" required />
                </div>
              </div>
              <div className="form__group">
                <label className="form__label">Email Address</label>
                <input type="email" className="form__input" placeholder="jane@example.com" required />
              </div>
              <div className="form__group">
                <label className="form__label">Project Type</label>
                <select className="form__input">
                  <option value="">Select a service</option>
                  <option>1-on-1 Consultation</option>
                  <option>Manuscript Review</option>
                  <option>Silver Package</option>
                  <option>Gold Package</option>
                  <option>Platinum Package</option>
                  <option>Diamond Package</option>
                </select>
              </div>
              <div className="form__group">
                <label className="form__label">Message</label>
                <textarea className="form__textarea" placeholder="Tell us about your book or manuscript..." required />
              </div>
              <button type="submit" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
                {status === "sent" ? "Message Sent!" : "Send Message"}
              </button>
            </form>

            <div className="contact__info fade-up fade-up--d1">
              <p className="contact__info-name">Rain &amp; Revelation Publishing</p>
              <p className="contact__info-cred">Inspiring Faith Through Words</p>

              <div className="contact__info-row">
                <div className="contact__info-icon">
                  <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </div>
                <div>
                  <p className="contact__info-label">Email</p>
                  <p className="contact__info-val">info@rainandrevelation.com</p>
                </div>
              </div>

              <div className="contact__info-row">
                <div className="contact__info-icon">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
                </div>
                <div>
                  <p className="contact__info-label">Response Time</p>
                  <p className="contact__info-val">We respond within 24 hours</p>
                </div>
              </div>

              <div className="contact__socials">
                <a href="#" className="social-btn" aria-label="Facebook">
                  <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
                <a href="#" className="social-btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                </a>
              </div>

              <div style={{ marginTop: "24px", padding: "20px", background: "var(--blush-mid)", borderRadius: "12px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--brown-mid)", marginBottom: "8px" }}>
                  Manuscript Submission
                </p>
                <p style={{ fontSize: "0.9rem", color: "var(--brown-mid)", lineHeight: 1.6, marginBottom: "12px" }}>
                  At this time, we only publish non-fiction manuscripts. Ready to submit? We review within 7–10 business days.
                </p>
                <a href="/submit-manuscript" className="btn btn--primary" style={{ fontSize: "12px", padding: "8px 20px" }}>
                  Submit Your Manuscript
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
