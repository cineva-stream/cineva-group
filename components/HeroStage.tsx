"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { useLanguage } from "@/lib/LanguageContext";

export default function HeroStage() {
  const { t } = useLanguage();
  const screens = t.heroScreens;
  const p = t.hero.preview;
  const [active, setActive] = useState(0);

  return (
    <div className="wrap hero-window-wrap">
      <div className="hero-window">
        <div className="hero-window-bar">
          <div className="hero-window-repo">
            <Icon name="github" size={16} />
            <span>{p.repo}</span>
          </div>

          <div className="hero-window-meta">
            <span className="hero-window-branch">
              <Icon name="branch" size={16} />
              {p.branch}
            </span>
            <span>{p.license}</span>
            <span>{p.platforms}</span>
          </div>
        </div>

        <div className="hero-window-body">
          <div className="hero-repo-pane">
            <div>
              <div className="hero-pane-head">
                <span className="hero-pane-title">{p.activityLabel}</span>
                <span className="hero-pane-meta">{p.checksLabel}</span>
              </div>

              <ul className="hero-pr-list">
                {p.rows.map((r) => (
                  <li key={r.id} className="hero-pr-row">
                    <span className="hero-pr-id">{r.id}</span>
                    <span className="hero-pr-text">{r.text}</span>
                    <span className="status-tag">
                      <span className={`status-dot ${r.tone}`} aria-hidden="true" />
                      {r.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-screen-controls">
              <div className="seg-tabs" role="tablist" aria-label={t.hero.selectViewAria}>
                {screens.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-label={`${t.hero.showScreenPrefix} ${s.label}`}
                    className={`seg-tab${active === i ? " is-active" : ""}`}
                    onClick={() => setActive(i)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <span className="hero-pane-meta">Cineva Stream</span>
            </div>
          </div>

          <div className="hero-device-pane">
            <div className="hero-phone-frame">
              {screens.map((s, i) => (
                <div key={s.src} className={`hero-phone-layer${active === i ? " is-active" : ""}`}>
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={1216}
                    height={2560}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
