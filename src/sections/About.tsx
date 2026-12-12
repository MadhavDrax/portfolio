"use client";

import { aboutBio, aboutCards, person } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

export function About({ t }: { t: Strings }) {
  return (
    <section id="about" className="section about">
      <div className="container-xl">
        <Reveal>
          <SectionTitle>{t.aboutTitle}</SectionTitle>
          <div className="about-grid">
            <div className="about-cards">
              {aboutCards.map((card) => (
                <article className="about-card" key={card.title}>
                  <div className="about-card-top">
                    <h3>{card.title}</h3>
                    <span className="about-card-icon">
                      <Icon name={card.icon} size={20} />
                    </span>
                  </div>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>

            <div className="about-text">
              <h3 className="about-heading">
                {t.hello}
                <br />
                <span className="about-name">{person.name}</span>
              </h3>
              <div className="about-bio">
                {aboutBio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
