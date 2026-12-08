"use client";

import { Icon } from "./Icons";
import { STREAM_CONTRIBUTING_URL, STREAM_SITE_URL } from "@/lib/site";
import { useLanguage } from "@/lib/LanguageContext";

export default function CtaBanner() {
  const { t } = useLanguage();
  return (
    <section className="cta-section" aria-label={t.cta.sectionAria}>
      <div className="wrap">
        <div className="cta-card" data-reveal="up">
          <div className="cta-copy">
            <span className="cta-eyebrow">{t.cta.eyebrow}</span>
            <h2>{t.cta.title}</h2>
            <p>{t.cta.sub}</p>
          </div>
          <div className="cta-actions">
            <a className="btn btn-dark-primary" href={STREAM_CONTRIBUTING_URL} target="_blank" rel="noreferrer">
              <Icon name="github" size={16} />
              {t.cta.primary}
            </a>
            <a className="btn btn-dark-secondary" href={STREAM_SITE_URL} target="_blank" rel="noreferrer">
              <Icon name="download" size={16} />
              {t.cta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
