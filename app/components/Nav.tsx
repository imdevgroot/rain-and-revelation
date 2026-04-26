"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const LINKS = [
  { label: "Home",            href: "/" },
  { label: "About",           href: "/about" },
  { label: "Services",        href: "/services" },
  { label: "Courses",         href: "/courses" },
  { label: "Events",          href: "/events" },
  { label: "Featured Authors",href: "/featured-authors" },
  { label: "Testimonials",    href: "/testimonials" },
  { label: "Store",           href: "/store" },
  { label: "Contact",         href: "/contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          <Link href="/" className="nav__logo" onClick={close} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Image src="/logo.png" alt="Rain & Revelation Publishing" width={80} height={80} style={{ objectFit: "contain", width: "80px", height: "80px" }} />
            <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
              <span>Rain &amp; <span>Revelation</span></span>
              <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", opacity: 0.65, fontFamily: "'Lato', sans-serif" }}>Publishing</span>
            </span>
          </Link>
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="nav__cta">Book a Session</Link>
          <button
            className={`nav__burger${open ? " open" : ""}`}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`nav__drawer${open ? " open" : ""}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>
        ))}
        <Link href="/contact" className="btn btn--primary" onClick={close}>Book a Session</Link>
      </div>
    </>
  );
}
