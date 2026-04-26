"use client";
import Link from "next/link";
import Image from "next/image";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <div className="hero__text-card">
          {/* Hero wordmark logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
            <Image
              src="/logo-hero.png"
              alt="Rain & Revelation Publishing House"
              width={520}
              height={280}
              priority
              style={{
                objectFit: "contain",
                maxWidth: "min(520px, 88vw)",
                height: "auto",
                filter: "drop-shadow(0 12px 40px rgba(201,160,48,0.25))",
              }}
            />
          </div>
          <div className="hero__divider" />
          <p className="hero__desc">
            Our mission is to release Spirit-led books that carry the breath of God, bringing healing,
            deliverance, and transformation to the nations.
          </p>
          <div className="hero__btns">
            <Link href="/about" className="btn btn--primary">Learn More</Link>
            <Link href="/contact" className="btn btn--outline">Book a Session</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="section section--light">
      <div className="section__inner">
        <div className="hello__content fade-up">
          <p className="section__eyebrow">Welcome</p>
          <h2 className="hello__italic">
            Why Choose <span>Rain &amp; Revelation?</span>
          </h2>
          <div className="section__divider" />
          <p className="hello__text">
            Because we do more than publish — we equip. As a prophetic writing coach, we help you birth your
            God-given message with clarity and boldness. Through detailed manuscript reviews, publishing services,
            and Spirit-led marketing strategies, we walk with you from idea to impact.
          </p>
          <p className="hello__text">
            Every step is covered in prayer, guided by the Holy Spirit, and aligned with Kingdom purpose.
            Your story deserves to be told — and we are here to make sure it reaches the nations.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const cards = [
    {
      name: "Professional Publishing",
      desc: "Complete publishing packages from consultation to final publication. Editing, design, formatting, and distribution — all covered.",
      icon: <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
    },
    {
      name: "Faith-Centered Coaching",
      desc: "Every project guided by Christian values and principles. As a prophetic writing coach, we help you birth your God-given message with clarity and boldness.",
      icon: <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" /></svg>,
    },
    {
      name: "Expert Guidance",
      desc: "Personalized support throughout your entire publishing journey — from manuscript review and strategic game plans to Spirit-led marketing strategies.",
      icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>,
    },
  ];

  return (
    <section className="section">
      <div className="section__inner">
        <p className="section__eyebrow fade-up">What We Offer</p>
        <h2 className="section__title fade-up">Our <em>Services</em></h2>
        <div className="section__divider fade-up" />
        <div className="expertise__grid">
          {cards.map((c, i) => (
            <div key={c.name} className={`expertise__card fade-up fade-up--d${i + 1}`}>
              <div className="expertise__icon">{c.icon}</div>
              <h3 className="expertise__name">{c.name}</h3>
              <p className="expertise__desc">{c.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "2.5rem" }} className="fade-up">
          <Link href="/services" className="btn btn--primary">View All Services</Link>
        </div>
      </div>
    </section>
  );
}

function Course() {
  return (
    <section className="brave">
      <div className="brave__inner">
        <span className="brave__label fade-up">Live Mini-Course</span>
        <h2 className="brave__title fade-up">Unstuck</h2>
        <p className="brave__desc fade-up">
          Breaking the Spiritual Resistance to Finish Your Book. You did not lose the call — you encountered
          resistance. This focused, Spirit-led mini-course will help you identify what is really blocking your
          manuscript and realign with God&apos;s original instruction.
        </p>
        <Link href="/courses" className="btn btn--white fade-up">Learn More</Link>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="section section--light">
      <div className="section__inner" style={{ textAlign: "center" }}>
        <p className="section__eyebrow fade-up">Take the First Step</p>
        <h2 className="section__title fade-up">Ready to Share <em>Your Story?</em></h2>
        <div className="section__divider fade-up" />
        <p className="fade-up" style={{ maxWidth: 560, margin: "0 auto 2rem", color: "var(--brown-mid)", lineHeight: 1.75 }}>
          Whether you are just starting or ready to publish, we are here to help you succeed.
          Let us walk with you from idea to impact.
        </p>
        <div className="hero__btns fade-up" style={{ justifyContent: "center" }}>
          <Link href="/contact" className="btn btn--primary">Book a Session</Link>
          <Link href="/submit-manuscript" className="btn btn--outline">Submit Your Manuscript</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
return (
    <>
      <Hero />
      <Why />
      <Services />
      <Course />
      <CTA />
    </>
  );
}
