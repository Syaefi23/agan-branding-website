import { AganLogo } from "./AganLogo.tsx";

export function Header(): React.JSX.Element {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a aria-label="Beranda Agan Branding" className="brand-link" href="#top">
          <AganLogo height={34} variant="dark" />
        </a>

        <nav aria-label="Navigasi utama" className="header-nav">
          <a href="#karya">Karya Pilihan</a>
          <a href="#layanan">Layanan</a>
          <a href="#proses">Proses Kerja</a>
        </nav>

        <a className="btn btn-primary header-cta" href="#kontak">
          Mulai Proyek
        </a>
      </div>
    </header>
  );
}
