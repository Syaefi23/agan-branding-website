import { useEffect, useState } from "react";
import type { ConceptShowcase, Project } from "../data/projects.ts";
import { PROJECTS } from "../data/projects.ts";
import type { ServiceId } from "../data/site.ts";
import { findAdjacentProjects } from "../lib/projects.ts";

interface CaseStudyModalProps {
  readonly project: Project | null;
  readonly onClose: () => void;
  readonly onNavigateProject: (slug: string) => void;
  readonly onConsultService: (service: ServiceId) => void;
}

function KakYantiDeepDive({
  concepts,
  patternImage,
}: {
  readonly concepts: ReadonlyArray<ConceptShowcase>;
  readonly patternImage?: string;
}): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const activeConcept = concepts.at(activeIndex) ?? concepts.at(0);
  if (!activeConcept) {
    return <></>;
  }

  async function handleCopyHex(hex: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1500);
    } catch {
      setCopiedHex(null);
    }
  }

  return (
    <>
      <div>
        <span className="mono-label">Eksplorasi Dua Arah Konsep (9 Slide Presentasi)</span>
        <div className="concept-tabs" role="tablist" style={{ marginTop: "0.85rem" }}>
          {concepts.map((concept, idx) => (
            <button
              aria-selected={idx === activeIndex}
              className={`concept-tab ${idx === activeIndex ? "is-active" : ""}`}
              key={concept.id}
              onClick={() => {
                setActiveIndex(idx);
              }}
              role="tab"
              type="button"
            >
              {concept.label} — {concept.title}
            </button>
          ))}
        </div>
      </div>

      <p style={{ color: "var(--ink-secondary)", margin: 0 }}>
        {activeConcept.summary}
      </p>

      <div className="concept-plates">
        <div className="modal-frame">
          <img alt={activeConcept.title} src={activeConcept.heroImage} />
        </div>

        <div className="concept-two-col">
          <div className="modal-frame">
            <img
              alt={`${activeConcept.title} — proses dan palet warna`}
              src={activeConcept.paletteImage}
            />
          </div>
          <div className="modal-frame">
            <img
              alt={`${activeConcept.title} — pilihan tipografi`}
              src={activeConcept.typefaceImage}
            />
          </div>
        </div>

        <div>
          <span className="mono-label">Palet Warna Asli (Klik untuk salin HEX)</span>
          <div className="swatch-grid" style={{ marginTop: "0.75rem" }}>
            {activeConcept.swatches.map((swatch) => (
              <button
                className="swatch-btn"
                key={`${activeConcept.id}-${swatch.hex}`}
                onClick={() => {
                  void handleCopyHex(swatch.hex);
                }}
                style={{
                  backgroundColor: swatch.hex,
                  color: swatch.lightText ? "#FFFFFF" : "#121316",
                }}
                type="button"
              >
                <span>{swatch.name}</span>
                <span>
                  {copiedHex === swatch.hex ? "Tersalin!" : swatch.hex}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="concept-two-col">
          {activeConcept.fonts.map((font) => (
            <div className="process-card" key={font.role}>
              <span className="mono-label">{font.role}</span>
              <h3>{font.name}</h3>
            </div>
          ))}
        </div>

        <div className="modal-frame">
          <img
            alt={`${activeConcept.title} — mockup topi, papan nama, dan apron`}
            src={activeConcept.mockupImage}
          />
        </div>

        {patternImage ? (
          <div>
            <span className="mono-label">Pattern Khusus Rempah-Rempah Nusantara</span>
            <div className="modal-frame" style={{ marginTop: "0.75rem" }}>
              <img
                alt="Pattern ilustrasi rempah-rempah Nusantara Warung Nasi Kak Yanti"
                src={patternImage}
              />
            </div>
          </div>
        ) : null}
      </div>
    </>
  );
}

function CaseStudyBody({
  project,
  onClose,
  onNavigateProject,
  onConsultService,
}: {
  readonly project: Project;
  readonly onClose: () => void;
  readonly onNavigateProject: (slug: string) => void;
  readonly onConsultService: (service: ServiceId) => void;
}): React.JSX.Element {
  const [showPoster, setShowPoster] = useState(false);

  const adjacent = findAdjacentProjects(PROJECTS, project.slug);
  const hasConcepts =
    project.concepts !== undefined && project.concepts.length > 0;

  return (
    <div className="modal-sheet">
      <div className="modal-topbar">
        <span className="mono-label">
          Studi Kasus {project.index} · {project.title}
        </span>
        <button
          aria-label="Tutup studi kasus"
          className="modal-close-btn"
          onClick={onClose}
          type="button"
        >
          Tutup ✕
        </button>
      </div>

      <div className="modal-body">
        <div className="modal-hero-header">
          <span className="discipline-badge">{project.discipline}</span>
          <h2 id="case-study-title">{project.title}</h2>
          <p className="hero-lead" style={{ marginTop: "0.75rem" }}>
            {project.summary}
          </p>
        </div>

        <div className="modal-facts">
          <div>
            <span className="mono-label">Klien</span>
            <p className="modal-fact-value">{project.client}</p>
          </div>
          <div>
            <span className="mono-label">Tahun</span>
            <p className="modal-fact-value">{project.year}</p>
          </div>
          <div>
            <span className="mono-label">Bidang</span>
            <p className="modal-fact-value">{project.discipline}</p>
          </div>
          <div>
            <span className="mono-label">Hasil Kerja</span>
            <p className="modal-fact-value">
              {project.deliverables.length} item deliverable
            </p>
          </div>
        </div>

        {hasConcepts && project.concepts ? (
          <KakYantiDeepDive
            concepts={project.concepts}
            patternImage={project.patternImage}
          />
        ) : (
          <div className="concept-plates">
            <div className="modal-frame">
              <img alt={project.coverAlt} src={project.coverImage} />
            </div>

            {project.detailImage ? (
              <div className="concept-two-col">
                <div className="modal-frame">
                  <img
                    alt={project.detailAlt ?? project.title}
                    src={project.detailImage}
                  />
                </div>
                <div className="process-card">
                  <span className="mono-label">Deliverables Proyek</span>
                  <ul className="service-deliverables" style={{ gridTemplateColumns: "1fr", marginTop: "1rem" }}>
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        )}

        <div className="modal-narrative">
          <div>
            <h3>Tantangan &amp; Konteks</h3>
            <p>{project.challenge}</p>
          </div>
          <div>
            <h3>Pendekatan Visual</h3>
            <p>{project.approach}</p>
          </div>
        </div>

        <div>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setShowPoster((prev) => !prev);
            }}
            type="button"
          >
            {showPoster
              ? "Sembunyikan Poster Presentasi Utuh"
              : "Lihat Poster Presentasi Asli (Full Sheet)"}
          </button>

          {showPoster ? (
            <div className="modal-frame" style={{ marginTop: "1rem" }}>
              <img
                alt={`Poster presentasi lengkap ${project.title}`}
                src={project.posterImage}
              />
            </div>
          ) : null}
        </div>

        <div className="modal-footer-bar">
          <button
            className="btn btn-cobalt"
            onClick={() => {
              onConsultService(project.relatedService);
            }}
            type="button"
          >
            Butuh desain seperti ini? Konsultasi Sekarang →
          </button>

          {adjacent ? (
            <div className="modal-nav-links">
              <button
                className="btn btn-secondary"
                onClick={() => {
                  onNavigateProject(adjacent.prev.slug);
                }}
                type="button"
              >
                ← {adjacent.prev.title}
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  onNavigateProject(adjacent.next.slug);
                }}
                type="button"
              >
                {adjacent.next.title} →
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigateProject,
  onConsultService,
}: CaseStudyModalProps): React.JSX.Element | null {
  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      aria-labelledby="case-study-title"
      aria-modal="true"
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
    >
      <CaseStudyBody
        key={project.slug}
        onClose={onClose}
        onConsultService={onConsultService}
        onNavigateProject={onNavigateProject}
        project={project}
      />
    </div>
  );
}
