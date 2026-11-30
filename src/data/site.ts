export type ServiceId = "desain-logo" | "desain-kemasan" | "gambar-promosi";

export type ProjectCategory = "logo-branding" | "kemasan" | "promosi-digital";

export interface SocialLink {
  readonly handle: string;
  readonly url: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly designerName: string;
  readonly location: string;
  /**
   * Nomor WhatsApp aktif untuk semua tombol & form brief
   * (format internasional tanpa tanda `+` atau spasi).
   */
  readonly whatsappNumber: string;
  readonly whatsappGreeting: string;
  readonly instagramBrand: SocialLink;
  readonly instagramDesigner: SocialLink;
  /**
   * URL Katalog Portfolio Lengkap (Notion Site / Canva / Google Drive / PDF publik).
   * Jika kosong (""), tombol "Lihat Semua Karya" otomatis membuka WhatsApp untuk meminta katalog.
   */
  readonly portfolioCatalogUrl: string;
  readonly portfolioCatalogRequestText: string;
  /**
   * Opsi kisaran budget untuk Form Brief. Ubah atau sesuaikan kapan saja.
   */
  readonly budgetOptions: ReadonlyArray<string>;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: "Agan Branding",
  designerName: "Muhammad Ivan Banalfa",
  location: "Indonesia",
  whatsappNumber: "6281227044606",
  whatsappGreeting:
    "Halo Agan Branding! Saya tertarik mendiskusikan kebutuhan desain untuk produk saya.",
  instagramBrand: {
    handle: "@aganbranding",
    url: "https://www.instagram.com/aganbranding/",
  },
  instagramDesigner: {
    handle: "@vanbnlf",
    url: "https://www.instagram.com/vanbnlf/",
  },
  portfolioCatalogUrl: "https://canva.link/hgjg4jvu74gcttx",
  portfolioCatalogRequestText:
    "Halo Agan Branding! Boleh kirimkan link katalog portfolio lengkap agar saya bisa melihat lebih banyak karya?",
  budgetOptions: [
    "< Rp 2 Juta",
    "Rp 2 – 5 Juta",
    "Rp 5 – 10 Juta",
    "> Rp 10 Juta / Diskusi Dulu",
  ],
};

export interface ServiceItem {
  readonly id: ServiceId;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly deliverables: ReadonlyArray<string>;
  readonly filterCategory: ProjectCategory;
}

export const SERVICES: ReadonlyArray<ServiceItem> = [
  {
    id: "desain-logo",
    index: "01",
    title: "Desain Logo & Visual Branding",
    subtitle: "Fondasi identitas agar brand langsung dipercaya",
    description:
      "Dari sketsa awal hingga konstruksi grid geometris yang presisi. Anda mendapatkan identitas visual lengkap yang mudah diingat, luwes di cetak maupun layar, dan membedakan produk dari kompetitor.",
    deliverables: [
      "Eksplorasi konsep & sketsa manual terarah",
      "Konstruksi grid logo utama & alternatif",
      "Palet warna, tipografi & elemen grafis/pattern",
      "File master vektor (AI, SVG, PDF, PNG transparan)",
    ],
    filterCategory: "logo-branding",
  },
  {
    id: "desain-kemasan",
    index: "02",
    title: "Desain Kemasan Produk",
    subtitle: "Kemasan yang menjual sendiri di rak maupun marketplace",
    description:
      "Merancang kemasan standing pouch, dus, label botol, dan stiker dengan hierarki informasi yang bersih—menonjolkan nilai jual produk Anda agar pembeli langsung yakin dalam hitungan detik.",
    deliverables: [
      "Tata letak depan-belakang & informasi izin edar",
      "Komposisi foto produk, klaim unggulan & tipografi",
      "Mockup 3D realistis untuk presentasi & promosi",
      "File siap cetak (CMYK & pola potong kemasan)",
    ],
    filterCategory: "kemasan",
  },
  {
    id: "gambar-promosi",
    index: "03",
    title: "Gambar Promosi Produk",
    subtitle: "Visual iklan & etalase yang menghentikan scroll",
    description:
      "Banner marketplace, feed Instagram, poster kampanye, dan aset promosi digital yang selaras dengan karakter merek Anda—siap dipakai untuk mendongkrak klik dan konversi penjualan.",
    deliverables: [
      "Key visual promo & foto komposit produk",
      "Format adaptif Instagram Feed, Story & Marketplace",
      "Sistem elemen grafis modular agar konsisten",
      "Aset resolusi tinggi siap unggah & cetak",
    ],
    filterCategory: "promosi-digital",
  },
];

export interface ProcessStep {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

export const PROCESS_STEPS: ReadonlyArray<ProcessStep> = [
  {
    index: "01",
    title: "Brief & Riset Produk",
    description:
      "Membedah karakter produk, target pembeli, dan posisi harga agar arah visual tepat sasaran sejak awal.",
  },
  {
    index: "02",
    title: "Sketsa & Sistem Grid",
    description:
      "Ide digarap dari coretan tangan lalu dikalibrasi dengan grid geometris supaya proporsinya kokoh di segala ukuran.",
  },
  {
    index: "03",
    title: "Presentasi & Mockup",
    description:
      "Konsep dipresentasikan lengkap dengan palet warna, tipografi, dan simulasi nyata di kemasan, signage, atau media digital.",
  },
  {
    index: "04",
    title: "File Final Siap Pakai",
    description:
      "Serah terima seluruh file master vektor, siap cetak, dan aset digital rapi yang langsung bisa dipakai tim produksi maupun marketing.",
  },
];
