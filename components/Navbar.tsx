"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";
import LanguageSwitcher, { FlagID, FlagUK } from "./LanguageSwitcher";
import { ORG_URL, STREAM_SITE_URL } from "@/lib/site";
import { useLanguage } from "@/lib/LanguageContext";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
        <div className="wrap nav-inner">
          <a href="#" className="brand" aria-label={t.nav.brandAria} onClick={() => setOpen(false)}>
            <img src="/logo-mark.png" alt="" width={28} height={28} />
            <span>
              Cineva <span className="brand-sub">Group</span>
            </span>
          </a>

          <nav className="nav-links" aria-label={t.nav.mainNavAria}>
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <LanguageSwitcher />
            <a className="nav-gh" href={ORG_URL} target="_blank" rel="noreferrer" aria-label="GitHub Cineva Group">
              <Icon name="github" size={16} />
              <span>GitHub</span>
            </a>
            <a className="btn btn-primary btn-sm" href={STREAM_SITE_URL} target="_blank" rel="noreferrer">
              {t.nav.cta}
              <Icon name="external" size={16} />
            </a>
          </div>

          <button
            type="button"
            className="menu-btn"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </header>

      <div
        className={`nav-mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="nav-mobile-content">
          <nav className="nav-mobile-links" aria-label={t.nav.mobileNavAria}>
            {t.nav.links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav-mobile-lang" role="group" aria-label={t.nav.langAria}>
            <button
              type="button"
              className={`nav-mobile-lang-btn${lang === "id" ? " is-active" : ""}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setLang("id")}
            >
              <FlagID size={18} />
              <span>Indonesia</span>
            </button>
            <button
              type="button"
              className={`nav-mobile-lang-btn${lang === "en" ? " is-active" : ""}`}
              tabIndex={open ? 0 : -1}
              onClick={() => setLang("en")}
            >
              <FlagUK size={18} />
              <span>English</span>
            </button>
          </div>

          <div className="nav-mobile-cta">
            <a
              className="btn btn-primary btn-block"
              href={STREAM_SITE_URL}
              target="_blank"
              rel="noreferrer"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              {t.nav.cta}
              <Icon name="external" size={16} />
            </a>
            <a
              className="btn btn-secondary btn-block"
              href={ORG_URL}
              target="_blank"
              rel="noreferrer"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <Icon name="github" size={16} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
