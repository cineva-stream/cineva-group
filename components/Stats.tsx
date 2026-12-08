"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Stats() {
  const { t } = useLanguage();
  return (
    <section className="stats" aria-label={t.stats.sectionAria}>
      <div className="wrap">
        <dl className="stats-row">
          {t.stats.items.map((s, i) => (
            <div className="stat" key={i} data-reveal="up">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
