"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const f = t.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="sec">
      <div className="wrap faq-grid">
        <div className="faq-head" data-reveal="up">
          <div className="sec-rail">
            <span className="sec-rail-idx">{f.index}</span>
            <span className="sec-rail-sep" aria-hidden="true">/</span>
            <span>{f.eyebrow}</span>
          </div>
          <h2>{f.title}</h2>

          <div className="faq-links-block">
            <span className="faq-links-label">{f.linksLabel}</span>
            <div className="faq-links">
              {f.contribute.map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="faq-link">
                  <span>{c.label}</span>
                  <Icon name="external" size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="faq-list" role="region" aria-label={f.regionAria}>
          {f.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className="faq-item" data-open={isOpen} key={item.q}>
                <button
                  type="button"
                  id={`faq-t-${i}`}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-p-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span className="faq-q">{item.q}</span>
                  <span className="faq-ico" aria-hidden="true">
                    <Icon name="plus" size={16} />
                  </span>
                </button>
                <div
                  id={`faq-p-${i}`}
                  role="region"
                  aria-labelledby={`faq-t-${i}`}
                  aria-hidden={!isOpen}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
