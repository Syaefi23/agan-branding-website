import { PROCESS_STEPS, SITE_CONFIG } from "../data/site.ts";

export function ProcessAboutSection(): React.JSX.Element {
  return (
    <section className="process-section" id="proses">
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

        <div className="process-table">
          {PROCESS_STEPS.map((step) => (
            <article className="process-cell" key={step.index}>
              <h3 className="process-step-title">
                <span className="process-step-num">{step.index}</span>
                <span>{step.title}</span>
              </h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="about-colophon">
          <svg
            aria-hidden="true"
            className="about-colophon-watermark"
            fill="none"
            viewBox="0 0 42 44"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              clipRule="evenodd"
              d="M21 3C11.059 3 5 9.8 5 21v17a2.5 2.5 0 0 0 2.5 2.5h7.2A2.5 2.5 0 0 0 17.2 38V24.8h-1.1c-2 0-3-2.2-1.6-3.7l5-5.6a1.9 1.9 0 0 1 3 0l5 5.6c1.4 1.5.4 3.7-1.6 3.7h-1.1V38a2.5 2.5 0 0 0 2.5 2.5h7.2A2.5 2.5 0 0 0 37 38V21C37 9.8 30.941 3 21 3Z"
              fill="currentColor"
              fillRule="evenodd"
            />
          </svg>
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
              className="btn btn-colophon-link"
              href={SITE_CONFIG.instagramBrand.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              Instagram {SITE_CONFIG.instagramBrand.handle} ↗
            </a>
            <a
              className="btn btn-colophon-link"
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
