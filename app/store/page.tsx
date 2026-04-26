"use client";
import Link from "next/link";

export default function StorePage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Resources</p>
        <h1 className="page-hero__title">The <em>Store</em></h1>
        <p className="page-hero__desc">
          Discover resources to help you on your writing journey — courses, webinars, and tools
          designed to help you finish what God started.
        </p>
      </div>

      <section className="section">
        <div className="section__inner">
          {/* Unstuck Course */}
          <div className="expertise__card fade-up" style={{ maxWidth: 680, margin: "0 auto 48px", padding: "40px", textAlign: "center" }}>
            <span style={{
              display: "inline-block", background: "var(--pink-dark)", color: "#fff",
              fontSize: "11px", fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase",
              borderRadius: "20px", padding: "4px 14px", marginBottom: "20px"
            }}>New Course · Featured</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 600, marginBottom: "8px", color: "var(--brown)" }}>Unstuck</h2>
            <p style={{ fontStyle: "italic", color: "var(--pink-dark)", marginBottom: "16px" }}>
              Breaking the Spiritual Resistance to Finish Your Book
            </p>
            <p style={{ color: "var(--brown-mid)", lineHeight: 1.75, marginBottom: "20px" }}>
              You didn&apos;t lose the call. You encountered resistance. This focused, Spirit-led mini-course will help
              you identify what&apos;s really blocking your manuscript, break agreement with delay, and realign with
              God&apos;s original instruction — so you can finish what He asked you to begin.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginBottom: "24px" }}>
              {["Focused Content", "15–20 min Lessons", "Live via Zoom", "Replays Available", "Spiritual Breakthrough"].map((f) => (
                <span key={f} style={{
                  background: "var(--blush-mid)", color: "var(--brown-mid)",
                  fontSize: "11px", fontWeight: 700, letterSpacing: ".08em",
                  borderRadius: "20px", padding: "4px 12px"
                }}>{f}</span>
              ))}
            </div>
            <p style={{ fontSize: "2rem", fontWeight: 800, color: "var(--brown)", marginBottom: "24px" }}>$37</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://buy.stripe.com/bJe8wR8Nv3MwdG6geZ5Rm06" target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                Enroll Now
              </a>
              <Link href="/courses" className="btn btn--outline">Learn More</Link>
            </div>
          </div>

          {/* Ready Set Write Webinar */}
          <div className="expertise__card fade-up fade-up--d1" style={{ maxWidth: 680, margin: "0 auto", padding: "40px", textAlign: "center" }}>
            <span style={{
              display: "inline-block", background: "var(--brown-mid)", color: "#fff",
              fontSize: "11px", fontWeight: 700, letterSpacing: ".15em", textTransform: "uppercase",
              borderRadius: "20px", padding: "4px 14px", marginBottom: "20px"
            }}>On-Demand Webinar</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.2rem", fontWeight: 600, marginBottom: "16px", color: "var(--brown)" }}>
              Ready. Set. Write!!!
            </h2>
            <p style={{ color: "var(--brown-mid)", lineHeight: 1.75, marginBottom: "20px" }}>
              A comprehensive webinar designed to help you overcome writer&apos;s block, develop your unique voice,
              and create compelling narratives that resonate with your audience. Watch at your own convenience
              with lifetime access.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginBottom: "24px" }}>
              {["Self-Paced", "Comprehensive", "Lifetime Access"].map((f) => (
                <span key={f} style={{
                  background: "var(--blush-mid)", color: "var(--brown-mid)",
                  fontSize: "11px", fontWeight: 700, letterSpacing: ".08em",
                  borderRadius: "20px", padding: "4px 12px"
                }}>{f}</span>
              ))}
            </div>
            <Link href="/contact" className="btn btn--primary">Get Access</Link>
          </div>
        </div>
      </section>
    </>
  );
}
