"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { STREAM_SITE_URL, STREAM_RELEASES_URL, STREAM_REPO_URL } from "@/lib/site";
import { useLanguage } from "@/lib/LanguageContext";

export default function Work() {
  const { t } = useLanguage();
  const w = t.work;
  const [active, setActive] = useState(0);

  return (
    <section id="karya" className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="up">
          <div>
            <div className="sec-rail">
              <span className="sec-rail-idx">{w.index}</span>
              <span className="sec-rail-sep" aria-hidden="true">/</span>
              <span>{w.eyebrow}</span>
            </div>
            <h2>{w.title}</h2>
          </div>
          <p className="sec-lead">{w.lead}</p>
        </div>

        <article className="work-frame" data-reveal="up">
          <div className="work-copy">
            <div className="work-brand">
              <img src="/stream-icon.png" alt="" width={48} height={48} className="work-icon" />
              <div>
                <div className="work-name">{w.productName}</div>
                <div className="work-tag">{w.productTag}</div>
              </div>
            </div>

            <h3>{w.heading}</h3>
            <p className="work-desc">{w.desc}</p>

            <ul className="work-features">
              {w.features.map((f) => (
                <li key={f.title}>
                  <Icon name="check" size={16} />
                  <div>
                    <strong>{f.title}</strong>
                    <span>{f.desc}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="work-actions">
              <a className="btn btn-stream" href={STREAM_SITE_URL} target="_blank" rel="noreferrer">
                <Icon name="download" size={16} />
                {w.downloadBtn}
              </a>
              <a className="btn btn-dark-secondary" href={STREAM_RELEASES_URL} target="_blank" rel="noreferrer">
                <Icon name="github" size={16} />
                {w.releasesBtn}
              </a>
            </div>

            <a className="work-repo-link" href={STREAM_REPO_URL} target="_blank" rel="noreferrer">
              <span>{w.repoBtn}</span>
              <Icon name="external" size={16} />
            </a>

            <p className="work-note">{w.note}</p>
          </div>

          <div className="work-stage">
            <div className="work-tabs" role="tablist" aria-label={w.selectScreenAria}>
              {w.screens.map((s, i) => (
                <button
                  key={s.tag}
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  className={`work-tab${active === i ? " is-active" : ""}`}
                  onClick={() => setActive(i)}
                >
                  {s.tag}
                </button>
              ))}
            </div>

            <div className="work-phone">
              {w.screens.map((s, i) => (
                <div key={s.src} className={`work-screen-layer${active === i ? " is-active" : ""}`}>
                  <img
                    src={s.src}
                    alt={s.alt}
                    width={1216}
                    height={2560}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
