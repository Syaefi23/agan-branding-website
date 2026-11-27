import type { ServiceId } from "../data/site.ts";
import { SERVICES } from "../data/site.ts";
import { useReveal } from "../hooks/useReveal.ts";

interface ServicesSectionProps {
  readonly onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({
  onSelectService,
}: ServicesSectionProps): React.JSX.Element {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      className={`services-section reveal ${visible ? "is-visible" : ""}`}
      id="layanan"
      ref={ref}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="mono-label">02 / Layanan Utama</span>
            <h2 className="section-title">
              Satu Partner untuk Kebutuhan Visual Produk Anda
            </h2>
          </div>
          <p className="hero-lead" style={{ margin: 0, maxWidth: "42ch" }}>
            Tidak perlu pindah-pindah desainer. Logo, kemasan, hingga materi
            promosi dijaga konsistensinya dari satu studio.
          </p>
        </div>

        <div className="services-list">
          {SERVICES.map((service) => (
            <article className="service-row" key={service.id}>
              <span className="service-index">{service.index}</span>

              <div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-subtitle">{service.subtitle}</p>
              </div>

              <div>
                <p className="service-description">{service.description}</p>
                <ul className="service-deliverables">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <button
                className="btn btn-secondary"
                onClick={() => {
                  onSelectService(service.id);
                }}
                type="button"
              >
                Pilih Layanan Ini →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
