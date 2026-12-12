"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { certificates } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Icon } from "@/components/Icon";

export function Certificates({ t }: { t: Strings }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    track.querySelectorAll<HTMLElement>(".cert-item").forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateActive();
    let frame = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActive);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [updateActive]);

  const scrollTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const targetIndex = (index + certificates.length) % certificates.length;
    const card =
      track.querySelectorAll<HTMLElement>(".cert-item")[targetIndex];
    card?.scrollIntoView({
      behavior: index < 0 || index >= certificates.length ? "instant" : "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const current = certificates[active];

  return (
    <section className="section certificates">
      <Reveal>
        <div className="container">
          <SectionTitle>{t.certificatesTitle}</SectionTitle>
        </div>

        <div className="cert-stage">
          <button
            type="button"
            className="cert-arrow cert-arrow-prev"
            onClick={() => scrollTo(active - 1)}
            aria-label="Previous certificate"
          >
            <Icon name="chevron-left" size={25} />
          </button>
          <div className="cert-track" ref={trackRef}>
            {certificates.map((certificate, index) => (
              <article
                key={certificate.title}
                className={`cert-item ${active === index ? "is-active" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`View ${certificate.title}`}
                onClick={() => scrollTo(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    scrollTo(index);
                  }
                }}
              >
                <div className="cert-photo">
                  {certificate.image ? (
                    <img
                      src={certificate.image}
                      alt={certificate.title}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="cert-arrow cert-arrow-next"
            onClick={() => scrollTo(active + 1)}
            aria-label="Next certificate"
          >
            <Icon name="chevron-right" size={25} />
          </button>
        </div>

        <div className="container">
          <div className="cert-caption">
            <h4>{current.title}</h4>
            <p>{current.course} · {current.date}</p>
            {current.pdf ? (
              <a
                className="cert-open-link"
                href={current.pdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open certificate
              </a>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
