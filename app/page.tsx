"use client";
import { useEffect, useState } from "react";

function useFadeUp() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    const io  = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open,    setOpen]    = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav__inner">
          <a href="#home" className="nav__logo" onClick={close}>Dr. <span>Stephanie</span></a>
          <ul className="nav__links">
            <li><a href="#about">About</a></li>
            <li><a href="#expertise">Expertise</a></li>
            <li><a href="#brave">BRAVE Series</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <a href="#brave" className="nav__cta">Get the Book</a>
          <button className={`nav__burger${open ? " open" : ""}`} aria-label="Menu" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`nav__drawer${open ? " open" : ""}`}>
        <a href="#about"     onClick={close}>About</a>
        <a href="#expertise" onClick={close}>Expertise</a>
        <a href="#brave"     onClick={close}>BRAVE Series</a>
        <a href="#contact"   onClick={close}>Contact</a>
        <a href="#brave" className="btn btn--primary" onClick={close}>Get the Book</a>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__inner">
        <div className="hero__text-card">
          <span className="hero__eyebrow">PhD, MSW &nbsp;·&nbsp; Christian Life Coach &nbsp;·&nbsp; Author</span>
          <h1 className="hero__title">
            Expert.&nbsp;<em>Author.</em><br />Christian Life Coach.
          </h1>
          <p className="hero__name">Dr. Stephanie Clark Rhoe</p>
          <p className="hero__desc">
            Empowering individuals to embrace self-acceptance, set meaningful goals, and unlock their full potential
            through faith, social emotional learning, and decades of transformative experience.
          </p>
          <div className="hero__btns">
            <a href="#about" className="btn btn--primary">Learn More</a>
            <a href="#brave" className="btn btn--outline">BRAVE Series</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hello() {
  return (
    <section id="hello" className="section section--alt">
      <div className="section__inner">
        <div className="hello__content fade-up">
          <p className="section__eyebrow">Welcome</p>
          <h2 className="hello__italic">
            Hello, I am <span>Dr. Stephanie</span>
          </h2>
          <div className="section__divider" />
          <p className="hello__text">
            My work delves into the heart of human connection, guiding people to embrace the fullness of their
            strengths, imperfections, and God-given purpose. Through faith, professional expertise, and genuine
            care, I help individuals break free from the bitterness and resentment that hinders growth.
          </p>
          <p className="hello__text">
            Whether through coaching, writing, or teaching, my mission remains constant: to empower every
            person I encounter to live a brave, purposeful, and deeply fulfilling life.
          </p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner">
        <div className="about__grid">
          <div className="about__photo-wrap fade-up">
            <div className="about__photo">
              <span className="about__photo-initials">SCR</span>
            </div>
            <div className="about__photo-accent" />
          </div>
          <div className="about__text">
            <p className="section__eyebrow fade-up">About the Author</p>
            <h2 className="section__title fade-up fade-up--d1">Stephanie Clark Rhoe,<br /><em>PhD, MSW</em></h2>
            <div className="section__divider fade-up fade-up--d1" />
            <p className="about__para fade-up fade-up--d1">
              Stephanie Clark Rhoe is a woman of many passions and talents, with an incredible journey spanning over
              thirty years in <strong>governmental forensic mental health</strong>, clinical therapy, and the mental
              health fields. Throughout her career, she worked closely with struggling youth and their families,
              witnessing firsthand the unique challenges faced by those from low socioeconomic backgrounds.
            </p>
            <p className="about__para fade-up fade-up--d2">
              Driven by her experiences and observations, Dr. Clark Rhoe became a trailblazer advocating for
              <strong> public policy reform</strong> and addressing social and emotional learning in secondary
              education. Her doctoral studies in public policy and administration focused on political action and
              advocacy, paving the way for her remarkable career in social work.
            </p>
            <p className="about__para fade-up fade-up--d2">
              As a <strong>Social Emotional Learning (SEL) expert</strong>, she has touched the lives of countless
              individuals, empowering them to embrace self-acceptance, set meaningful goals, and unlock their full
              potential. Beyond her professional achievements, Dr. Clark Rhoe is an accomplished author, Bible
              counselor, and teacher, impacting lives through her guidance and wisdom.
            </p>
            <p className="about__para fade-up fade-up--d3">
              Her faith in Jesus Christ remains at the core of her worldview, infusing her work, volunteerism, and
              personal life with moral values and ethics. A Christian influencer, she excels in coaching women on
              leadership and discipleship, guiding others to find their voices and strengths. She is a devoted wife,
              loving mother, doting grandmother, and an inspiring leader residing in Southern California.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  const cards = [
    {
      name: "Mental Health Advocacy",
      desc: "Dr. Stephanie is a passionate advocate for mental health awareness and destigmatization. Her expertise in fostering positive mental wellbeing has been instrumental in driving impactful social change throughout her three-decade career.",
      icon: (
        <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" /></svg>
      ),
    },
    {
      name: "Social & Emotional Skills Development",
      desc: "With a comprehensive understanding of social and emotional skills, Dr. Stephanie has been actively involved in developing strategies and programs to nurture these essential skills in individuals of all ages across diverse communities.",
      icon: (
        <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
      ),
    },
    {
      name: "Forensic Mental Health",
      desc: "Drawing from her extensive background in forensic mental health, Dr. Stephanie has been a driving force in advocating for the rights and well-being of individuals entangled in complex mental health and legal intersections.",
      icon: (
        <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
      ),
    },
  ];

  return (
    <section id="expertise" className="section section--alt">
      <div className="section__inner">
        <p className="section__eyebrow fade-up">Areas of Excellence</p>
        <h2 className="section__title fade-up">Fields of <em>Expertise</em></h2>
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
      </div>
    </section>
  );
}

function Brave() {
  return (
    <section id="brave" className="brave">
      <div className="brave__inner">
        <span className="brave__label fade-up">New Self-Study Program</span>
        <h2 className="brave__title fade-up">
          Join the BRAVE<br />Self-Study Series
        </h2>
        <p className="brave__desc fade-up">
          The BRAVE Series is an empowering self-study program designed to inspire and motivate you on your
          personal growth journey. With a captivating full program as well as individual modules dedicated to each
          letter in BRAVE, you will be helped to unlock your true potential.
        </p>
        <a href="https://www.thisisdrstephanie.com/store" target="_blank" rel="noopener noreferrer" className="btn btn--white fade-up">
          Check It Out
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="section__inner">
        <p className="section__eyebrow fade-up">Get in Touch</p>
        <h2 className="section__title fade-up">Contact <em>Dr. Stephanie</em></h2>
        <div className="section__divider fade-up" />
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
              <label className="form__label">Email</label>
              <input type="email" className="form__input" placeholder="jane@example.com" required />
            </div>
            <div className="form__group">
              <label className="form__label">Message</label>
              <textarea className="form__textarea" placeholder="How can Dr. Stephanie help you?" required />
            </div>
            <button type="submit" className="btn btn--primary" style={{ alignSelf: "flex-start" }}>
              {status === "sent" ? "Message Sent!" : "Send Message"}
            </button>
          </form>

          <div className="contact__info fade-up fade-up--d1">
            <p className="contact__info-name">Dr. Stephanie Clark Rhoe</p>
            <p className="contact__info-cred">PhD, MSW &nbsp;|&nbsp; Christian Life Coach &amp; Expert Author</p>

            <div className="contact__info-row">
              <div className="contact__info-icon">
                <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l1.8-1.8a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </div>
              <div>
                <p className="contact__info-label">Phone</p>
                <p className="contact__info-val">909-213-2630</p>
              </div>
            </div>

            <div className="contact__info-row">
              <div className="contact__info-icon">
                <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
              </div>
              <div>
                <p className="contact__info-label">Email</p>
                <p className="contact__info-val">Stephanie@ThislsDrStephanie.com</p>
              </div>
            </div>

            <div className="contact__socials">
              {/* LinkedIn */}
              <a href="#" className="social-btn" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              {/* Facebook */}
              <a href="#" className="social-btn" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="social-btn" aria-label="Instagram">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </a>
              {/* X / Twitter */}
              <a href="#" className="social-btn" aria-label="X">
                <svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__logo">Dr. <span>Stephanie</span> Clark Rhoe</p>
      <p>2025 by Discover Designs &nbsp;|&nbsp; All Rights Reserved</p>
    </footer>
  );
}

export default function Home() {
  useFadeUp();
  return (
    <>
      <Nav />
      <Hero />
      <Hello />
      <About />
      <Expertise />
      <Brave />
      <Contact />
      <Footer />
    </>
  );
}
