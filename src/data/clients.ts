export type ClientLogoId =
  | "google"
  | "mie-gacoan"
  | "nasa"
  | "tesla"
  | "arabian-aramco"
  | "pertamina"
  | "gerindra";

export interface PortfolioClientItem {
  readonly id: string;
  readonly name: string;
  readonly kind: "portfolio-image";
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageBg: string;
  readonly imageFit: "cover" | "contain";
  readonly trimTop?: boolean;
  readonly projectSlug: string;
  readonly isPlaceholder: false;
}

export interface VisualizationClientItem {
  readonly id: string;
  readonly name: string;
  readonly kind: "svg-mark";
  readonly logoId: ClientLogoId;
  readonly isPlaceholder: true;
}

export type ClientItem = PortfolioClientItem | VisualizationClientItem;

/**
 * Daftar logo klien untuk section slider "Our Clients".
 *
 * - Bagian 1 (`isPlaceholder: false`): Klien nyata dari portofolio Agan Branding.
 *   Mengklik kartu akan langsung membuka modal studi kasus proyeknya.
 * - Bagian 2 (`isPlaceholder: true`): Brand tambahan khusus untuk visualisasi tata
 *   letak (bukan klien nyata). Hapus atau ganti entri di bawah ini dengan aset klien
 *   baru kapan saja.
 */
export const CLIENTS: ReadonlyArray<ClientItem> = [
  // Klien Portofolio Nyata Agan Branding
  {
    id: "warung-nasi-kak-yanti",
    name: "Warung Nasi Kak Yanti",
    kind: "portfolio-image",
    imageSrc: "/assets/projects/kak-yanti/slide-01.webp",
    imageAlt: "Logo dan maskot Warung Nasi Kak Yanti",
    imageBg: "#6E0003",
    imageFit: "cover",
    trimTop: true,
    projectSlug: "warung-nasi-kak-yanti",
    isPlaceholder: false,
  },
  {
    id: "sweetoes",
    name: "Sweetoes Keripik Jamur",
    kind: "portfolio-image",
    imageSrc: "/assets/projects/sweetoes-cover.webp",
    imageAlt: "Desain kemasan standing pouch Sweetoes Keripik Jamur",
    imageBg: "#f6f1e4",
    imageFit: "cover",
    projectSlug: "sweetoes",
    isPlaceholder: false,
  },
  {
    id: "hackta-tech-academy",
    name: "HACKTA Tech Academy",
    kind: "portfolio-image",
    imageSrc: "/assets/projects/hackta-cover.webp",
    imageAlt: "Identitas visual dan grid logo HACKTA Tech Academy",
    imageBg: "#ffffff",
    imageFit: "contain",
    projectSlug: "hackta-tech-academy",
    isPlaceholder: false,
  },
  {
    id: "yayasan-aurora",
    name: "Yayasan Aurora Center Education",
    kind: "portfolio-image",
    imageSrc: "/assets/projects/aurora-cover.webp",
    imageAlt: "Logo wordmark Yayasan Aurora Center Education",
    imageBg: "linear-gradient(135deg, #21518a 0%, #262578 45%, #462796 100%)",
    imageFit: "contain",
    projectSlug: "yayasan-aurora",
    isPlaceholder: false,
  },

  // Klien Tambahan untuk Visualisasi Slider (Bukan Klien Nyata)
  {
    id: "google",
    name: "Google",
    kind: "svg-mark",
    logoId: "google",
    isPlaceholder: true,
  },
  {
    id: "mie-gacoan",
    name: "Mie Gacoan",
    kind: "svg-mark",
    logoId: "mie-gacoan",
    isPlaceholder: true,
  },
  {
    id: "nasa",
    name: "NASA",
    kind: "svg-mark",
    logoId: "nasa",
    isPlaceholder: true,
  },
  {
    id: "tesla",
    name: "Tesla",
    kind: "svg-mark",
    logoId: "tesla",
    isPlaceholder: true,
  },
  {
    id: "arabian-aramco",
    name: "Arabian Aramco",
    kind: "svg-mark",
    logoId: "arabian-aramco",
    isPlaceholder: true,
  },
  {
    id: "pertamina",
    name: "Pertamina",
    kind: "svg-mark",
    logoId: "pertamina",
    isPlaceholder: true,
  },
  {
    id: "gerindra",
    name: "Gerindra",
    kind: "svg-mark",
    logoId: "gerindra",
    isPlaceholder: true,
  },
];
