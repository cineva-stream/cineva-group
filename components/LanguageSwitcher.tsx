"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icons";
import { useLanguage } from "@/lib/LanguageContext";
import type { Locale } from "@/lib/content";

export function FlagID({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round((size * 14) / 20)} viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#FFFFFF" />
      <path d="M0 2a2 2 0 012-2h16a2 2 0 012 2v5H0z" fill="#DC2626" />
      <rect x=".5" y=".5" width="19" height="13" rx="1.5" fill="none" stroke="rgba(17,24,39,.14)" />
    </svg>
  );
}

export function FlagUK({ size = 18 }: { size?: number }) {
  const clipId = useId();
  return (
    <svg width={size} height={Math.round((size * 14) / 20)} viewBox="0 0 20 14" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect width="20" height="14" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="20" height="14" fill="#1E3A8A" />
        <path d="M0 0l20 14M20 0L0 14" stroke="#fff" strokeWidth="3" />
        <path d="M0 0l20 14M20 0L0 14" stroke="#DC2626" strokeWidth="1" />
        <path d="M10 0v14M0 7h20" stroke="#fff" strokeWidth="4.4" />
        <path d="M10 0v14M0 7h20" stroke="#DC2626" strokeWidth="2.4" />
      </g>
      <rect x=".5" y=".5" width="19" height="13" rx="1.5" fill="none" stroke="rgba(17,24,39,.14)" />
    </svg>
  );
}

const OPTIONS: { code: Locale; short: string; name: string; Flag: typeof FlagID }[] = [
  { code: "id", short: "ID", name: "Indonesia", Flag: FlagID },
  { code: "en", short: "EN", name: "English", Flag: FlagUK },
];

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.code === lang) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang" ref={ref}>
      <button
        type="button"
        className="lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.langAria}
        onClick={() => setOpen((v) => !v)}
      >
        <current.Flag size={16} />
        <span>{current.short}</span>
        <Icon name="chevron-down" size={16} />
      </button>
      {open && (
        <ul className="lang-menu" role="listbox" aria-label={t.nav.langAria}>
          {OPTIONS.map((o) => (
            <li key={o.code} role="option" aria-selected={o.code === lang}>
              <button
                type="button"
                className={o.code === lang ? "is-active" : ""}
                onClick={() => {
                  setLang(o.code);
                  setOpen(false);
                }}
              >
                <o.Flag size={16} />
                <span>{o.name}</span>
                {o.code === lang && <Icon name="check" size={16} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
