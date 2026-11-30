import { useState } from "react";
import type { Project, ProjectFilter } from "../data/projects.ts";
import { PROJECT_FILTERS, PROJECTS } from "../data/projects.ts";
import type { ServiceId } from "../data/site.ts";
import { SITE_CONFIG } from "../data/site.ts";
import { buildWhatsAppUrl } from "../lib/brief.ts";
import { filterProjects } from "../lib/projects.ts";

interface PortfolioSectionProps {
  readonly onOpenProject: (slug: string) => void;
  readonly onSelectServiceAndScroll: (service: ServiceId) => void;
}

function ProjectSpread({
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

  const isContain = project.coverFit === "contain";
  const showHighlights = featuredLayout || wideLayout;
  const mediaClasses = [
    "project-card-media",
    isContain ? "project-card-media-contain" : "",
    project.coverTrimTop ? "project-card-media-trim" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={cardClass}>
      <div
        className={mediaClasses}
        style={project.coverBg ? { background: project.coverBg } : undefined}
      >
        <img
          alt={project.coverAlt}
          loading="lazy"
          src={project.coverImage}
          style={
            project.coverPosition
              ? { objectPosition: project.coverPosition }
              : undefined
          }
        />
      </div>

      <div className="project-card-body">
        <div>
          <div className="project-card-top">
            <span className="discipline-badge">{project.discipline}</span>
            <span className="editorial-label">
              {project.index} / {project.year}
            </span>
          </div>

          <h3 className="project-title">{project.title}</h3>
          <p className="project-summary">{project.summary}</p>

          {showHighlights ? (
            <ul
              aria-label="Ringkasan hasil kerja"
              className="project-deliverable-tags"
            >
              {project.deliverables.slice(0, 3).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="project-card-footer">
          <span className="editorial-label">{project.client}</span>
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

  const visibleProjects = filterProjects(PROJECTS, activeFilter);
  const featured =
    activeFilter === "all"
      ? visibleProjects.find((project) => project.featured === true)
      : undefined;
  const gridProjects = featured
    ? visibleProjects.filter((project) => project.slug !== featured.slug)
    : visibleProjects;

  return (
    <section className="portfolio-section" id="karya">
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Bukti Nyata untuk Bisnis &amp; Produk</h2>
          </div>

          <div
            aria-label="Filter kategori karya"
            className="filter-bar"
            role="group"
          >
            {PROJECT_FILTERS.map((filterOption) => {
              const count = filterProjects(PROJECTS, filterOption.id).length;
              const isSelected = activeFilter === filterOption.id;
              return (
                <button
                  aria-pressed={isSelected}
                  className={`filter-pill ${isSelected ? "is-active" : ""}`}
                  key={filterOption.id}
                  onClick={() => {
                    setActiveFilter(filterOption.id);
                  }}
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
            <ProjectSpread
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
                  <ProjectSpread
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
          <div className="promo-callout-copy">
            <h3 className="promo-callout-title">
              Visual Promosi Produk untuk Marketplace &amp; Sosial Media
            </h3>
            <p>
              Selain logo dan kemasan, kami menyiapkan paket visual promosi yang
              seragam dengan karakter brand Anda agar siap pakai di etalase
              maupun iklan.
            </p>
            <ul className="promo-format-list">
              <li>Banner Shopee &amp; Tokopedia</li>
              <li>Konten Feed &amp; Story Instagram</li>
              <li>Key Visual Kampanye Produk</li>
            </ul>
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

        <div className="catalog-banner">
          <div className="catalog-banner-copy">
            <h3 className="catalog-banner-title">Katalog Karya Lengkap</h3>
            <p>
              Halaman ini menampilkan 4 studi kasus terkurasi. Jelajahi arsip
              desain logo, kemasan, dan visual promosi lainnya di katalog penuh
              Agan Branding.
            </p>
          </div>
          <a
            className="btn btn-primary"
            href={
              SITE_CONFIG.portfolioCatalogUrl.trim() !== ""
                ? SITE_CONFIG.portfolioCatalogUrl
                : buildWhatsAppUrl(
                    SITE_CONFIG.whatsappNumber,
                    SITE_CONFIG.portfolioCatalogRequestText,
                  )
            }
            rel="noopener noreferrer"
            target="_blank"
          >
            Lihat Semua Karya ↗
          </a>
        </div>
      </div>
    </section>
  );
}
