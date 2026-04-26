"use client";
import Link from "next/link";

const testimonials = [
  {
    initial: "S",
    name: "Susan McDonald",
    text: "Rain & Revelation Publishing is patient, Spirit-filled, and truly guided by God. I highly recommend their services to everyone. God bless you all!",
  },
  {
    initial: "D",
    name: "Deborah P.",
    text: "I so enjoyed the course! I was inspired by the teaching on the importance of allowing the Holy Spirit to lead in the writing process. I'm grateful for the replays, which let me revisit the teachings and absorb everything I need. Thank you!",
  },
  {
    initial: "S",
    name: "Shawna H.",
    text: "I loved the worship music during the writing portion of the course.",
  },
  {
    initial: "J",
    name: "Jeanette",
    text: "An amazing consultant and guidance counselor through the publishing services. Able to help me move my thoughts from writing into active publishing. Offers great avenues of publishing that will fit your personal need. Many key elements you can utilize to get you headed on the right path and even to completion if you take that full route. I love that she leaves it up to you on which route you want to take and still offers her assistance at a well-rounded capacity.",
  },
];

export default function TestimonialsPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">What Authors Are Saying</p>
        <h1 className="page-hero__title">Testimonials &amp; <em>Reviews</em></h1>
        <p className="page-hero__desc">
          Hear from authors whose lives and manuscripts have been transformed through our courses and services.
        </p>
      </div>

      <section className="section">
        <div className="section__inner">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`expertise__card fade-up fade-up--d${(i % 3) + 1}`} style={{ position: "relative" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: "var(--pink-dark)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 600,
                  marginBottom: "16px"
                }}>{t.initial}</div>
                <p style={{ color: "var(--brown-mid)", lineHeight: 1.75, fontStyle: "italic", marginBottom: "16px" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--pink-dark)" }}>
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }} className="fade-up">
            <Link href="/contact" className="btn btn--primary">Start Your Journey</Link>
          </div>
        </div>
      </section>
    </>
  );
}
