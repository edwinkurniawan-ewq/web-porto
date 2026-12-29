# Edwin Kurniawan Eka Julianda — Personal Portfolio

Portofolio web interaktif bergaya *editorial minimalism* yang dibangun dengan **Next.js**, **TypeScript**, dan **Tailwind CSS** untuk menampilkan studi kasus proyek rekayasa perangkat lunak, kredensial sertifikasi, serta perjalanan akademik di **Institut Teknologi Kalimantan (ITK)**.

🌐 **Live Demo:** [web-porto-alpha-five.vercel.app](https://web-porto-alpha-five.vercel.app)

---

## ✨ Fitur Utama

- **Interactive Hero & Spotlight Portrait:** Efek *cursor-following color spotlight* pada foto profil dengan opsi *click-to-lock* untuk menampilkan warna penuh.
- **Circular Radial Theme Transition:** Perpindahan tema **Dark ↔ Light** dengan animasi gelombang lingkaran yang menyebar langsung dari tombol toggle menggunakan **View Transitions API**.
- **Featured Case Studies (Bento Grid):** Menampilkan 4 proyek utama lengkap dengan preview visual (*landscape* & *mobile frame*), ringkasan arsitektur, modal studi kasus, serta tautan langsung ke repositori GitHub:
  1. **Wowit OS** — Mini operating system berbasis C di QEMU dengan *Round Robin scheduling* dan *mutex synchronization*.
  2. **Tsaritsa: Searching for Gnosis** — Game visual novel berbasis Python & Pygame untuk visualisasi algoritma *local search* (Hill Climbing, Min-Conflicts, DFS) pada masalah N-Queens.
  3. **The Programmer's Nightmare** — Aplikasi kamus berbasis struktur data HashMap di C++.
  4. **Kopi Nusantara** — Aplikasi katalog dan informasi kopi nusantara berbasis Android Native (Kotlin).
- **Tiered Tech Stack & Expertise:** *Infinite horizontal marquee* untuk daftar teknologi serta daftar keahlian interaktif dengan indikator aksen dinamis.
- **Verified Credentials & Lightbox Viewer:** Menampilkan 11 sertifikat kompetensi **Dicoding Indonesia** dengan pratinjau gambar, deskripsi kompetensi, *fullscreen lightbox modal*, dan tautan verifikasi resmi.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, View Transitions API
- **Deployment:** Vercel

---

## 🚀 Menjalankan Secara Lokal

1. **Clone repositori ini:**
   ```bash
   git clone [https://github.com/edwinkurniawan-ewq/web-porto.git](https://github.com/edwinkurniawan-ewq/web-porto.git)
   cd web-porto

2. **Install dependensi:**
   ```basH
   npm install

3. **Jalankan development server:**
    ```bash
    npm run dev

atau juga bisa diakses menggunakan tautan "https://edwin-porto.vercel.app/"

## 📁 Struktur Proyek

```text
├── docs/                  # Spesifikasi desain, PRD, dan catatan arsitektur
├── public/
│   ├── certificates/      # Aset gambar 11 sertifikat Dicoding (.png)
│   ├── thumbnails/        # Screenshot preview 4 proyek utama
│   └── profile.jpg        # Foto profil utama
└── src/
    ├── app/               # Konfigurasi halaman utama & styling global
    ├── components/        # Komponen UI portofolio (Hero, Bento Grid, Lightbox, Marquee)
    ├── data/              # Data studi kasus proyek & kredensial
    └── types/             # Definisi tipe TypeScript
```

## 📬 Kontak & Tautan
GitHub: @edwinkurniawan-ewq

Instagram: @fang_sanz

Afiliasi: Mahasiswa Informatika Angkatan 2025 — Institut Teknologi Kalimantan (ITK)