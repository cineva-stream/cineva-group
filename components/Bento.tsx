"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { useLanguage } from "@/lib/LanguageContext";

export default function Bento() {
  const { t } = useLanguage();
  const b = t.bento;
  const [track, setTrack] = useState(0);
  const safeTrack = Math.min(track, b.learn.tracks.length - 1);
  const currentTrack = b.learn.tracks[safeTrack];

  return (
    <section id="fokus" className="sec sec-alt">
      <div className="wrap">
        <div className="sec-head" data-reveal="up">
          <div>
            <div className="sec-rail">
              <span className="sec-rail-idx">{b.index}</span>
              <span className="sec-rail-sep" aria-hidden="true">/</span>
              <span>{b.eyebrow}</span>
            </div>
            <h2>{b.title}</h2>
          </div>
          <p className="sec-lead">{b.lead}</p>
        </div>

        <div className="focus-grid">
          {/* Row 1 Left: Software Development (7 cols) */}
          <article className="focus-card span-7" data-reveal="up">
            <div>
              <div className="focus-card-head">
                <Icon name="code" size={16} />
                <span>{b.dev.tag}</span>
              </div>
              <h3>{b.dev.title}</h3>
              <p className="focus-card-desc">{b.dev.desc}</p>
            </div>

            <div className="code-panel" aria-hidden="true">
              <div className="code-panel-bar">
                <div className="code-tabs">
                  <span className="code-tab is-active">main.dart</span>
                  <span className="code-tab">page.tsx</span>
                </div>
                <div className="code-platforms">
                  {b.dev.platforms.join(" · ")}
                </div>
              </div>
              <pre className="code-pre">
                <span className="kw">void</span> <span className="fn">main</span>() {"{"}
                {"\n"}  <span className="cmt">{"// Cineva Stream · GPL-3.0"}</span>
                {"\n"}  runApp(<span className="kw">const</span> ProviderScope(child: CinevaApp()));
                {"\n"}{"}"}
              </pre>
            </div>
          </article>

          {/* Row 1 Right: Software Engineering (5 cols) */}
          <article className="focus-card span-5" data-reveal="up" data-delay="1">
            <div>
              <div className="focus-card-head">
                <Icon name="layers" size={16} />
                <span>{b.eng.tag}</span>
              </div>
              <h3>{b.eng.title}</h3>
              <p className="focus-card-desc">{b.eng.desc}</p>
            </div>

            <ol className="check-list">
              {b.eng.stages.map((s) => (
                <li key={s.name} className="check-row">
                  <Icon name="check" size={16} />
                  <div>
                    <span className="check-name">{s.name}</span>
                    <span className="check-detail">{s.detail}</span>
                  </div>
                  <span className="check-tag">{s.status}</span>
                </li>
              ))}
            </ol>
          </article>

          {/* Row 2 Left: Open Source (5 cols) */}
          <article className="focus-card span-5" data-reveal="up">
            <div>
              <div className="focus-card-head">
                <Icon name="unlock" size={16} />
                <span>{b.oss.tag}</span>
              </div>
              <h3>{b.oss.title}</h3>
              <p className="focus-card-desc">{b.oss.desc}</p>
            </div>

            <div>
              <div className="oss-table">
                {b.oss.rows.map((r) => (
                  <div className="oss-row" key={r.text}>
                    <span className="oss-msg">{r.text}</span>
                    <span className="status-tag">
                      <span className={`status-dot ${r.tone}`} aria-hidden="true" />
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
              <p className="oss-foot">{b.oss.note}</p>
            </div>
          </article>

          {/* Row 2 Right: Learn & Share (7 cols) */}
          <article className="focus-card span-7" data-reveal="up" data-delay="1">
            <div>
              <div className="focus-card-head">
                <Icon name="users" size={16} />
                <span>{b.learn.tag}</span>
              </div>
              <h3>{b.learn.title}</h3>
              <p className="focus-card-desc">{b.learn.desc}</p>
            </div>

            <div className="learn-panel">
              <div className="learn-tabs" role="tablist" aria-label={b.learn.chipsAria}>
                {b.learn.tracks.map((tr, i) => (
                  <button
                    key={tr.name}
                    type="button"
                    role="tab"
                    aria-selected={safeTrack === i}
                    className={`learn-tab${safeTrack === i ? " is-active" : ""}`}
                    onClick={() => setTrack(i)}
                  >
                    {tr.name}
                  </button>
                ))}
              </div>

              <div aria-live="polite">
                <p className="learn-detail-text">{currentTrack.detail}</p>

                <div className="learn-meta-grid">
                  <div>
                    <span className="learn-meta-label">{b.learn.stackLabel}</span>
                    <span className="learn-stack-inline">{currentTrack.stack.join(" · ")}</span>
                  </div>
                  <div>
                    <span className="learn-meta-label">{b.learn.starterLabel}</span>
                    <span className="learn-meta-value">{currentTrack.starter}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
