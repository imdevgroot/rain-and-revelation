"use client";
import { useState } from "react";
import Link from "next/link";

export default function SubmitManuscriptPage() {
const [status, setStatus] = useState<"idle" | "sent">("idle");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Ready to Begin?</p>
        <h1 className="page-hero__title">Submit Your <em>Manuscript</em></h1>
        <p className="page-hero__desc">
          Are you a new author looking for guidance and feedback on your manuscript? You have come to the right place.
          At this time, we only publish <strong>non-fiction manuscripts</strong>. Thank you.
        </p>
      </div>

      <section className="section section--light">
        <div className="section__inner">
          <p className="section__eyebrow fade-up" style={{ textAlign: "center" }}>How It Works</p>
          <h2 className="section__title fade-up" style={{ textAlign: "center" }}>Simple <em>Process</em></h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 48px" }} />
          <div className="expertise__grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {[
              { step: "1", title: "Upload Manuscript", desc: "Submit your manuscript for our professional review and evaluation. Select the service you are interested in and proceed to checkout ($100 review fee)." },
              { step: "2", title: "Initial Review", desc: "We review your submission within 7–10 business days. Every manuscript receives our full, prayer-covered attention." },
              { step: "3", title: "Get Feedback", desc: "Receive detailed feedback and constructive notes on structure, content, and marketability to enhance the quality of your work." },
              { step: "4", title: "Next Steps", desc: "We will reach out to discuss next steps for your publishing journey and the selected service pricing separately." },
            ].map((s, i) => (
              <div key={s.step} className={`expertise__card fade-up fade-up--d${(i % 3) + 1}`} style={{ textAlign: "center" }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "50%",
                  background: "var(--pink-dark)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 700,
                  margin: "0 auto 16px"
                }}>{s.step}</div>
                <h3 className="expertise__name">{s.title}</h3>
                <p className="expertise__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__inner" style={{ maxWidth: 640, margin: "0 auto" }}>
          <div className="expertise__card fade-up" style={{ padding: "40px" }}>
            <p className="section__eyebrow" style={{ marginBottom: "8px" }}>Manuscript Review Fee: $100</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 600, marginBottom: "8px", color: "var(--brown)" }}>
              Submit Your Work
            </h2>
            <p style={{ color: "var(--brown-mid)", marginBottom: "28px", fontSize: "0.9rem" }}>
              We will review your work and provide detailed feedback on structure, content, and marketability.
              Service package pricing is discussed separately after the initial review.
            </p>
            <form style={{ display: "flex", flexDirection: "column", gap: "16px" }} onSubmit={handleSubmit}>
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
                <label className="form__label">Email</label>
                <input type="email" className="form__input" placeholder="jane@example.com" required />
              </div>
              <div className="form__group">
                <label className="form__label">Book Title</label>
                <input type="text" className="form__input" placeholder="Working title" required />
              </div>
              <div className="form__group">
                <label className="form__label">Service Interested In</label>
                <select className="form__input">
                  <option value="">Select a service</option>
                  <option>Manuscript Review</option>
                  <option>1-on-1 Consultation</option>
                  <option>Silver Package</option>
                  <option>Gold Package</option>
                  <option>Platinum Package</option>
                  <option>Diamond Package</option>
                </select>
              </div>
              <div className="form__group">
                <label className="form__label">Brief Description</label>
                <textarea className="form__textarea" placeholder="Tell us briefly what your manuscript is about..." required />
              </div>
              <button type="submit" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
                {status === "sent" ? "Submitted!" : "Submit for Review — $100"}
              </button>
            </form>
          </div>

          <div className="fade-up" style={{ marginTop: "32px", textAlign: "center" }}>
            <p style={{ color: "var(--brown-mid)", marginBottom: "12px" }}>Have questions before submitting?</p>
            <Link href="/contact" className="btn btn--outline">Contact Us First</Link>
          </div>
        </div>
      </section>
    </>
  );
}
