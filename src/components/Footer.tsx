import { SITE_CONFIG } from "../data/site.ts";
import { buildWhatsAppUrl } from "../lib/brief.ts";
import { AganLogo } from "./AganLogo.tsx";

export function Footer(): React.JSX.Element {
  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting,
  );
  const catalogUrl =
    SITE_CONFIG.portfolioCatalogUrl.trim() !== ""
      ? SITE_CONFIG.portfolioCatalogUrl
      : buildWhatsAppUrl(
          SITE_CONFIG.whatsappNumber,
          SITE_CONFIG.portfolioCatalogRequestText,
        );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <AganLogo height={42} variant="light" />
            <p className="footer-tagline">
              Partner visual produk untuk pebisnis: desain logo, kemasan, dan
              gambar promosi produk oleh {SITE_CONFIG.designerName}.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>Navigasi</h4>
              <ul>
                <li>
                  <a href="#karya">Karya Pilihan</a>
                </li>
                <li>
                  <a href={catalogUrl} rel="noopener noreferrer" target="_blank">
                    Katalog Lengkap ↗
                  </a>
                </li>
                <li>
                  <a href="#layanan">Layanan</a>
                </li>
                <li>
                  <a href="#proses">Proses Kerja</a>
                </li>
                <li>
                  <a href="#kontak">Brief Proyek</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Terhubung</h4>
              <ul>
                <li>
                  <a href={waUrl} rel="noopener noreferrer" target="_blank">
                    WhatsApp Konsultasi ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.instagramBrand.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Instagram {SITE_CONFIG.instagramBrand.handle} ↗
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.instagramDesigner.url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Instagram Desainer {SITE_CONFIG.instagramDesigner.handle} ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2025–2026 {SITE_CONFIG.brandName} · {SITE_CONFIG.designerName}
          </span>
          <span>Desain Logo · Desain Kemasan · Gambar Promosi Produk</span>
        </div>
      </div>
    </footer>
  );
}
