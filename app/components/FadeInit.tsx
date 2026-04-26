"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function FadeInit() {
  const pathname = usePathname();

  useEffect(() => {
    // Small delay to ensure DOM is painted
    const timer = setTimeout(() => {
      const els = document.querySelectorAll(".fade-up");
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0, rootMargin: "0px 0px -40px 0px" }
      );
      els.forEach((el) => io.observe(el));
      return () => io.disconnect();
    }, 50);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
