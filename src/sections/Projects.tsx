"use client";

import { useEffect, useState } from "react";
import { person, projects } from "@/lib/data";
import type { ProjectData } from "@/lib/data";
import type { Strings } from "@/lib/i18n";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import DriftWall from "@/components/DriftWall";

function ProjectRow({
  project,
  onOpen,
}: {
  project: ProjectData;
  onOpen: (project: ProjectData) => void;
}) {
  const cover = (
    <img
      src={project.cover}
      alt={`${project.title} cover`}
      width={790}
      height={400}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <article className="project-row">
      <button
        type="button"
        className={`project-cover ${project.cropRight ? "is-crop-right" : ""}`}
        onClick={() => onOpen(project)}
        aria-label={`View ${project.title} details`}
      >
        {cover}
      </button>

      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <ul className="project-tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="project-desc">{project.description}</p>
        <div className="project-links">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
            >
              <Icon name="github" size={21} />
            </a>
          ) : null}
          {project.external ? (
            <a
              href={project.external}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
            >
              <Icon name="external" size={21} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects({ t }: { t: Strings }) {
  const [work, setWork] = useState(true);
  const [selected, setSelected] = useState<ProjectData | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const list = projects.filter(
    (project) =>
      project.highlight !== false && Boolean(project.work) === work,
  );
  const selectedGallery = selected?.gallery ?? (selected ? [selected.cover] : []);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <Reveal>
          <SectionTitle>{t.projectsTitle}</SectionTitle>

          <div className="project-filter" role="tablist" aria-label="Project type">
            <button
              type="button"
              role="tab"
              aria-selected={work}
              className={`filter-btn ${work ? "is-active" : ""}`}
              onClick={() => setWork(true)}
            >
              <Icon name="laptop" size={19} />
              <span>{t.workProjects}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!work}
              className={`filter-btn ${!work ? "is-active" : ""}`}
              onClick={() => setWork(false)}
            >
              <Icon name="grid" size={19} />
              <span>{t.personalProjects}</span>
            </button>
          </div>

          <div
            key={work ? "work" : "personal"}
            className="project-list fade-up"
            role="tabpanel"
          >
            {list.map((project) => (
              <ProjectRow
                key={project.title}
                project={project}
                onOpen={(project) => {
                  setSelectedImage(0);
                  setSelected(project);
                }}
              />
            ))}
          </div>

          <div className="project-all">
            <a
              className="btn-outline"
              href={`https://github.com/${person.handle}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{t.allProjects}</span>
              <Icon name="folder" size={18} />
            </a>
          </div>
        </Reveal>
      </div>

      {selected ? (
        <div
          className="project-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} project details`}
        >
          <button
            type="button"
            className="project-modal-backdrop"
            aria-label="Close project details"
            onClick={() => setSelected(null)}
          />
          <button
            type="button"
            className="project-modal-close"
            aria-label="Close project details"
            onClick={() => setSelected(null)}
          >
            <Icon name="x" size={24} />
          </button>
          <div className="project-modal-panel">
            <div className="project-modal-hero">
              <img
                src={selectedGallery[selectedImage] ?? selected.cover}
                alt={`${selected.title} featured screenshot`}
              />
            </div>

            <h3 className="project-modal-title">{selected.title}</h3>
            <p className="project-modal-subtitle">{selected.subtitle}</p>
            <p className="project-modal-description">{selected.description}</p>

            {selected.contribution ? (
              <section className="project-modal-section">
                <h4>My Contribution</h4>
                <p>{selected.contribution}</p>
              </section>
            ) : null}

            {selected.features?.length ? (
              <section className="project-modal-section">
                <h4>Key Features</h4>
                <ul className="project-modal-features">
                  {selected.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            <ul className="project-modal-tags">
              {selected.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>

            <h4 className="project-modal-gallery-title">Gallery</h4>
            <div aria-hidden="true">
              <DriftWall
                items={selectedGallery.map((image, index) => ({
                  image,
                  title:
                    selected.galleryLabels?.[index] ??
                    `Screenshot ${index + 1}`,
                }))}
                columns={5}
                tileWidth={200}
                tileHeight={132}
                gap={18}
                tilt={16}
                turn={-14}
                perspective={1200}
                depth={120}
                speed={42}
                direction="up"
                variance={0.45}
                parallax={0.6}
                lift={64}
                fade={0.6}
                dim={0.2}
                overlayColor="#060010"
                radius={14}
                roll={0}
                pauseOnHover={false}
                grayscale={false}
                height={420}
              />
            </div>
            <div className="project-modal-gallery">
              {selectedGallery.map((image, index) => (
                <button
                  type="button"
                  className={`project-modal-image ${
                    selectedImage === index ? "is-selected" : ""
                  }`}
                  key={image}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show ${selected.galleryLabels?.[index] ?? `screenshot ${index + 1}`} of ${selected.title}`}
                  aria-pressed={selectedImage === index}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>

            {(selected.github || selected.external) ? (
              <div className="project-modal-links">
                <h4>Links</h4>
                <div>
                  {selected.github ? (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="github" size={21} />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                  {selected.external ? (
                    <a
                      href={selected.external}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon name="external" size={21} />
                      <span>Live view Demo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
