import { useEffect, useRef, useState } from "react";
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

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isFocusableElement(element: Element | null): element is HTMLElement {
  return (
    element !== null &&
    "focus" in element &&
    typeof element.focus === "function"
  );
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
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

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

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ): void {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + delta + concepts.length) % concepts.length;
    setActiveIndex(nextIdx);
    tabRefs.current[nextIdx]?.focus();
  }

  return (
    <>
      <div>
        <span className="editorial-label">
          Eksplorasi Dua Arah Konsep (9 Slide Presentasi)
        </span>
        <div className="concept-tabs" role="tablist">
          {concepts.map((concept, idx) => {
            const isSelected = idx === activeIndex;
            const tabId = `concept-tab-${concept.id}`;
            const panelId = `concept-panel-${concept.id}`;
            return (
              <button
                aria-controls={panelId}
                aria-selected={isSelected}
                className={`concept-tab ${isSelected ? "is-active" : ""}`}
                id={tabId}
                key={concept.id}
                onClick={() => {
                  setActiveIndex(idx);
                }}
                onKeyDown={(event) => {
                  handleTabKeyDown(event, idx);
                }}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                type="button"
              >
                {concept.label} — {concept.title}
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-labelledby={`concept-tab-${activeConcept.id}`}
        className="concept-panel"
        id={`concept-panel-${activeConcept.id}`}
        role="tabpanel"
      >
        <p className="concept-summary">{activeConcept.summary}</p>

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
            <span className="editorial-label">
              Palet Warna Asli (Klik untuk salin kode HEX)
            </span>
            <div className="swatch-grid">
              {activeConcept.swatches.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    aria-label={`Salin kode warna ${swatch.name} ${swatch.hex}`}
                    className="swatch-btn"
                    key={`${activeConcept.id}-${swatch.hex}`}
                    onClick={() => {
                      void handleCopyHex(swatch.hex);
                    }}
                    style={{
                      backgroundColor: swatch.hex,
                      color: swatch.lightText ? "#FFFFFF" : "#0A1A33",
                    }}
                    type="button"
                  >
                    <span>{swatch.name}</span>
                    <span className="swatch-meta">
                      <span>{isCopied ? "Tersalin!" : swatch.hex}</span>
                      <span className="swatch-hint">
                        {isCopied ? "✓" : "Salin"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="concept-two-col">
            {activeConcept.fonts.map((font) => (
              <div className="modal-deliverables-box" key={font.role}>
                <span className="editorial-label">{font.role}</span>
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
              <span className="editorial-label">
                Pattern Khusus Rempah-Rempah Nusantara
              </span>
              <div className="modal-frame modal-frame-spaced">
                <img
                  alt="Pattern ilustrasi rempah-rempah Nusantara Warung Nasi Kak Yanti"
                  src={patternImage}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}

function CaseStudyBody({
  project,
  closeButtonRef,
  onClose,
  onNavigateProject,
  onConsultService,
}: {
  readonly project: Project;
  readonly closeButtonRef: React.RefObject<HTMLButtonElement | null>;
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
        <span className="editorial-label">
          Studi Kasus {project.index} · {project.title}
        </span>
        <button
          aria-label="Tutup studi kasus"
          className="modal-close-btn"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          Tutup ✕
        </button>
      </div>

      <div className="modal-body">
        <div className="modal-hero-header">
          <span className="discipline-badge">{project.discipline}</span>
          <h2 id="case-study-title">{project.title}</h2>
          <p className="modal-hero-lead">{project.summary}</p>
        </div>

        <div className="modal-facts">
          <div>
            <span className="editorial-label">Klien</span>
            <p className="modal-fact-value">{project.client}</p>
          </div>
          <div>
            <span className="editorial-label">Tahun</span>
            <p className="modal-fact-value">{project.year}</p>
          </div>
          <div>
            <span className="editorial-label">Bidang</span>
            <p className="modal-fact-value">{project.discipline}</p>
          </div>
          <div>
            <span className="editorial-label">Hasil Kerja</span>
            <p className="modal-fact-value">
              {project.deliverables.length} hasil kerja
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
                <div className="modal-deliverables-box">
                  <span className="editorial-label">Hasil Kerja Proyek</span>
                  <ul className="service-deliverables service-deliverables-single">
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        )}

        {!project.detailImage ? (
          <div className="modal-deliverables-box">
            <span className="editorial-label">Hasil Kerja Proyek</span>
            <ul className="service-deliverables modal-deliverables-grid">
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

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
              : "Lihat Poster Presentasi Utuh"}
          </button>

          {showPoster ? (
            <div className="modal-frame modal-frame-spaced">
              <img
                alt={`Poster presentasi lengkap ${project.title}`}
                src={project.posterImage}
              />
            </div>
          ) : null}
        </div>

        <div className="modal-footer-bar">
          <button
            className="btn btn-primary"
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
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const activeSlug = project?.slug ?? null;

  useEffect(() => {
    if (activeSlug === null) {
      return;
    }

    if (
      previousFocusRef.current === null &&
      isFocusableElement(document.activeElement)
    ) {
      previousFocusRef.current = document.activeElement;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (backdropRef.current) {
      backdropRef.current.scrollTop = 0;
    }
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && backdropRef.current) {
        const focusables = Array.from(
          backdropRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          return;
        }

        const first = focusables.at(0);
        const last = focusables.at(-1);
        if (!first || !last) {
          return;
        }

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !backdropRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !backdropRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeSlug, onClose]);

  useEffect(() => {
    if (activeSlug !== null) {
      return;
    }
    const target = previousFocusRef.current;
    if (target) {
      previousFocusRef.current = null;
      if (target.isConnected) {
        target.focus();
      }
    }
  }, [activeSlug]);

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
      ref={backdropRef}
      role="dialog"
    >
      <CaseStudyBody
        closeButtonRef={closeButtonRef}
        key={project.slug}
        onClose={onClose}
        onConsultService={onConsultService}
        onNavigateProject={onNavigateProject}
        project={project}
      />
    </div>
  );
}
