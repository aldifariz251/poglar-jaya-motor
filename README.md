# Poglar Jaya Motor — Web Profile Business Site

Halaman profil web responsif untuk **Poglar Jaya Motor** yang menampilkan informasi layanan bengkel, galeri foto, peta lokasi Google Maps, tautan konsultasi WhatsApp, serta *slider* ulasan pelanggan interaktif berbasis file `src/data/reviews.json`.

**Live Demo:** [https://www.poglarjayamotor.my.id/](https://www.poglarjayamotor.my.id/)

> **Catatan Migrasi:** Proyek ini sebelumnya dibangun sebagai situs statis (`index.html`), lalu dimigrasikan ke **Next.js (App Router)** dengan **TypeScript**, **Tailwind CSS**, dan **Framer Motion** untuk meningkatkan modularitas komponen, performa, serta pengalaman interaksi pengguna.

## Fitur Utama

- **Desain Responsif**: Mendukung tampilan desktop, tablet, dan *mobile* lengkap dengan menu navigasi *hamburger* pada layar kecil.
- **Navigasi Scroll ke Atas**: Mengklik nama/logo **Poglar Jaya Motor** di pojok kiri atas *navbar* akan menggulir halaman secara halus kembali ke paling atas (`y = 0`) sekaligus menutup menu *mobile* jika sedang terbuka.
- **Slider Ulasan Interaktif**: Menampilkan ulasan pelanggan dari `src/data/reviews.json` dengan dukungan *scroll-snap*, tombol navigasi (`←` / `→`), indikator *dot*, *cursor pointer* saat *hover*, serta *drag/swipe* *mouse* dan sentuh.
- **Filter & Penanganan Ulasan**:
  - Otomatis menyaring ulasan di atas bintang 3 ($> 3$).
  - Membatasi tampilan maksimal 5 ulasan.
  - Mengurutkan ulasan secara deterministik berdasarkan tanggal harian (`YYYY-MM-DD`) di `useEffect` agar urutan berganti per hari tanpa memicu peringatan *prerender* `Math.random()` maupun *hydration mismatch*.
  - Menghitung total jumlah ulasan secara otomatis dari panjang array `reviews`.
  - Menyesuaikan tampilan kartu secara otomatis untuk ulasan yang tidak memiliki komentar tertulis (*rating-only*).
  - Menampilkan skor rating keseluruhan, jumlah ulasan dinamis, dan keterangan waktu sinkronisasi terakhir (`lastUpdated`).
- **Animasi Scroll Dinamis (`framer-motion`)**:
  - **Fade In & Fade Out:** Komponen muncul dengan animasi saat masuk ke dalam *viewport* dan menghilang halus saat keluar dari *viewport*.
  - **Hero:** Konten kiri masuk/keluar dari arah kiri; kartu ulasan masuk/keluar dari arah atas.
  - **Profil (`AboutSection`):** Paragraf profil bengkel masuk/keluar dari arah bawah.
  - **Highlights (`HighlightCards`):** Ketiga kotak layanan di sisi kanan masuk dari kanan satu per satu dengan jeda (*stagger*) terbalik sesuai arah *scroll* (kotak paling atas muncul dulu saat *scroll* ke bawah, kotak paling bawah muncul dulu saat *scroll* ke atas).
  - **Potret Bengkel (`auto-vertical`):** Menyesuaikan arah animasi secara dinamis (dari bawah saat *scroll* ke bawah, dari atas saat *scroll* ke atas).
  - **Lokasi & Kontak:** Panel kontak kiri masuk/keluar dari arah kiri.
- **Integrasi Peta & Kontak**: Menyertakan *embed* peta lokasi Google Maps serta tombol arah rute dan chat WhatsApp dengan pesan otomatis.
- **Tahun Hak Cipta Dinamis**: Komponen `CurrentYear` menampilkan tahun terbaru secara otomatis di bagian *footer*.

## Teknologi yang Digunakan

- **Next.js (App Router)** & **React**
- **TypeScript**
- **Tailwind CSS** (termasuk konfigurasi font `Plus Jakarta Sans` via `next/font/google`)
- **Framer Motion** (animasi *scroll reveal/exit* dan deteksi arah *scroll*)
- **Lucide React** (ikon antarmuka)
- **JSON** (`src/data/reviews.json` sebagai sumber data ulasan lokal tanpa biaya API)
- **Google Maps Embed** (tanpa memerlukan API Key / *billing*)
- **Vercel** (Deployment Next.js otomatis dengan *custom domain*)

## Struktur Proyek

```text
poglar-jaya-motor/
├── public/
│   └── images/
│       ├── hero-bengkel.jpeg
│       └── tentang-bengkel.jpeg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── CurrentYear.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── HighlightCards.tsx
│   │   ├── LocationSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── ReviewSlider.tsx
│   │   └── ScrollReveal.tsx
│   ├── data/
│   │   ├── reviews.json
│   │   └── site.ts
│   └── types/
│       └── review.ts
├── .gitignore
├── package.json
└── README.md
```

## Cara Menjalankan Secara Lokal

1. Pasang dependensi proyek:
   ```bash
   npm install
   ```
2. Jalankan *development server*:
   ```bash
   npm run dev
   ```
3. Buka [http://localhost:3000](http://localhost:3000) di *browser*.

Untuk menguji *build* produksi sebelum *push* / *deploy*:
```bash
npm run build
npm run start
```

## Cara Memperbarui Data Ulasan

Untuk menambah atau memperbarui ulasan, cukup edit file `src/data/reviews.json` tanpa perlu mengubah kode komponen:

```json
{
  "rating": 5.0,
  "lastUpdated": "26 Des 2026",
  "reviews": [
    {
      "author": "Budi Santoso",
      "rating": 5,
      "text": "Servis CVT dan ganti oli cepat, mekaniknya jujur jelasin bagian yang perlu diganti saja."
    },
    {
      "author": "Rizky Pratama",
      "rating": 5
    }
  ]
}
```

- `rating`: Skor rata-rata keseluruhan bengkel di Google Maps.
- `lastUpdated`: Tanggal terakhir data ulasan diperbarui.
- `reviews`: Array daftar ulasan; total ulasan pada *badge* dihitung otomatis dari jumlah item di dalam array ini.
- `reviews[].text`: Bersifat opsional; boleh dihilangkan atau dikosongkan (`""`).

## Deployment

Proyek ini di-*deploy* sebagai aplikasi **Next.js** di **Vercel** dan terhubung ke domain kustom:

- **URL Publik:** [https://www.poglarjayamotor.my.id/](https://www.poglarjayamotor.my.id/)

Pastikan pada pengaturan proyek Vercel (*Settings → Build & Deployment*), **Framework Preset** terdeteksi sebagai `Next.js`. Setiap perubahan yang di-*push* ke repositori Git (termasuk pembaruan `src/data/reviews.json`) akan otomatis memicu *build* dan *deployment* ulang di Vercel.

## Lisensi

© 2026 Poglar Jaya Motor. Semua hak dilindungi.