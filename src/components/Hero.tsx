import { SITE_CONFIG } from "../data/site.ts";

interface HeroProps {
  readonly onOpenProject: (slug: string) => void;
}

export function Hero({ onOpenProject }: HeroProps): React.JSX.Element {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-meta">
          <span className="mono-label">
            Studio Visual · {SITE_CONFIG.location} · {SITE_CONFIG.designerName}
          </span>
          <span className="hero-status">
            <span aria-hidden="true" className="status-dot" />
            Terbuka untuk proyek logo, kemasan &amp; visual promosi
          </span>
        </div>

        <div className="hero-grid">
          <div>
            <h1 className="hero-headline">
              Partner visual agar produk Anda{" "}
              <span className="accent-line">langsung dipercaya pembeli.</span>
            </h1>
            <p className="hero-lead">
              Agan Branding membantu pebisnis membangun identitas merek yang
              kuat—mulai dari desain logo yang presisi, kemasan yang memikat di
              rak maupun marketplace, hingga gambar promosi produk yang siap
              menjual.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#kontak">
                Konsultasi Proyek →
              </a>
              <a className="btn btn-secondary" href="#karya">
                Lihat Karya Pilihan
              </a>
            </div>

            <div aria-label="Cakupan layanan" className="hero-pillars">
              <a className="pillar-link" href="#layanan">
                Desain Logo &amp; Branding
              </a>
              <a className="pillar-link" href="#layanan">
                Desain Kemasan Produk
              </a>
              <a className="pillar-link" href="#layanan">
                Gambar Promosi Produk
              </a>
            </div>
          </div>

          <div aria-label="Cuplikan karya unggulan" className="hero-showcase">
            <button
              className="hero-thumb hero-thumb-wide"
              onClick={() => {
                onOpenProject("warung-nasi-kak-yanti");
              }}
              type="button"
            >
              <span className="hero-thumb-media">
                <img
                  alt="Mockup topi, papan nama, dan apron Warung Nasi Kak Yanti"
                  className="hero-thumb-img-bottom"
                  src="/assets/projects/kak-yanti/slide-05.webp"
                />
              </span>
              <span className="hero-thumb-caption">
                <span>Warung Nasi Kak Yanti</span>
                <span className="hero-thumb-tag">Studi Kasus</span>
              </span>
            </button>

            <button
              className="hero-thumb hero-thumb-square"
              onClick={() => {
                onOpenProject("sweetoes");
              }}
              type="button"
            >
              <span className="hero-thumb-media">
                <img
                  alt="Desain kemasan pouch Sweetoes Keripik Jamur"
                  src="/assets/projects/sweetoes-cover.webp"
                />
              </span>
              <span className="hero-thumb-caption">
                <span>Sweetoes</span>
                <span className="hero-thumb-tag">Kemasan</span>
              </span>
            </button>

            <button
              className="hero-thumb hero-thumb-square"
              onClick={() => {
                onOpenProject("hackta-tech-academy");
              }}
              type="button"
            >
              <span className="hero-thumb-media">
                <img
                  alt="Ikon aplikasi dan sistem pola grafis modular HACKTA Tech Academy"
                  src="/assets/projects/hackta-detail.webp"
                />
              </span>
              <span className="hero-thumb-caption">
                <span>HACKTA</span>
                <span className="hero-thumb-tag">Logo &amp; Digital</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
