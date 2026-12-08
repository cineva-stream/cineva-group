"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { translations, type Locale } from "./content";

type Dict = (typeof translations)["id"];

interface LanguageContextValue {
  lang: Locale;
  setLang: (next: Locale) => void;
  t: Dict;
}

const STORAGE_KEY = "cineva_group_lang";

function detectSystemLocale(): Locale {
  if (typeof window === "undefined") return "id";
  const nav = window.navigator;
  const raw = (nav.languages?.[0] || nav.language || "").toLowerCase().trim();
  // "id", "id-id" (modern) dan "in", "in-id" (Android/Java lama)
  if (raw === "id" || raw.startsWith("id-") || raw === "in" || raw.startsWith("in-")) return "id";
  return "en";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  t: translations.id,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>("id");

  useEffect(() => {
    let resolved: Locale = detectSystemLocale();
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") resolved = saved;
    } catch {
      /* penyimpanan bisa diblokir, abaikan */
    }
    setLangState(resolved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].meta.title;
  }, [lang]);

  const setLang = (next: Locale) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* abaikan */
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
