"use client";

import { useState } from "react";
import { experiences } from "@/lib/data";
import type { ExperienceData } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";

function ExperienceCard({ data }: { data: ExperienceData }) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`exp-card ${open ? "is-open" : ""}`}>
      <button
        type="button"
        className="exp-head"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
      >
        <span className="exp-title">
          <span className="exp-role">{data.role}</span>
          <span className="exp-company">@ {data.company}</span>
        </span>
        <span className="exp-right">
          <span className="exp-type">{data.type}</span>
          <span className="exp-chevron">
            <Icon name="chevron-down" size={20} />
          </span>
        </span>
      </button>

      <div className="exp-meta">
        <span>
          <Icon name="clock" size={16} />
          {data.period}
        </span>
        <span className="exp-dot" aria-hidden="true" />
        <span className="exp-duration">{data.duration}</span>
        <span>
          <Icon name="map-pin" size={16} />
          {data.location}
        </span>
      </div>

      <div className="exp-body" aria-hidden={!open}>
        <div>
          <ul>
            {data.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Experience({ t }: { t: Strings }) {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <SectionTitle>{t.experienceTitle}</SectionTitle>
          <div className="experience-list">
            {experiences.map((data) => (
              <ExperienceCard key={data.role} data={data} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
