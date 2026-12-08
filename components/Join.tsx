"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { STREAM_CONTRIBUTING_URL, STREAM_DISCUSSIONS_URL, STREAM_ISSUES_URL } from "@/lib/site";
import { useLanguage } from "@/lib/LanguageContext";

const COMMANDS = [
  "git clone https://github.com/<username>/Cineva.git",
  "cd Cineva",
  "git remote add upstream https://github.com/cineva-stream/Cineva.git",
  "git fetch upstream",
  "git checkout -b feature/nama-fitur upstream/main",
  "dart format .",
  "flutter analyze",
  "flutter test",
  'git commit -m "feat(search): tambah filter genre"',
  "git push origin feature/nama-fitur",
];

function Terminal({
  title,
  copyLabel,
  copiedLabel,
}: {
  title: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMANDS.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="term">
      <div className="term-bar">
        <span className="term-title-wrap">
          <Icon name="terminal" size={16} />
          <span>{title}</span>
        </span>
        <button type="button" className="term-copy" onClick={copy}>
          <Icon name={copied ? "check" : "copy"} size={16} />
          <span>{copied ? copiedLabel : copyLabel}</span>
        </button>
      </div>
      <div className="term-body" role="group" aria-label={title}>
        {COMMANDS.map((c) => (
          <div key={c} className="term-line">
            <span className="term-prompt" aria-hidden="true">
              $
            </span>
            <code>{c}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Join() {
  const { t } = useLanguage();
  const j = t.join;

  return (
    <section id="kontribusi" className="sec">
      <div className="wrap">
        <div className="sec-head" data-reveal="up">
          <div>
            <div className="sec-rail">
              <span className="sec-rail-idx">{j.index}</span>
              <span className="sec-rail-sep" aria-hidden="true">/</span>
              <span>{j.eyebrow}</span>
            </div>
            <h2>{j.title}</h2>
          </div>
          <p className="sec-lead">{j.lead}</p>
        </div>

        <div className="join-grid">
          <div data-reveal="up">
            <h3 className="join-subhead">{j.stepsTitle}</h3>
            <ol className="steps-list">
              {j.steps.map((s, i) => (
                <li className="step-row" key={s.title}>
                  <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal="up" data-delay="1">
            <Terminal title={j.terminalTitle} copyLabel={j.copy} copiedLabel={j.copied} />
          </div>
        </div>

        <div className="rules-panel" data-reveal="up">
          <div className="rules-head">
            <div>
              <h3>{j.rulesTitle}</h3>
              <p className="rules-lead">{j.rulesLead}</p>
            </div>
            <div className="rules-actions">
              <a className="btn btn-primary btn-sm" href={STREAM_CONTRIBUTING_URL} target="_blank" rel="noreferrer">
                <Icon name="book" size={16} />
                {j.readRules}
              </a>
              <a className="text-link" href={STREAM_DISCUSSIONS_URL} target="_blank" rel="noreferrer">
                <span>{j.discussions}</span>
                <Icon name="external" size={16} />
              </a>
              <a className="text-link" href={STREAM_ISSUES_URL} target="_blank" rel="noreferrer">
                <span>{j.issues}</span>
                <Icon name="external" size={16} />
              </a>
            </div>
          </div>

          <ul className="rules-grid">
            {j.rules.map((r) => (
              <li className="rule-item" key={r.title}>
                <div className="rule-head">
                  <Icon name={r.icon} size={16} />
                  <strong>{r.title}</strong>
                </div>
                <p>{r.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
