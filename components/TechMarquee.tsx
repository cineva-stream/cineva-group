"use client";

import { techGroups } from "@/lib/content";
import { useLanguage } from "@/lib/LanguageContext";

export default function TechMarquee() {
  const { t } = useLanguage();
  const m = t.marquee;

  const categories = [
    { key: "mobileDesktop", title: m.groups.mobileDesktop, items: techGroups.mobileDesktop },
    { key: "webFrontend", title: m.groups.webFrontend, items: techGroups.webFrontend },
    { key: "backendInfra", title: m.groups.backendInfra, items: techGroups.backendInfra },
  ];

  return (
    <section id="teknologi" className="sec sec-alt" aria-labelledby="tech-title">
      <div className="wrap">
        <div className="sec-head" data-reveal="up">
          <div>
            <div className="sec-rail">
              <span className="sec-rail-idx">{m.index}</span>
              <span className="sec-rail-sep" aria-hidden="true">/</span>
              <span>{m.eyebrow}</span>
            </div>
            <h2 id="tech-title">{m.title}</h2>
          </div>
          <p className="sec-lead">{m.subtitle}</p>
        </div>

        <div className="tech-groups">
          {categories.map((cat, idx) => (
            <div key={cat.key} className="tech-group" data-reveal="up" data-delay={String(idx % 3)}>
              <h3 className="tech-group-title">{cat.title}</h3>
              <ul className="tech-list">
                {cat.items.map((item) => (
                  <li key={item.name} className="tech-cell">
                    <span className="tech-mono">{item.mono}</span>
                    <span className="tech-name">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
