"use client";
import Link from "next/link";

const authors = [
  {
    initials: "SM",
    name: "Susan McDonald",
    title: "Ordained Minister &amp; Legal Advocate",
    bio: "Susan McDonald is an ordained minister through Joan Hunter Ministries and Heaven on Earth Ministries International under Pastor Deusdedit Bagume. A former drug addict, she now serves as a legal advocate at the Lovelady Center and the Alabama Pardon and Parole Board, helping men, women and families rebuild their lives after addiction, incarceration, and trauma. Her ministry reaches far beyond the walls of traditional churches. As a member of Katie Souza&apos;s prison ministry team, Susan brings hope and healing to incarcerated men and women. She also travels nationally with Dr. Shanicka Williams and Healing Hands Global Ministries, spreading the gospel and witnessing miraculous transformations. She resides in Alabama, inspiring others with her testimony of God&apos;s redemption and grace.",
    books: ["Extraordinary Love"],
  },
];

export default function FeaturedAuthorsPage() {
return (
    <>
      <div className="page-hero">
        <p className="page-hero__eyebrow">Kingdom Voices</p>
        <h1 className="page-hero__title">Featured <em>Authors</em></h1>
        <p className="page-hero__desc">
          Discover inspiring books from faith-based authors who are sharing their God-given stories with the world.
        </p>
      </div>

      <section className="section">
        <div className="section__inner">
          {authors.map((a) => (
            <div key={a.name} className="about__grid fade-up" style={{ marginBottom: "64px" }}>
              <div className="about__photo-wrap">
                <div className="about__photo">
                  <span className="about__photo-initials">{a.initials}</span>
                </div>
                <div className="about__photo-accent" />
              </div>
              <div className="about__text">
                <p className="section__eyebrow">Featured Author</p>
                <h2 className="section__title" dangerouslySetInnerHTML={{ __html: a.name }} />
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", color: "var(--pink-dark)", marginBottom: "16px", fontSize: "1.1rem" }} dangerouslySetInnerHTML={{ __html: a.title }} />
                <div className="section__divider" />
                <p className="about__para" dangerouslySetInnerHTML={{ __html: a.bio }} />
                {a.books.length > 0 && (
                  <div style={{ marginTop: "20px" }}>
                    <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--brown-mid)", marginBottom: "8px" }}>Featured Books</p>
                    {a.books.map((b) => (
                      <span key={b} style={{
                        display: "inline-block", background: "var(--blush-mid)", color: "var(--brown)",
                        borderRadius: "20px", padding: "6px 16px", fontSize: "13px", fontWeight: 600,
                        marginRight: "8px"
                      }}>{b}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div style={{ textAlign: "center" }} className="fade-up">
            <p style={{ color: "var(--brown-mid)", marginBottom: "24px" }}>Are you a faith-based author? We would love to feature your work.</p>
            <Link href="/contact" className="btn btn--primary">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
