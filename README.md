# PT New Toretto Trans — Website

Website resmi **PT New Toretto Trans Tour & Travel** untuk menampilkan katalog paket wisata, destinasi unggulan, layanan sewa mobil/Hiace, dan sewa bus pariwisata dari Surabaya dengan pemesanan langsung via WhatsApp dan email.

🌐 **Production:** [https://toretto.biz.id](https://toretto.biz.id)

## Fitur Utama

- **Katalog Tour & Destinasi** — Daftar destinasi Jawa Timur serta 6 halaman detail paket tour statis (`/tour/[slug]`).
- **Sewa Mobil & Bus Pariwisata** — Katalog dan halaman detail armada berbasis slug (7 unit mobil/Hiace dan 2 unit bus pariwisata) lengkap dengan kapasitas, fasilitas, dan estimasi tarif harian.
- **Pemesanan Cepat** — Tombol CTA langsung ke WhatsApp (pesan terformat otomatis sesuai unit) dan email.
- **SEO & Static Generation (SSG)** — Prerender seluruh halaman konten dengan `generateStaticParams`, metadata Open Graph/Twitter Card, canonical URL, `sitemap.xml` dinamis, `robots.txt`, JSON-LD schema, dan redirect permanen (`308`) dari URL numerik lama.
- **Optimasi Aset Gambar** — Skrip utilitas `scripts/convert-to-webp.mjs` untuk mengonversi dan mengompres gambar di `public/` ke format WebP asli.

## Tech Stack

- **Framework:** Next.js `16.2.7` (App Router, Turbopack, SSG)
- **Bahasa:** TypeScript (`strict` mode, path alias `@/*` → `./src/*`)
- **Styling:** Tailwind CSS & PostCSS
- **Font & Media:** `next/font/google` (`Geist`, `Geist_Mono`) dan `next/image`
- **Icons:** `lucide-react`
- **Tooling:** ESLint, `sharp` (untuk skrip konversi WebP)

## Struktur Proyek

```text
toretto-trans/
├── public/
│   ├── images/
│   │   ├── destinations/        # 4 foto destinasi (.webp)
│   │   ├── tours/               # 6 foto paket tour (.webp)
│   │   └── vehicles/            # 9 foto armada mobil & bus (.webp)
│   ├── favicon.ico
│   ├── logo.webp
│   └── PT_New_Toretto_Trans_Logo.webp
├── scripts/
│   └── convert-to-webp.mjs      # Skrip konversi & kompresi gambar ke WebP
├── src/
│   ├── app/
│   │   ├── destinasi/
│   │   ├── sewa-bus/
│   │   │   └── [slug]/
│   │   ├── sewa-mobil/
│   │   │   └── [slug]/
│   │   ├── tentang/
│   │   ├── tour/
│   │   │   └── [slug]/
│   │   ├── globals.css
│   │   ├── layout.tsx           # Metadata global, verifikasi GSC, JSON-LD
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layouts/             # Header, Navbar, Footer, BrandLogo
│   │   ├── providers/           # AppProviders
│   │   ├── sections/
│   │   ├── transitions/         # PageTransition
│   │   └── Seo.tsx              # Helper buildMetadata() + canonical & OG
│   ├── data/
│   │   └── mock.ts              # Data tour, destinasi, statistik, testimoni, armada
│   ├── hooks/
│   ├── lib/
│   │   ├── seo-utils.ts         # Konstanta URL/kontak, helper slug & JSON-LD
│   │   └── utils.ts
│   ├── store/                   # State management & slices
│   ├── types/
│   │   └── index.ts
│   └── ui/
├── next.config.ts               # Konfigurasi Next.js & redirect 308 URL lama
└── tsconfig.json
```

## Daftar Route

Build produksi menghasilkan **25/25 static output** dengan **21 URL konten** yang terdaftar di `sitemap.xml`:

| Route                | Mode            | Keterangan                              |
| :------------------- | :-------------- | :-------------------------------------- |
| `/`                  | Static          | Beranda                                 |
| `/destinasi`         | Static          | Daftar destinasi wisata                 |
| `/tour`              | Static          | Katalog paket tour                      |
| `/tour/[slug]`       | SSG (6 halaman) | Detail paket tour                       |
| `/sewa-mobil`        | Static          | Katalog sewa mobil & Hiace              |
| `/sewa-mobil/[slug]` | SSG (7 halaman) | Detail armada mobil & Hiace             |
| `/sewa-bus`          | Static          | Katalog sewa bus pariwisata             |
| `/sewa-bus/[slug]`   | SSG (2 halaman) | Detail armada Medium Bus & Big Bus      |
| `/tentang`           | Static          | Profil perusahaan                       |
| `/sitemap.xml`       | Static          | Sitemap dinamis berbasis slug           |
| `/robots.txt`        | Static          | Konfigurasi crawler & referensi sitemap |

## Menjalankan Secara Lokal

### Prasyarat

- Node.js (LTS) dan `npm`

### Instalasi & Development

```bash
git clone [https://github.com/SeptianProject/toretto-trans.git](https://github.com/SeptianProject/toretto-trans.git)
cd toretto-trans
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Build & Verifikasi

```bash
# Generate tipe route Next.js & cek TypeScript
npx next typegen && npx tsc --noEmit

# Build produksi
npm run build

# Jalankan server produksi lokal
npm run start
```

### Troubleshooting Cepat

- **Error `File '.next/types/...' not found` setelah menghapus `.next`:** jalankan `npx next typegen`, lalu restart TypeScript Server di editor.
- **Warning `[DEP0205] module.register() is deprecated`:** berasal dari `@tailwindcss/node` pada versi Node.js terbaru dan aman diabaikan.
- **Error internal Turbopack saat dev:** bersihkan cache dengan `rm -rf .next && npm run dev`, atau gunakan `npx next dev --webpack` sementara.

## Mengelola Data & Aset

### Tambah/Ubah Armada atau Paket Tour

Seluruh data saat ini terpusat di `src/data/mock.ts`:

- `mockTours` — pastikan setiap item memiliki `slug` unik.
- `mockVehicles` — pastikan setiap item memiliki `slug` unik (`type: "mobil"` atau `"bis"`).
- `sitemap.ts` dan `generateStaticParams` akan otomatis mengikuti perubahan data saat build.

### Konversi Gambar ke WebP

Letakkan file gambar baru di folder `public/images/...` lalu jalankan:

```bash
node scripts/convert-to-webp.mjs
```

Skrip akan melewati file yang sudah berformat WebP asli dan hanya memproses ulang gambar PNG/JPEG.

## Konfigurasi SEO & Redirect

- **Canonical & Metadata:** `buildMetadata()` di `src/components/Seo.tsx` mengatur `alternates.canonical`, `openGraph` (`siteName`, `locale: "id_ID"`), dan `twitter` per halaman. `title.template` di `layout.tsx` disetel `"%s"` untuk menghindari duplikasi nama brand.
- **Structured Data (JSON-LD):** `AutoRental` + `TravelAgency` (`#organization`) di `src/app/layout.tsx`, serta schema `Service`, `BreadcrumbList`, dan `FAQPage` pada halaman detail bus (`sewa-bus/[slug]`).
- **Google Search Console:** Meta tag verifikasi dikonfigurasi lewat `metadata.verification.google` di `src/app/layout.tsx` (hanya nilai token, tanpa prefix `google-site-verification=`).
- **Legacy Redirects (`308 Permanent Redirect`):** Dikonfigurasi di `next.config.ts` untuk memetakan URL numerik lama ke slug baru:
  - `/sewa-mobil/1` → `/sewa-mobil/toyota-alphard`
  - `/sewa-mobil/2` → `/sewa-mobil/toyota-avanza`
  - `/sewa-mobil/3` → `/sewa-mobil/toyota-innova-reborn`
  - `/sewa-mobil/4` → `/sewa-mobil/toyota-innova-zenix-q`
  - `/sewa-mobil/5` → `/sewa-mobil/toyota-hiace-premio`
  - `/sewa-mobil/6` → `/sewa-mobil/toyota-innova-zenix-g`
  - `/sewa-mobil/7` → `/sewa-mobil/toyota-hiace-commuter`
  - `/sewa-bus/8` → `/sewa-bus/medium-bus-pariwisata`
  - `/sewa-bus/9` → `/sewa-bus/big-bus-pariwisata`

## Catatan Pengembangan Selanjutnya

- [ ] Tambahkan `public/og-image.jpg` (1200×630 px) dan arahkan `DEFAULT_OG_IMAGE` (`src/lib/seo-utils.ts`), `layout.tsx`, serta `Seo.tsx` ke satu konstanta yang sama.
- [ ] Ganti 3 foto destinasi beresolusi thumbnail (`bromo.webp`, `banyuwangi.webp`, `madura.webp`) dengan resolusi minimal `1200×800 px`.
- [ ] Lengkapi folder `public/images/avatars/` untuk data `mockTestimonials` atau ganti ke avatar inisial agar tidak memicu `404`.
- [ ] Rapikan nama file gambar di `public/images/tours/` (hapus spasi ke kebab-case) dan typo `toyota-alpard.webp` → `toyota-alphard.webp`.
- [ ] Tingkatkan kontras teks kuning (`text-amber-600`/`700`) pada label light theme di `Footer.tsx` dan `/tentang`, serta pastikan konsistensi light theme di seluruh halaman armada.
- [ ] Bersihkan file kosong (0 byte) di `src/components/sections/`, `src/hooks/`, `src/ui/` dan SVG boilerplate bawaan Next.js di `public/` jika tidak digunakan.

## Kontak Bisnis

- **Perusahaan:** PT New Toretto Trans Tour & Travel
- **Alamat:** Jl. Tenggilis Lama IV No.10, Tenggilis Mejoyo, Kec. Tenggilis Mejoyo, Surabaya, Jawa Timur 60292
- **WhatsApp:** +62 851-0363-2966
- **Email:** pt.newtorettotrans@gmail.com
- **Jam Operasional:** Senin – Minggu, 08.00 – 17.00 WIB
