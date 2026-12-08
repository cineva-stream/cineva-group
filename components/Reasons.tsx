"use client";

import { Icon } from "./Icons";
import { useLanguage } from "@/lib/LanguageContext";

export default function Reasons() {
  const { t } = useLanguage();
  const r = t.reasons;

  return (
    <section id="tentang" className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="up">
          <div>
            <div className="sec-rail">
              <span className="sec-rail-idx">{r.index}</span>
              <span className="sec-rail-sep" aria-hidden="true">/</span>
              <span>{r.eyebrow}</span>
            </div>
            <h2>{r.title}</h2>
          </div>
          <p className="sec-lead">{r.lead}</p>
        </div>

        <div className="reasons-grid">
          {r.items.map((item, i) => (
            <article className="reason-item" key={i} data-reveal="up" data-delay={String(i % 3)}>
              <div className="reason-top">
                <Icon name={item.icon} size={18} />
                <span className="reason-idx">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.sub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
