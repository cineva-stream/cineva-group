"use client";

import {
  ORG_URL,
  STREAM_SITE_URL,
  STREAM_REPO_URL,
  STREAM_RELEASES_URL,
  STREAM_ISSUES_URL,
  STREAM_LICENSE_URL,
  STREAM_CONTRIBUTING_URL,
  STREAM_DISCUSSIONS_URL,
} from "@/lib/site";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-row">
          <div className="footer-brand-wrap">
            <a href="#" className="brand" aria-label={t.nav.brandAria}>
              <img src="/logo-mark.png" alt="" width={28} height={28} />
              <span>
                Cineva <span className="brand-sub">Group</span>
              </span>
            </a>
            <p className="footer-subtext">{f.subtext}</p>
          </div>

          <nav className="footer-cols" aria-label={f.navAria}>
            <div className="footer-col">
              <h4>{f.colExplore}</h4>
              {t.nav.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <h4>{f.colProject}</h4>
              <a href={STREAM_SITE_URL} target="_blank" rel="noreferrer">
                {f.streamSite}
              </a>
              <a href={STREAM_REPO_URL} target="_blank" rel="noreferrer">
                {f.repo}
              </a>
              <a href={STREAM_RELEASES_URL} target="_blank" rel="noreferrer">
                {f.releases}
              </a>
              <a href={STREAM_LICENSE_URL} target="_blank" rel="noreferrer">
                {f.license}
              </a>
            </div>
            <div className="footer-col">
              <h4>{f.colCommunity}</h4>
              <a href={STREAM_CONTRIBUTING_URL} target="_blank" rel="noreferrer">
                {f.rules}
              </a>
              <a href={STREAM_DISCUSSIONS_URL} target="_blank" rel="noreferrer">
                {f.discussions}
              </a>
              <a href={STREAM_ISSUES_URL} target="_blank" rel="noreferrer">
                {f.report}
              </a>
              <a href={ORG_URL} target="_blank" rel="noreferrer">
                {f.github}
              </a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <p className="disclaimer">{f.disclaimer}</p>
          <p className="copyright">© 2026 Cineva Group · {f.credit}</p>
        </div>
      </div>
    </footer>
  );
}
