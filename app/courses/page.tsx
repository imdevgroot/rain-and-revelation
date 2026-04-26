"use client";
import Link from "next/link";

export default function CoursesPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Spirit-Led Training</p>
        <h1 className="page-hero__title">Courses &amp; <em>Coaching</em></h1>
        <p className="page-hero__desc">
          Break through spiritual resistance and finish your book. Our courses are focused, anointed, and
          designed to get you moving in obedience.
        </p>
      </div>

      {/* Featured Course */}
      <section className="section">
        <div className="section__inner">
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            <div className="expertise__card fade-up" style={{ padding: "48px", textAlign: "center" }}>
              <span style={{
                display: "inline-block", background: "var(--pink-dark)", color: "#fff",
                fontSize: "11px", fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase",
                borderRadius: "20px", padding: "5px 16px", marginBottom: "24px"
              }}>New Course · Live Mini-Course</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 600, marginBottom: "8px", color: "var(--brown)" }}>Unstuck</h2>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontStyle: "italic", color: "var(--pink-dark)", marginBottom: "24px" }}>
                Breaking the Spiritual Resistance to Finish Your Book
              </p>
              <p style={{ color: "var(--brown-mid)", lineHeight: 1.75, marginBottom: "24px" }}>
                You didn&apos;t lose the call. You encountered resistance. If you started your book in obedience but now
                feel stuck, discouraged, or unsure how to move forward, this isn&apos;t a writing problem — it&apos;s a
                spiritual one.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginBottom: "32px" }}>
                {["March 26, 2026", "12 PM HST · 3 PM PST · 6 PM EST", "Live via Zoom", "Replays Available"].map((item) => (
                  <span key={item} style={{
                    background: "var(--blush-mid)", color: "var(--brown-mid)",
                    fontSize: "12px", fontWeight: 700, letterSpacing: ".08em",
                    borderRadius: "20px", padding: "6px 14px"
                  }}>{item}</span>
                ))}
              </div>

              <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "16px", color: "var(--brown)" }}>In this course, you will:</h3>
              <ul style={{ textAlign: "left", maxWidth: 480, margin: "0 auto 32px", color: "var(--brown-mid)", lineHeight: 1.8, paddingLeft: "20px" }}>
                <li>Discern whether the resistance is fear, warfare, or timing</li>
                <li>Reclaim spiritual authority over your manuscript</li>
                <li>Break agreements with perfectionism and delay</li>
                <li>Restore clarity, confidence, and peace</li>
                <li>Move forward with obedience and momentum</li>
              </ul>

              <p style={{ color: "var(--brown-mid)", fontStyle: "italic", marginBottom: "8px", fontSize: "0.9rem" }}>
                Short. Focused. Anointed. Each lesson is 15–20 minutes and designed to help you get unstuck — spiritually first, then practically.
              </p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontStyle: "italic", color: "var(--pink-dark)", marginBottom: "32px" }}>
                &ldquo;The hands that laid the foundation will also finish it.&rdquo; — Zechariah 4:9
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", alignItems: "center" }}>
                <a href="https://buy.stripe.com/bJe8wR8Nv3MwdG6geZ5Rm06" target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                  Enroll Now — $37
                </a>
                <Link href="/store" className="btn btn--outline">View All Resources</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* On-Demand Webinar */}
      <section className="section section--alt">
        <div className="section__inner" style={{ textAlign: "center" }}>
          <p className="section__eyebrow fade-up">On-Demand</p>
          <h2 className="section__title fade-up">Ready. Set. <em>Write!!!</em></h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 32px" }} />
          <p className="fade-up" style={{ maxWidth: 600, margin: "0 auto 16px", color: "var(--brown-mid)", lineHeight: 1.75 }}>
            A comprehensive webinar designed to help you overcome writer&apos;s block, develop your unique voice,
            and create compelling narratives that resonate with your audience.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginBottom: "32px" }} className="fade-up">
            {["Self-Paced Learning", "Comprehensive Content", "Lifetime Access"].map((item) => (
              <span key={item} style={{
                background: "var(--pink)", color: "var(--brown)", fontSize: "12px", fontWeight: 700,
                borderRadius: "20px", padding: "6px 14px"
              }}>{item}</span>
            ))}
          </div>
          <Link href="/contact" className="btn btn--primary fade-up">Get Access</Link>
        </div>
      </section>
    </>
  );
}
