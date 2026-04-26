import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <Image src="/logo.png" alt="Rain & Revelation Publishing" width={120} height={120} style={{ objectFit: "contain", width: "120px", height: "120px", filter: "drop-shadow(0 4px 16px rgba(201,160,48,0.25))" }} />
        <p className="footer__logo" style={{ margin: 0 }}>Rain &amp; <span>Revelation</span> Publishing</p>
      </div>
      <div className="footer__links">
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/courses">Courses</Link>
        <Link href="/events">Events</Link>
        <Link href="/featured-authors">Featured Authors</Link>
        <Link href="/store">Store</Link>
        <Link href="/submit-manuscript">Submit Manuscript</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <p>Inspiring Faith Through Words &nbsp;|&nbsp; &copy; 2026 Rain &amp; Revelation Publishing. All rights reserved.</p>
    </footer>
  );
}
