"use client";
import Link from "next/link";

const eventTypes = [
  { icon: "✍️", type: "Workshops", desc: "Hands-on learning experiences with practical exercises and immediate feedback.", duration: "2–6 hours" },
  { icon: "📚", type: "Series", desc: "Multi-week guided experiences with ongoing support and accountability.", duration: "4–8 weeks" },
  { icon: "🎙️", type: "Seminars", desc: "Educational presentations on specific topics with Q&A sessions.", duration: "Varies" },
  { icon: "🙏", type: "Prayer &amp; Writing", desc: "Worship and prayer-centered sessions to activate your Kingdom writing assignment.", duration: "Varies" },
];

export default function EventsPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Community &amp; Growth</p>
        <h1 className="page-hero__title">Events &amp; <em>Workshops</em></h1>
        <p className="page-hero__desc">
          Join our community of faith-based writers through workshops, seminars, and networking events
          designed to enhance your writing journey.
        </p>
      </div>

      <section className="section section--alt">
        <div className="section__inner" style={{ textAlign: "center" }}>
          <p className="section__eyebrow fade-up">Upcoming Events</p>
          <h2 className="section__title fade-up">More Events <em>Coming Soon</em></h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 32px" }} />
          <p className="fade-up" style={{ maxWidth: 600, margin: "0 auto 16px", color: "var(--brown-mid)", lineHeight: 1.75 }}>
            We are currently planning new workshops, writing experiences, and community events for the upcoming year.
            Each event is carefully designed to help you grow in your writing journey and connect with fellow
            faith-based authors.
          </p>
          <p className="fade-up" style={{ color: "var(--brown-mid)", fontSize: "0.9rem", marginBottom: "32px" }}>
            Be the first to know when new events are announced — follow us on social media or check back here regularly.
          </p>
          <Link href="/contact" className="btn btn--primary fade-up">Stay in the Loop</Link>
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <p className="section__eyebrow fade-up" style={{ textAlign: "center" }}>Types of Events</p>
          <h2 className="section__title fade-up" style={{ textAlign: "center" }}>What to <em>Expect</em></h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 48px" }} />
          <div className="expertise__grid">
            {eventTypes.map((e, i) => (
              <div key={e.type} className={`expertise__card fade-up fade-up--d${(i % 3) + 1}`}>
                <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{e.icon}</div>
                <h3 className="expertise__name" dangerouslySetInnerHTML={{ __html: e.type }} />
                <p className="expertise__desc">{e.desc}</p>
                <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--pink-dark)", marginTop: "12px" }}>
                  Typical Duration: {e.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
