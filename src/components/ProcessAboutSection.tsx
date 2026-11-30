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
            <h2 className="section-title">
              Terstruktur dari Sketsa hingga Siap Produksi
            </h2>
          </div>
          <p className="section-header-lead">
            Setiap keputusan bentuk, warna, dan tata letak dibangun beralasan—bukan
            sekadar menebak selera.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <article className="process-card" key={step.index}>
              <h3 className="process-step-title">
                <span className="process-step-num">{step.index}</span>
                <span>{step.title}</span>
              </h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="about-strip">
          <div className="about-strip-copy">
            <h3>{SITE_CONFIG.designerName}</h3>
            <p className="about-role">
              Founder &amp; Brand/Packaging Designer · Agan Branding
            </p>
            <p className="about-bio">
              Membantu UMKM hingga brand bertumbuh di Indonesia tampil lebih
              meyakinkan lewat identitas visual, kemasan, dan materi promosi
              yang bersih serta siap pakai.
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
              Instagram Desainer {SITE_CONFIG.instagramDesigner.handle} ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
