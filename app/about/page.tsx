"use client";
import Link from "next/link";

export default function AboutPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Who We Are</p>
        <h1 className="page-hero__title">About <em>Rain &amp; Revelation</em></h1>
        <p className="page-hero__desc">
          A Spirit-led publishing company birthed from the very breath of God, called to partner with
          Kingdom writers who carry a message from the Father&apos;s heart.
        </p>
      </div>

      <section className="section">
        <div className="section__inner">
          <div className="about__grid">
            <div className="about__photo-wrap fade-up">
              <div className="about__photo">
                <span className="about__photo-initials">R&amp;R</span>
              </div>
              <div className="about__photo-accent" />
            </div>
            <div className="about__text">
              <p className="section__eyebrow fade-up">Our Story</p>
              <h2 className="section__title fade-up">Rain &amp; Revelation<br /><em>Publishing</em></h2>
              <div className="section__divider fade-up" />
              <p className="about__para fade-up">
                Rain &amp; Revelation Publishing is a <strong>Spirit-led publishing company</strong> birthed from the
                very breath of God. We are called to partner with Kingdom writers who carry a message from the
                Father&apos;s heart — books filled with divine insight, revelation, and inspiration.
              </p>
              <p className="about__para fade-up">
                Our mission is to nurture and amplify faith-filled voices, helping authors steward their
                God-given assignments with excellence. Guided by the Holy Spirit and rooted in professional
                integrity, we transform powerful <strong>God-breathed visions</strong> into beautifully crafted
                publications that shift atmospheres, change lives, and leave a legacy for generations to come.
              </p>
              <p className="about__para fade-up">
                We believe every Kingdom author has a God-given message that is meant to bring healing,
                deliverance, and transformation to the nations. Every step we take is covered in prayer,
                guided by the Holy Spirit, and aligned with Kingdom purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="section__inner">
          <p className="section__eyebrow fade-up" style={{ textAlign: "center" }}>Our Founder</p>
          <h2 className="section__title fade-up" style={{ textAlign: "center" }}>A <em>Journey</em> of Faith</h2>
          <div className="section__divider fade-up" style={{ margin: "0 auto 40px" }} />
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p className="about__para fade-up">
              Our founder was first published at the age of 15 in her small-town newspaper, never imagining the
              writing journey God had planned for her. In 2019, she released her first best-selling book, and since
              then, the Lord has graced her to write and publish several more, including multiple bestsellers.
            </p>
            <p className="about__para fade-up">
              From writing poetry to authoring books that have brought healing and transformation, she walks boldly
              in the writing mantle God has placed on her life. Today, she is commissioned to help others do the same.
            </p>
            <p className="about__para fade-up">
              From the ideas God places in your heart to the moment you hold your finished book in your hands —
              she is here to walk with you every step of the way.
            </p>
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }} className="fade-up">
            <Link href="/contact" className="btn btn--primary">Book a Session</Link>
          </div>
        </div>
      </section>
    </>
  );
}
