import { useCallback, useEffect, useRef, useState } from "react";
import { CLIENTS } from "../data/clients.ts";
import { ClientLogoMark } from "./ClientLogoMark.tsx";

interface ClientsSectionProps {
  readonly onOpenProject: (slug: string) => void;
}

const AUTO_SLIDE_INTERVAL_MS = 2600;

function measureSlideStepPx(track: HTMLDivElement): number {
  const firstCard = track.firstElementChild;
  if (!firstCard) {
    return 236;
  }
  const rect = firstCard.getBoundingClientRect();
  return Math.max(160, Math.round(rect.width) + 16);
}

export function ClientsSection({
  onOpenProject,
}: ClientsSectionProps): React.JSX.Element {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const slideBy = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScrollLeft <= 4) {
      return;
    }

    const stepPx = measureSlideStepPx(track);
    if (direction === 1 && track.scrollLeft >= maxScrollLeft - 8) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (direction === -1 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScrollLeft, behavior: "smooth" });
      return;
    }

    track.scrollBy({ left: direction * stepPx, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      slideBy(1);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPaused, slideBy]);

  return (
    <section
      aria-label="Our Clients"
      className="clients-section"
      id="klien"
      onBlurCapture={() => {
        window.requestAnimationFrame(() => {
          const sectionEl = sectionRef.current;
          if (sectionEl && !sectionEl.contains(document.activeElement)) {
            setIsPaused(false);
          }
        });
      }}
      onFocusCapture={() => {
        setIsPaused(true);
      }}
      onMouseEnter={() => {
        setIsPaused(true);
      }}
      onMouseLeave={() => {
        setIsPaused(false);
      }}
      onPointerCancel={() => {
        setIsPaused(false);
      }}
      onPointerDown={() => {
        setIsPaused(true);
      }}
      onPointerUp={() => {
        setIsPaused(false);
      }}
      ref={sectionRef}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Our Clients</h2>
          </div>

          <div className="clients-header-controls">
            <p className="section-header-lead">
              Klien portofolio Agan Branding beserta beberapa contoh visualisasi
              tampilan logo klien.
            </p>
            <div className="clients-slider-nav">
              <button
                aria-label="Geser klien ke kiri"
                className="clients-nav-btn"
                onClick={() => {
                  slideBy(-1);
                }}
                type="button"
              >
                ←
              </button>
              <button
                aria-label="Geser klien ke kanan"
                className="clients-nav-btn"
                onClick={() => {
                  slideBy(1);
                }}
                type="button"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div
          aria-label="Daftar logo klien"
          className="clients-track"
          ref={trackRef}
          tabIndex={0}
        >
          {CLIENTS.map((client) => {
            if (client.kind === "portfolio-image") {
              const mediaClass = [
                "client-logo-media",
                client.imageFit === "cover"
                  ? "client-logo-media-cover"
                  : "client-logo-media-contain",
                client.trimTop ? "client-logo-media-trim" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <button
                  aria-label={`Buka studi kasus ${client.name}`}
                  className="client-logo-card client-logo-card-interactive"
                  key={client.id}
                  onClick={() => {
                    onOpenProject(client.projectSlug);
                  }}
                  type="button"
                >
                  <div
                    className={mediaClass}
                    style={{ background: client.imageBg }}
                  >
                    <img
                      alt={client.imageAlt}
                      decoding="async"
                      loading="lazy"
                      src={client.imageSrc}
                    />
                  </div>
                  <span className="client-logo-caption">
                    <span className="client-logo-name">{client.name}</span>
                    <span className="client-logo-link-hint">Studi Kasus ↗</span>
                  </span>
                </button>
              );
            }

            return (
              <div className="client-logo-card" key={client.id}>
                <div className="client-logo-media">
                  <ClientLogoMark logoId={client.logoId} name={client.name} />
                </div>
                <div className="client-logo-caption">
                  <span className="client-logo-name">{client.name}</span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="clients-footnote">
          * Menampilkan klien portofolio Agan Branding serta brand tambahan
          (Google, Mie Gacoan, NASA, Tesla, Arabian Aramco, Pertamina, dan
          Gerindra) khusus sebagai visualisasi tampilan.
        </p>
      </div>
    </section>
  );
}
