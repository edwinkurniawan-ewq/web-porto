# Panduan Arsitektur & Aturan Teknis: Editorial & Interactive Bento Portfolio

## Pilihan Teknologi (Tech Stack)
- **Fullstack Framework**: Next.js (App Router)
- **Frontend**: Next.js + React + TypeScript
- **Styling**: Tailwind CSS v4 dengan token di `docs/design.md` (CSS variables / `@theme`)
- **Font**: `next/font` Google Fonts — Instrument Serif, Inter, JetBrains Mono
- **Backend**: Fullstack (API di Next.js) hanya bila diperlukan; konten MVP hardcoded
- **Database**: Tidak ada (konten lokal/hardcoded)
- **Deploy**: Vercel
- **Pola Arsitektur**: fullstack ringan, content-driven

## Keputusan Spesifikasi & Arah Produk
- **Identitas pemilik**: Edwin Kurniawan Eka Julianda (@edwinkurniawan-ewq), Informatika ITK Angkatan 2025, Balikpapan.
- **Target pengunjung**: rekan developer, kolaborator, recruiter/reviewer teknis.
- **Aksi utama pengunjung**: menjelajah section portofolio, memfilter studi kasus, membuka modal case study, membuka repositori GitHub, dan membuka situs live bila tersedia.
- **Tanpa simulasi demo**: proyek non-web (C/QEMU, Python/Pygame, C++, Kotlin/Android Native) diwakili thumbnail lokal di `public/thumbnails/`, studi kasus, dan repositori GitHub. Properti `liveUrl?: string` hanya diisi untuk proyek web yang benar-benar bisa diakses online.
- **Sumber konten proyek**: `src/data/projects.ts` (4 proyek utama).
- **Arah visual**: Editorial Minimalism, anti AI-slop, Dark/Light mode (`#0a0a0a` / `#f5f5f4`), tipografi Instrument Serif + Inter + JetBrains Mono.

## Struktur Halaman (Target)
1. **Floating Pill Navbar** (tengah atas): Home, Work, Tech Stack, Expertise, Credentials, Milestones, toggle DARK/LIGHT, Say hi ↗.
2. **Keyboard Nav widget** (kiri bawah): `Keyboard Nav: Tab / ?`.
3. **Hero**: ASCII matrix background samar, identitas kiri, Graphite Portrait Card (`/profile.jpg`, grayscale -> color on hover/click) kanan.
4. **01 · Work**: bento grid 2x2 dengan frame thumbnail 16:9 (9:16 utuh untuk `isMobileScreenshot`), filter `All / Systems & OS / AI & Game Dev / Mobile & Web`, aksi kartu `Lihat di GitHub ↗` + `Studi Kasus` (+ `Buka Situs ↗` bila `liveUrl`), modal case study dengan preview thumbnail (`Ringkasan Proyek`, `Tech Stack`, `The Challenge`, `The Solution`, tautan repo/live).
5. **02 · Tech Stack & Expertise**: 2 layer bertingkat — marquee tak terbatas ikon + label 12 stack, lalu accordion expertise 01–04 lebar penuh dengan garis aksen biru `#38BDF8`.
6. **03 · Education, Credentials & Milestones**: S1 Informatika ITK, Staf BUMH HMIF ITK Kabinet SOURCE, grid sertifikasi Dicoding, Events & Milestones dengan partikel garis vertikal cahaya halus.

## Konvensi Rekayasa Perangkat Lunak
1. **Keterbacaan**: Utamakan kode yang jelas dan memiliki kepemilikan layer yang tegas.
2. **Keamanan Boundary**: Validasi semua input pengguna di API boundary (server-side), termasuk URL `liveUrl`/`sourceRepoUrl` yang hanya boleh berupa HTTP/HTTPS.
3. **Konsistensi Gaya**: Ikuti pola penamaan file dan struktur folder yang sudah ada di codebase.
4. **Token-only styling**: Jangan hardcode hex/ukuran acak di komponen; gunakan token dari `docs/design.md`.
5. **Aksesibilitas**: keyboard nav, focus-visible, aria state untuk toggle/filter/tab/modal, `prefers-reduced-motion`.
6. **Performa**: animasi halus secukupnya; hindari efek berat yang tidak perlu.
