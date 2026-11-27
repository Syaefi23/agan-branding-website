# Dokumen Desain — Website Portofolio & Jasa Agan Branding

## 1. Tujuan & Alasan
- Membangun website portofolio sekaligus pemasaran jasa untuk **Agan Branding** (**Muhammad Ivan Banalfa**, `@aganbranding` / `@vanbnlf`) dengan kualitas presentasi visual setara situs portofolio di Awwwards.
- **Target audiens:** Pebisnis di Indonesia yang ingin memasarkan produknya lewat **desain logo & visual branding**, **desain kemasan**, dan **gambar promosi produk**.
- **Ukuran berhasil:** Pengunjung yang melihat karya dan proses pengerjaan di website langsung yakin dengan kualitas Agan Branding, lalu mengisi form brief singkat atau langsung menghubungi via WhatsApp.

## 2. Target, Bukan Target, & Pantangan
- **Target (Goals):**
  - Menampilkan seluruh karya nyata dari `D:\AGANBRANDING` secara bersih dan berkelas, dengan **Warung Nasi Kak Yanti** sebagai studi kasus unggulan lengkap (mengangkat 9 halaman PDF presentasi: konsep Maskot vs Monogram KY, proses sketsa → grid → vektor, palet warna, tipografi, pattern rempah Nusantara, hingga mockup final).
  - Memosisikan ketiga layanan (**Desain Logo & Visual Branding**, **Desain Kemasan**, **Gambar Promosi Produk**) sebagai satu kesatuan *partner visual produk*.
  - Mengonversi calon klien lewat **Form Brief Singkat** (layanan, nama & bisnis/produk, kisaran budget opsional, catatan singkat) yang otomatis merangkai pesan WhatsApp + tombol **Jalur Cepat WhatsApp**.
  - Memudahkan update masa depan cukup lewat dua file data (`src/data/site.ts` untuk nomor WA/kontak/opsi budget & `src/data/projects.ts` untuk daftar proyek).
- **Bukan Target (Non-Goals):**
  - Tanpa backend/database, tanpa halaman login/CMS admin, tanpa daftar harga kaku/checkout, tanpa toggle multi-bahasa di v1, dan tanpa hotlink URL gambar dari Instagram.
- **Pantangan (Anti-Goals):**
  - Terlihat seperti template SaaS generik atau ramai dekorasi sampai menyaingi karya klien.
  - Animasi berat/norak yang mengganggu keterbacaan atau lambat di HP.
  - Teks poster yang dobel dan kekecilan di thumbnail grid.

## 3. Batasan & Aset Nyata (`D:\AGANBRANDING`)
- **Logo Brand (`agan post 3.png`):** Mark lengkungan "A" + panah ke atas & wordmark `Agan BRANDING` (deep navy) — dibuat versi SVG tajam untuk header, footer, dan favicon.
- **4 Proyek Nyata:**
  1. **Warung Nasi Kak Yanti** (*Visual Branding* — studi kasus unggulan dari 9 slide `Revisi_2_Visual_Branding_Presentation_Warung_Kak_Yanti_2025.pdf`, diekspor jadi gambar web lokal di `public/assets/projects/kak-yanti/`).
  2. **Sweetoes Keripik Jamur** (*Re-Design Packaging* — `Porto 1.jpg`).
  3. **HACKTA Tech Academy** (*Visual Branding* & sistem aset digital/sosmed — `Porto 2.jpg`).
  4. **Yayasan Aurora Center Education** (*Visual Branding* — `Porto 3.jpg`).
- **Perlakuan Gambar:** Untuk Hero & Grid portofolio, diambil potongan (*crop*) area visual karyanya saja dari `Porto 1–3.jpg` (dan slide bersih dari PDF Kak Yanti) agar lapang & bebas teks dobel; poster utuh `Porto 1–4.jpg` tetap ditampilkan di dalam halaman detail studi kasus.
- **Placeholder Mudah Edit:** Nomor WhatsApp (`6281200000000`) dan kisaran budget IDR (opsional) ditaruh terpusat di `src/data/site.ts`.

## 4. Pendekatan yang Dipilih
**Vite + React + TypeScript — Editorial SPA + Studi Kasus Interaktif.** Transisi halus, filter kategori responsif, studi kasus multi-konsep untuk Warung Nasi Kak Yanti, generator brief WhatsApp langsung di browser, dan konfigurasi linting ketat `oxlint` + `@cloudflare/oxlint-config`.

## 5. Arsitektur & Pengalaman Website
- **Sistem Visual (Editorial Terang & Bersih):** Latar `#F7F6F2` / `#FAFAFA`, kartu `#FFFFFF`, aksen deep navy `#002654`, aksen kobalt `#0B5FD6`, tinta `#121316`, abu baca `#575B66`.
- **Alur Halaman:** Header Sticky Minimalis → Hero Editorial + Pratinjau Karya → Karya Pilihan (`#karya/<slug>` Overlay Studi Kasus) → Layanan 3 Pilar → Proses Kerja & Tentang → Form Brief Singkat + Jalur Cepat WhatsApp → Footer Deep Navy.
