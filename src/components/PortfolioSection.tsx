import { useState } from "react";
import type { Project, ProjectFilter } from "../data/projects.ts";
import { PROJECT_FILTERS, PROJECTS } from "../data/projects.ts";
import type { ServiceId } from "../data/site.ts";
import { useReveal } from "../hooks/useReveal.ts";
import { filterProjects } from "../lib/projects.ts";

interface PortfolioSectionProps {
  readonly onOpenProject: (slug: string) => void;
  readonly onSelectServiceAndScroll: (service: ServiceId) => void;
}

function ProjectCard({
  project,
  featuredLayout,
  wideLayout,
  onOpen,
}: {
  readonly project: Project;
  readonly featuredLayout: boolean;
  readonly wideLayout: boolean;
  readonly onOpen: (slug: string) => void;
}): React.JSX.Element {
  const cardClass = featuredLayout
    ? "project-featured-card"
    : wideLayout
      ? "project-card project-card-wide"
      : "project-card";

  return (
    <article className={cardClass}>
      <div className="project-card-media">
        <img alt={project.coverAlt} loading="lazy" src={project.coverImage} />
      </div>

      <div className="project-card-body">
        <div>
          <div className="project-card-top">
            <span className="discipline-badge">{project.discipline}</span>
            <span className="mono-label">
              {project.index} / {project.year}
            </span>
          </div>

          <h3 className="project-title">{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
        </div>

        <div className="project-card-footer">
          <span className="mono-label">{project.client}</span>
          <button
            className="project-open-btn"
            onClick={() => {
              onOpen(project.slug);
            }}
            type="button"
          >
            Buka Studi Kasus →
          </button>
        </div>
      </div>
    </article>
  );
}

export function PortfolioSection({
  onOpenProject,
  onSelectServiceAndScroll,
}: PortfolioSectionProps): React.JSX.Element {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const { ref, visible } = useReveal<HTMLElement>();

  const visibleProjects = filterProjects(PROJECTS, activeFilter);
  const featured =
    activeFilter === "all"
      ? visibleProjects.find((project) => project.featured === true)
      : undefined;
  const gridProjects = featured
    ? visibleProjects.filter((project) => project.slug !== featured.slug)
    : visibleProjects;

  return (
    <section
      className={`portfolio-section reveal ${visible ? "is-visible" : ""}`}
      id="karya"
      ref={ref}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">01 / Karya Pilihan</span>
            <h2 className="section-title">Bukti Nyata untuk Bisnis &amp; Produk</h2>
          </div>

          <div aria-label="Filter kategori karya" className="filter-bar" role="tablist">
            {PROJECT_FILTERS.map((filterOption) => {
              const count = filterProjects(PROJECTS, filterOption.id).length;
              const isSelected = activeFilter === filterOption.id;
              return (
                <button
                  aria-selected={isSelected}
                  className={`filter-pill ${isSelected ? "is-active" : ""}`}
                  key={filterOption.id}
                  onClick={() => {
                    setActiveFilter(filterOption.id);
                  }}
                  role="tab"
                  type="button"
                >
                  {filterOption.label}
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-stack">
          {featured ? (
            <ProjectCard
              featuredLayout
              onOpen={onOpenProject}
              project={featured}
              wideLayout={false}
            />
          ) : null}

          {gridProjects.length > 0 ? (
            <div className="project-grid">
              {gridProjects.map((project, index) => {
                const isLastOdd =
                  gridProjects.length % 2 === 1 &&
                  index === gridProjects.length - 1;
                return (
                  <ProjectCard
                    featuredLayout={false}
                    key={project.slug}
                    onOpen={onOpenProject}
                    project={project}
                    wideLayout={isLastOdd}
                  />
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="promo-callout">
          <div>
            <span className="mono-label">Layanan Gambar Promosi Produk</span>
            <p>
              Butuh visual iklan marketplace, banner promo, atau konten etalase
              khusus produk Anda? Kami bisa siapkan konsep yang selaras dengan
              identitas merek Anda.
            </p>
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => {
              onSelectServiceAndScroll("gambar-promosi");
            }}
            type="button"
          >
            Konsultasi Visual Promosi →
          </button>
        </div>
      </div>
    </section>
  );
}
