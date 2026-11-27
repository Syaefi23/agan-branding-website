import { PROCESS_STEPS, SITE_CONFIG } from "../data/site.ts";
import { useReveal } from "../hooks/useReveal.ts";

export function ProcessAboutSection(): React.JSX.Element {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      className={`process-section reveal ${visible ? "is-visible" : ""}`}
      id="proses"
      ref={ref}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">03 / Proses Kerja</span>
            <h2 className="section-title">
              Terstruktur dari Sketsa hingga Siap Produksi
            </h2>
          </div>
          <p className="hero-lead" style={{ margin: 0, maxWidth: "40ch" }}>
            Setiap keputusan bentuk, warna, dan tata letak dibangun beralasan—bukan
            sekadar menebak selera.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <article className="process-card" key={step.index}>
              <span className="mono-label">Tahap {step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="about-strip">
          <div className="about-strip-copy">
            <span className="mono-label">Di Balik Agan Branding</span>
            <h3>{SITE_CONFIG.designerName}</h3>
            <p>
              Brand &amp; Packaging Designer yang berfokus membantu UMKM hingga
              brand bertumbuh di Indonesia tampil lebih meyakinkan melalui
              identitas visual, desain kemasan, dan materi promosi yang bersih
              serta fungsional.
            </p>
          </div>

          <div className="social-pills">
            <a
              className="btn btn-secondary"
              href={SITE_CONFIG.instagramBrand.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              Instagram {SITE_CONFIG.instagramBrand.handle} ↗
            </a>
            <a
              className="btn btn-secondary"
              href={SITE_CONFIG.instagramDesigner.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              {SITE_CONFIG.instagramDesigner.handle} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
