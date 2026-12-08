"use client";

import { Icon } from "./Icons";
import HeroStage from "./HeroStage";
import { useLanguage } from "@/lib/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-stage-band">
        <div className="hero-scene-wrap" aria-hidden="true">
          <img
            src="/hero-scene.jpg"
            alt=""
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="async"
            className="hero-scene-img"
          />
        </div>

        <div className="wrap">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1>
              <span>{t.hero.line1}</span>
              <span>{t.hero.line2}</span>
            </h1>

            <p className="hero-sub">{t.hero.sub}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#karya">
                {t.hero.primaryBtn}
                <Icon name="right" size={16} />
              </a>
              <a className="btn btn-secondary" href="#kontribusi">
                {t.hero.secondaryBtn}
              </a>
            </div>
          </div>
        </div>
      </div>

      <HeroStage />
    </section>
  );
}
