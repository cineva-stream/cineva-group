"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/LanguageContext";

// Animasi muncul saat di-scroll. Tanpa JS, semua konten tetap terlihat.
export default function ScrollReveal() {
  const { lang } = useLanguage();

  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );

    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });

    const raf = requestAnimationFrame(() => root.classList.add("has-reveal"));
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [lang]);

  return null;
}
