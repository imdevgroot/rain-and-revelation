"use client";
import Link from "next/link";

const packages = [
  {
    name: "1-on-1 Consultation",
    desc: "A focused session to discuss your manuscript, publishing goals, and the best path forward. Ideal for authors who need clarity and direction before committing to a full package.",
    badge: "Available",
  },
  {
    name: "Manuscript Review",
    desc: "Our manuscript review offers a thorough and insightful service, providing authors with constructive feedback to enhance the quality and Kingdom impact of their work.",
    badge: "Popular",
  },
  {
    name: "Silver Package",
    desc: "An entry-level publishing package covering the essentials: manuscript evaluation, basic editing, cover design, interior formatting, and print-on-demand setup.",
    badge: "",
  },
  {
    name: "Gold Package",
    desc: "A comprehensive publishing solution including full developmental editing, professional cover design, interior layout, e-book conversion, and publishing on major platforms.",
    badge: "",
  },
  {
    name: "Platinum Package",
    desc: "Our premium offering — everything in Gold plus Spirit-led marketing strategy, social media assets, author branding, and a launch plan to maximize your book&apos;s Kingdom reach.",
    badge: "Best Value",
  },
  {
    name: "Diamond Package",
    desc: "The full experience. Includes all Platinum services plus priority support, a website or landing page, press release, and ongoing consultation for your entire publishing journey.",
    badge: "All-In",
  },
];

export default function ServicesPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">What We Offer</p>
        <h1 className="page-hero__title">Our <em>Services</em></h1>
        <p className="page-hero__desc">
          At Rain &amp; Revelation Publishing, we guide you from manuscript to marketplace. We offer writing support,
          professional editing, custom cover design, interior formatting, and publishing assistance for both
          print and digital books.
        </p>
      </div>

      <section className="section section--light">
        <div className="section__inner">
          <p className="section__eyebrow fade-up" style={{ textAlign: "center" }}>How We Support Your Journey</p>
          <h2 className="section__title fade-up" style={{ textAlign: "center" }}>Every <em>Stage</em> Covered</h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 48px" }} />
          <div className="expertise__grid">
            {[
              { title: "Writing &amp; Publishing Coach", desc: "Personalized guidance and support to help authors develop their manuscripts and achieve writing goals, with expert assistance throughout the entire publishing process providing support every step of the way." },
              { title: "Manuscript Review", desc: "Our manuscript review offers a thorough and insightful service, providing authors with constructive feedback to enhance the quality of their work and position it for Kingdom impact." },
              { title: "Strategic Game Plan", desc: "Personalized consultations offering professional guidance to assist authors in crafting strategic game plans and developing effective publishing strategies aligned with their Kingdom assignment." },
            ].map((s, i) => (
              <div key={s.title} className={`expertise__card fade-up fade-up--d${i + 1}`}>
                <h3 className="expertise__name" dangerouslySetInnerHTML={{ __html: s.title }} />
                <p className="expertise__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <p className="section__eyebrow fade-up" style={{ textAlign: "center" }}>Publishing Packages</p>
          <h2 className="section__title fade-up" style={{ textAlign: "center" }}>Select the <em>Right Fit</em></h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 48px" }} />
          <div className="expertise__grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {packages.map((p, i) => (
              <div key={p.name} className={`expertise__card fade-up fade-up--d${(i % 3) + 1}`} style={{ position: "relative" }}>
                {p.badge && (
                  <span style={{
                    position: "absolute", top: "16px", right: "16px",
                    background: "var(--pink-dark)", color: "#fff",
                    fontSize: "10px", fontWeight: 700, letterSpacing: ".1em",
                    textTransform: "uppercase", borderRadius: "20px", padding: "3px 10px"
                  }}>{p.badge}</span>
                )}
                <h3 className="expertise__name">{p.name}</h3>
                <p className="expertise__desc" dangerouslySetInnerHTML={{ __html: p.desc }} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }} className="fade-up">
            <Link href="/contact" className="btn btn--primary">Book a Consultation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
