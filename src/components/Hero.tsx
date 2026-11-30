import { PROJECTS } from "../data/projects.ts";
import { SITE_CONFIG } from "../data/site.ts";

interface HeroProps {
  readonly onOpenProject: (slug: string) => void;
}

function getIndexSubtitle(slug: string, fallback: string): string {
  switch (slug) {
    case "warung-nasi-kak-yanti":
      return "Visual Branding & Maskot";
    case "sweetoes":
      return "Kemasan Standing Pouch";
    case "hackta-tech-academy":
      return "Logo & Sistem Visual";
    case "yayasan-aurora":
      return "Identitas Lembaga Pendidikan";
    default:
      return fallback;
  }
}

export function Hero({ onOpenProject }: HeroProps): React.JSX.Element {
  return (
    <section className="poster-hero" id="top">
      <div className="container">
        <div className="poster-stage">
          <div className="poster-lead-col">
            <h1 className="poster-title">
              <span className="poster-title-ink">AGAN BRANDING</span>
              <span className="poster-title-cobalt">— LOGO &amp; KEMASAN</span>
            </h1>

            <p className="poster-subtitle">
              Studio branding oleh{" "}
              <strong>{SITE_CONFIG.designerName}</strong>. Identitas merek,
              kemasan produk, dan visual promosi agar produk Anda langsung
              dipercaya pembeli.
            </p>

            <div className="poster-actions">
              <a className="btn btn-primary" href="#kontak">
                Mulai Proyek →
              </a>
              <a className="poster-jump-link" href="#karya">
                Lihat Karya Pilihan ↓
              </a>
            </div>
          </div>

          <div aria-label="Pameran karya pilihan" className="poster-collage">
            <button
              className="poster-plate poster-plate-sweetoes"
              onClick={() => {
                onOpenProject("sweetoes");
              }}
              type="button"
            >
              <span className="poster-plate-media">
                <img
                  alt="Desain kemasan pouch Sweetoes Keripik Jamur"
                  src="/assets/projects/sweetoes-cover.webp"
                />
              </span>
              <span className="poster-plate-bar">
                <span>Sweetoes</span>
                <span aria-hidden="true">↗</span>
              </span>
            </button>

            <button
              className="poster-plate poster-plate-hackta"
              onClick={() => {
                onOpenProject("hackta-tech-academy");
              }}
              type="button"
            >
              <span className="poster-plate-media">
                <img
                  alt="Ikon aplikasi dan sistem pola grafis modular HACKTA Tech Academy"
                  src="/assets/projects/hackta-detail.webp"
                />
              </span>
              <span className="poster-plate-bar">
                <span>HACKTA</span>
                <span aria-hidden="true">↗</span>
              </span>
            </button>

            <button
              className="poster-plate poster-plate-kakyanti"
              onClick={() => {
                onOpenProject("warung-nasi-kak-yanti");
              }}
              type="button"
            >
              <span className="poster-plate-media">
                <img
                  alt="Mockup topi, papan nama, dan apron Warung Nasi Kak Yanti"
                  className="poster-plate-img-trim"
                  src="/assets/projects/kak-yanti/slide-05.webp"
                />
              </span>
              <span className="poster-plate-bar">
                <span>Warung Nasi Kak Yanti</span>
                <span aria-hidden="true">↗</span>
              </span>
            </button>
          </div>
        </div>

        <div aria-label="Indeks studi kasus" className="poster-index">
          {PROJECTS.map((project) => (
            <button
              className="poster-index-cell"
              key={project.slug}
              onClick={() => {
                onOpenProject(project.slug);
              }}
              type="button"
            >
              <span className="poster-index-num">{project.index}</span>
              <span className="poster-index-copy">
                <span className="poster-index-name">{project.title}</span>
                <span className="poster-index-meta">
                  {getIndexSubtitle(project.slug, project.discipline)} →
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
