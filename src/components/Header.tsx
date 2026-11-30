import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../data/site.ts";
import { AganLogo } from "./AganLogo.tsx";

type SectionId = "karya" | "layanan" | "proses" | "kontak";

const SECTION_IDS: ReadonlyArray<SectionId> = [
  "karya",
  "layanan",
  "proses",
  "kontak",
];

function isSectionId(value: string): value is SectionId {
  return SECTION_IDS.some((id) => id === value);
}

export function Header(): React.JSX.Element {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && isSectionId(entry.target.id)) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 },
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="header-brand-group">
          <a aria-label="Beranda Agan Branding" className="brand-link" href="#top">
            <AganLogo height={32} variant="dark" />
          </a>
          <span aria-hidden="true" className="header-divider" />
          <span className="header-founder">{SITE_CONFIG.designerName}</span>
        </div>

        <nav aria-label="Navigasi utama" className="header-nav">
          <a
            aria-current={activeSection === "karya" ? "location" : undefined}
            className={activeSection === "karya" ? "is-active" : undefined}
            href="#karya"
          >
            Karya
          </a>
          <a
            aria-current={activeSection === "layanan" ? "location" : undefined}
            className={activeSection === "layanan" ? "is-active" : undefined}
            href="#layanan"
          >
            Layanan
          </a>
          <a
            aria-current={activeSection === "proses" ? "location" : undefined}
            className={activeSection === "proses" ? "is-active" : undefined}
            href="#proses"
          >
            Proses
          </a>
          <a
            aria-current={activeSection === "kontak" ? "location" : undefined}
            className={`header-brief-link ${activeSection === "kontak" ? "is-active" : ""}`}
            href="#kontak"
          >
            Brief
          </a>
        </nav>
      </div>

      <nav aria-label="Navigasi cepat" className="mobile-nav-bar">
        <a
          aria-current={activeSection === "karya" ? "location" : undefined}
          className={activeSection === "karya" ? "is-active" : undefined}
          href="#karya"
        >
          Karya
        </a>
        <a
          aria-current={activeSection === "layanan" ? "location" : undefined}
          className={activeSection === "layanan" ? "is-active" : undefined}
          href="#layanan"
        >
          Layanan
        </a>
        <a
          aria-current={activeSection === "proses" ? "location" : undefined}
          className={activeSection === "proses" ? "is-active" : undefined}
          href="#proses"
        >
          Proses
        </a>
        <a
          aria-current={activeSection === "kontak" ? "location" : undefined}
          className={activeSection === "kontak" ? "is-active" : undefined}
          href="#kontak"
        >
          Brief
        </a>
      </nav>
    </header>
  );
}
