import type { ProjectCategory, ServiceId } from "./site.ts";

export type ProjectFilter = "all" | ProjectCategory;

export interface ColorSwatch {
  readonly name: string;
  readonly hex: string;
  readonly lightText: boolean;
}

export interface FontSpec {
  readonly role: string;
  readonly name: string;
}

export interface ConceptShowcase {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly heroImage: string;
  readonly paletteImage: string;
  readonly typefaceImage: string;
  readonly mockupImage: string;
  readonly swatches: ReadonlyArray<ColorSwatch>;
  readonly fonts: ReadonlyArray<FontSpec>;
}

export interface Project {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly client: string;
  readonly year: string;
  readonly discipline: string;
  readonly categories: ReadonlyArray<ProjectCategory>;
  readonly relatedService: ServiceId;
  readonly featured?: boolean;
  readonly summary: string;
  readonly challenge: string;
  readonly approach: string;
  readonly deliverables: ReadonlyArray<string>;
  readonly coverImage: string;
  readonly coverAlt: string;
  readonly coverFit?: "cover" | "contain";
  readonly coverPosition?: string;
  readonly coverTrimTop?: boolean;
  readonly coverBg?: string;
  readonly detailImage?: string;
  readonly detailAlt?: string;
  readonly posterImage: string;
  readonly patternImage?: string;
  readonly concepts?: ReadonlyArray<ConceptShowcase>;
}

export interface ProjectFilterOption {
  readonly id: ProjectFilter;
  readonly label: string;
}

export const PROJECT_FILTERS: ReadonlyArray<ProjectFilterOption> = [
  { id: "all", label: "Semua" },
  { id: "logo-branding", label: "Logo & Branding" },
  { id: "kemasan", label: "Kemasan" },
  { id: "promosi-digital", label: "Promosi & Digital" },
];

/**
 * Daftar portofolio Agan Branding.
 *
 * Cara menambah karya baru (misalnya "Gambar Promosi Produk"):
 * 1. Simpan gambar aset ke `public/assets/projects/<nama-file>.webp`.
 * 2. Tambahkan satu objek Project baru ke array `PROJECTS` di bawah dengan
 *    `categories: ["promosi-digital"]` dan `relatedService: "gambar-promosi"`.
 */
export const PROJECTS: ReadonlyArray<Project> = [
  {
    slug: "warung-nasi-kak-yanti",
    index: "01",
    title: "Warung Nasi Kak Yanti",
    client: "Warung Nasi Kak Yanti — Sejak 2009",
    year: "2025",
    discipline: "Visual Branding · Studi Kasus Lengkap",
    categories: ["logo-branding"],
    relatedService: "desain-logo",
    featured: true,
    summary:
      "Identitas visual kuliner Nusantara sejak 2009 dengan dua eksplorasi konsep menyeluruh: maskot karakter ramah dan monogram tipografis KY.",
    challenge:
      "Memperkuat identitas visual warung nasi legendaris yang telah berdiri sejak 2009 agar tampil lebih tepercaya, menggugah selera, dan konsisten di seragam, papan nama, hingga media promosi tanpa kehilangan kehangatan rumahan.",
    approach:
      "Kami menyusun dua arah konsep utuh—ilustrasi maskot karakter Kak Yanti yang ramah dan monogram KY yang elegan—dibangun dari sketsa tangan ke sistem grid presisi, dipadukan palet marun-krem-emas, pattern rempah Nusantara khusus, serta simulasi mockup aplikasi nyata.",
    deliverables: [
      "2 Konsep Logo Lengkap (Maskot & Monogram\u00A0KY)",
      "Proses Sketsa Tangan & Grid Geometris",
      "Pattern Khusus Rempah-Rempah Nusantara",
      "Sistem Warna & Pasangan Tipografi",
      "Mockup Topi, Papan Nama (Signage) & Apron",
    ],
    coverImage: "/assets/projects/kak-yanti/slide-01.webp",
    coverAlt:
      "Presentasi identitas visual Warung Nasi Kak Yanti dengan ilustrasi maskot dan badge maroon",
    coverTrimTop: true,
    posterImage: "/assets/projects/kak-yanti-poster.webp",
    patternImage: "/assets/projects/kak-yanti/slide-04.webp",
    concepts: [
      {
        id: "maskot",
        label: "Konsep 01",
        title: "Maskot Karakter & Emblem",
        summary:
          "Pendekatan personal branding lewat ilustrasi wajah Kak Yanti yang hangat dan bersahabat, dibingkai badge klasik berornamen rempah untuk kesan otentik & 'homy'.",
        heroImage: "/assets/projects/kak-yanti/slide-01.webp",
        paletteImage: "/assets/projects/kak-yanti/slide-02.webp",
        typefaceImage: "/assets/projects/kak-yanti/slide-03.webp",
        mockupImage: "/assets/projects/kak-yanti/slide-05.webp",
        swatches: [
          { name: "Maroon Heritage", hex: "#6E0003", lightText: true },
          { name: "Cabai Nusantara", hex: "#9B1C13", lightText: true },
          { name: "Krem Hangat", hex: "#F0E5CF", lightText: false },
          { name: "Sandstone Cream", hex: "#EAD5C0", lightText: false },
        ],
        fonts: [
          { role: "Font Utama", name: "Castle T Bold" },
          { role: "Font Penunjang", name: "Banff" },
        ],
      },
      {
        id: "monogram-ky",
        label: "Konsep 02",
        title: "Monogram KY & Sistem Grid",
        summary:
          "Alternatif modern berbasis ligatur huruf K dan Y dengan aksen bintang empat sudut, dikembangkan dari sketsa pensil ke grid proporsional untuk fleksibilitas jangka panjang.",
        heroImage: "/assets/projects/kak-yanti/slide-06.webp",
        paletteImage: "/assets/projects/kak-yanti/slide-07.webp",
        typefaceImage: "/assets/projects/kak-yanti/slide-08.webp",
        mockupImage: "/assets/projects/kak-yanti/slide-09.webp",
        swatches: [
          { name: "Maroon Heritage", hex: "#6E0003", lightText: true },
          { name: "Cabai Nusantara", hex: "#9B1C13", lightText: true },
          { name: "Kunyit Emas", hex: "#F8B202", lightText: false },
          { name: "Off-White Kanvas", hex: "#EDEBDE", lightText: false },
        ],
        fonts: [
          { role: "Font Utama", name: "Times New Roman (Modified)" },
          { role: "Font Penunjang", name: "Montserrat Semi Bold" },
        ],
      },
    ],
  },
  {
    slug: "sweetoes",
    index: "02",
    title: "Sweetoes Keripik Jamur",
    client: "Sweetoes Group — Medan",
    year: "2025",
    discipline: "Re-Design Packaging",
    categories: ["kemasan"],
    relatedService: "desain-kemasan",
    summary:
      "Perancangan ulang kemasan standing pouch untuk produk keripik jamur rendah MSG dengan visual minimalis yang bersih dan jujur.",
    challenge:
      "Membangun persepsi konsumen terhadap nilai utama produk—sajian keripik jamur rendah MSG dengan racikan bumbu homemade—agar terlihat meyakinkan, higienis, dan menonjol di tengah kemasan camilan yang sering kali terlalu ramai.",
    approach:
      "Kami menerapkan pendekatan visual minimalis dengan komposisi foto produk nyata di atas meja bersih, ikon klaim keunggulan yang langsung terbaca, serta hierarki label Halal dan info produksi yang rapi untuk memberi kesan clean dan jujur.",
    deliverables: [
      "Re-Design Kemasan Standing Pouch",
      "Komposisi Visual Produk & Klaim Alami",
      "Tata Letak Label Halal, P-IRT & Berat Bersih",
      "Mockup Presentasi Produk Siap Promosi",
    ],
    coverImage: "/assets/projects/sweetoes-cover.webp",
    coverAlt: "Desain ulang kemasan standing pouch Sweetoes Keripik Jamur bersama sajian produknya",
    posterImage: "/assets/projects/sweetoes-poster.webp",
  },
  {
    slug: "hackta-tech-academy",
    index: "03",
    title: "HACKTA Tech Academy",
    client: "HACKTA Tech Academy",
    year: "2025",
    discipline: "Visual Branding & Aset Digital",
    categories: ["logo-branding", "promosi-digital"],
    relatedService: "desain-logo",
    summary:
      "Identitas visual akademi teknologi dengan sistem grid geometris presisi dan pola grafis modular untuk aset digital serta media sosial.",
    challenge:
      "Menciptakan identitas visual yang merepresentasikan struktur pemrograman (coding), logika, dan konektivitas secara jelas, sekaligus mudah diturunkan menjadi konten promosi digital yang seragam.",
    approach:
      "Logo dirancang di atas grid geometris terukur dengan varian Primary dan Secondary. Palet kuning-hitam dipilih untuk memancarkan energi inovasi, lalu diperluas menjadi sistem elemen grafis modular yang konsisten di ikon aplikasi, aset digital, dan media sosial.",
    deliverables: [
      "Logo Primary, Secondary & Konstruksi Grid",
      "Sistem Elemen Grafis Modular",
      "Ikon Aplikasi & Aset Media Sosial",
      "Panduan Palet Warna Kuning-Hitam",
    ],
    coverImage: "/assets/projects/hackta-cover.webp",
    coverAlt: "Konstruksi grid geometris dan varian logo HACKTA Tech Academy",
    coverFit: "contain",
    coverBg: "#ffffff",
    detailImage: "/assets/projects/hackta-detail.webp",
    detailAlt: "Ikon aplikasi dan sistem pola grafis modular HACKTA Tech Academy",
    posterImage: "/assets/projects/hackta-poster.webp",
  },
  {
    slug: "yayasan-aurora",
    index: "04",
    title: "Yayasan Aurora Center Education",
    client: "Yayasan Aurora Center Education",
    year: "2025",
    discipline: "Visual Branding",
    categories: ["logo-branding"],
    relatedService: "desain-logo",
    summary:
      "Identitas visual komprehensif untuk institusi pendidikan dengan simbol perisai, buku, dan gradasi biru-ungu modern.",
    challenge:
      "Membangun citra lembaga pendidikan yang terasa profesional, dapat dipercaya oleh orang tua dan peserta didik, sekaligus relevan dengan semangat belajar masa depan.",
    approach:
      "Menggabungkan simbol perisai (proteksi institusi), bola dunia, dan buku (edukasi) dalam satu lambang modern berpadu wordmark AURORA beraksen bintang. Gradasi biru-ungu dipilih untuk menegaskan visi yang progresif dan tepercaya.",
    deliverables: [
      "Logo Wordmark Yayasan Aurora",
      "Emblem Perisai & Simbol Institusi",
      "Sistem Warna Gradasi Biru-Ungu",
      "Banner Identitas Lembaga Pendidikan",
    ],
    coverImage: "/assets/projects/aurora-cover.webp",
    coverAlt: "Banner logo wordmark Yayasan Aurora Center Education berlatar gradasi biru-ungu",
    coverFit: "contain",
    coverBg: "linear-gradient(135deg, #21518a 0%, #262578 45%, #462796 100%)",
    detailImage: "/assets/projects/aurora-emblem.webp",
    detailAlt: "Emblem perisai dan simbol buku Yayasan Aurora Center Education",
    posterImage: "/assets/projects/aurora-poster.webp",
  },
];
