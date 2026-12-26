# PRD — Editorial & Interactive Bento Portfolio (Edwin Kurniawan)

> Product Requirements Document (MVP refresh / redesign)

## 1. Tujuan & Ringkasan Masalah
Developer butuh cara cepat membuktikan kemampuan nyata tanpa simulasi buatan. Website ini adalah portofolio pribadi Edwin Kurniawan yang menampilkan identitas, studi kasus proyek, dan tautan langsung ke repositori GitHub (serta situs live untuk proyek web yang benar-benar sudah deploy). Nilai utama: narasi proyek yang jujur dan jelas, akses kode sumber instan, dan presentasi visual editorial yang bersih (bukan AI-slop).

## 2. Target Pengguna
- **Rekan developer / kolaborator:** ingin melihat cara berpikir, implementasi, dan membuka repositori dengan cepat.
- **Recruiter / dosen / reviewer teknis:** ingin validasi bukti kerja dan konteks proyek dalam waktu singkat.

## 3. Identitas & Konten Wajib
- Nama: **Edwin Kurniawan Eka Julianda**
- Handle: **@edwinkurniawan-ewq**
- Afiliasi: **Mahasiswa Informatika Institut Teknologi Kalimantan Angkatan 2025, NIM 11251082**
- Organisasi: **Staf BUMH HMIF ITK Kabinet SOURCE**
- Domisili: **Balikpapan**
- Foto profil: `/profile.jpg` (dirender langsung via tag `<img>` di Graphite Portrait Card, tanpa fallback "EK")
- Sumber proyek: `src/data/projects.ts` (**4 proyek utama**) dengan `sourceRepoUrl` wajib, `thumbnailUrl` wajib, `isMobileScreenshot?: boolean` opsional, dan `liveUrl?: string` opsional (khusus proyek web yang benar-benar bisa diakses online)
- Kredensial: **11 sertifikat Dicoding terverifikasi** dengan tanggal terbit, tautan verifikasi, dan tombol `Arsip PDF Drive ↗`
- Kontak: GitHub `@edwinkurniawan-ewq`, Instagram `@fang_sanz`, WhatsApp `https://wa.me/${WHATSAPP_NUMBER}` (konstanta `WHATSAPP_NUMBER` di `src/components/PortfolioPage.tsx` + tombol salin nomor), serta CTA `Say hi ↗`

## 4. Fitur Utama

### F1. Navigasi Global & Theme
Pengguna dapat bernavigasi antar section dan mengganti mode tampilan.
Selesai jika:
- Floating pill navbar tampil di tengah atas berisi: `Home`, `Work`, `Tech Stack`, `Expertise`, `Credentials`, `Milestones`, toggle `DARK/LIGHT`, dan `Say hi ↗`.
- Toggle tema mengubah Dark Mode (`#0a0a0a`) / Light Mode (`#f5f5f4`) dan tersimpan (localStorage) dengan default mengikuti preferensi sistem.
- Navbar responsif (mobile: menu ringkas/tetap usable) dan semua item keyboard-accessible.
- Widget pojok kiri bawah menampilkan `Keyboard Nav: Tab / ?` pada posisi `left-16` agar tidak tertutup badge dev Next.js; `?` membuka bantuan shortcut ringkas.
- Setiap `<section>` memakai `scroll-mt-28` agar target navigasi tidak tertutup navbar saat diklik.

### F2. Hero Section (Editorial + ASCII)
Pengguna langsung memahami identitas pemilik portofolio.
Selesai jika:
- Hero menampilkan teks identitas lengkap Edwin Kurniawan Eka Julianda, `@edwinkurniawan-ewq`, `NIM 11251082`, `Informatika ITK Angkatan 2025`, `Staf BUMH HMIF ITK Kabinet SOURCE`, dan `Balikpapan`.
- Latar hero memakai pola karakter ASCII matriks samar (dekoratif, tidak mengganggu keterbacaan).
- Graphite Portrait Card langsung merender `<img src="/profile.jpg" alt="Edwin Kurniawan Eka Julianda" className="w-full h-full object-cover" />` di dalam container `aspect-[6/7] min-h-[360px]` tanpa fallback "EK"; filter grayscale default dengan toggle warna saat hover/klik.
- Layout desktop dua kolom (teks kiri, portrait kanan), mobile stack rapi.

### F3. 01 · Work (Bento Grid + Case Study Modal)
Pengguna dapat memfilter proyek, melihat pratinjau visual, membaca studi kasus, dan membuka repositori GitHub (atau situs live bila tersedia).
Selesai jika:
- Section berlabel `01 · Work` dengan subjudul `Kumpulan studi kasus dan eksplorasi teknis dari sistem operasi, struktur data, hingga aplikasi mobile.`
- Filter kategori tersedia: `All`, `Systems & OS`, `AI & Game Dev`, `Mobile & Web`.
- **4 proyek utama** dari `src/data/projects.ts` tampil sesuai kategori: Wowit OS, Tsaritsa: Searching for Gnosis, The Programmer's Nightmare, dan Kopi Nusantara. Grid 2x2 (2 kolom desktop / 1 kolom mobile) dengan tinggi kartu seragam per baris.
- Frame thumbnail di bagian atas tiap kartu: `aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg-muted flex items-center justify-center relative`.
  - Desktop/landscape (`!isMobileScreenshot`): `<img>` memenuhi container (`h-full w-full object-cover`, zoom halus saat hover).
  - Mobile (`isMobileScreenshot: true`, Kopi Nusantara): `<img>` tegak `aspect-[9/16] h-[88%] w-auto rounded-md border object-cover` di tengah container di atas latar grid/gradient halus agar screenshot HP tampil utuh tanpa terpotong.
- Bagian bawah setiap kartu selalu menampilkan tombol utama `Lihat di GitHub ↗` (ke `sourceRepoUrl`) dan tombol `Studi Kasus` (membuka modal detail).
- Tombol `Buka Situs ↗` hanya muncul secara kondisional bila proyek memiliki `liveUrl` (proyek web yang benar-benar sudah deploy).
- Modal case study menampilkan preview gambar yang sama di bagian atas, dilanjutkan `Ringkasan Proyek`, `Tech Stack`, `The Challenge`, dan `The Solution`.
- Modal menampilkan tombol aksi `Lihat Repository di GitHub ↗` (selalu ada) dan `Buka Aplikasi Live ↗` (hanya jika `liveUrl` tersedia).
- Modal dapat ditutup via tombol close, backdrop, dan tombol `Esc`; fokus tidak bocor.

### F4. 02 · Tech Stack & Expertise
Pengguna dapat melihat teknologi dan area keahlian secara ringkas dalam 2 layer bertingkat (atas–bawah).
Selesai jika:
- **Layer Atas — Seamless Infinite Tech Stack Ticker**: heading `02 — TECH STACK · Alat yang saya pakai.`, diikuti marquee horizontal tanpa putus berisi ikon SVG + label untuk C, C++, Python, Kotlin, Android, JavaScript, TypeScript, Next.js, Tailwind CSS, QEMU, Pygame, Git; duplikasi array 2x dengan animasi linear `translateX(0) -> translateX(-50%)`, fade di sisi kiri/kanan via `mask-image`, pause-on-hover, dan hormati `prefers-reduced-motion`.
- **Layer Bawah — Expertise Accordion (01–04)**: daftar keahlian bernomor `01–04` lebar penuh dengan judul italic serif dan deskripsi Inter yang terbuka/tutup halus; garis aksen biru halus (`#38BDF8`) di bawah tiap baris meluncur kiri→kanan (`scaleX(0 -> 1)`) saat hover/fokus sebelum diklik dan tetap menyala penuh saat aktif.
- Konten mudah dipindai dan konsisten dengan design token.

### F5. 03 · Education, Credentials & Milestones
Pengguna dapat memverifikasi latar pendidikan, peran, sertifikasi, dan aktivitas.
Selesai jika:
- Menampilkan riwayat: `S1 Informatika ITK` (NIM 11251082, Angkatan 2025) dan `Staf BUMH HMIF ITK Kabinet SOURCE`.
- Header section menyediakan tombol `Arsip PDF Drive ↗` ke folder Google Drive arsip PDF sertifikat.
- Menampilkan seluruh **11 sertifikat Dicoding terverifikasi** dalam grid kartu bersih dengan tanggal terbit dan tautan `Verifikasi ↗` ke URL kredensial masing-masing.
- Menampilkan bagian `About Me & Kontak` dengan profil lengkap dan kartu kontak interaktif: GitHub, Instagram, WhatsApp (tautan `wa.me` + tombol salin nomor; nomor diisi lewat konstanta `WHATSAPP_NUMBER`).
- Menampilkan bagian penutup `Events & Milestones` dengan efek partikel garis vertikal cahaya yang halus (dekoratif, respect `prefers-reduced-motion`).
- Semua data kredensial/milestone hardcoded lokal (mudah diperbarui).

## 5. Batasan Scope (In-Scope)
- Next.js App Router fullstack (API di Next.js hanya bila dibutuhkan; default konten statis/hardcoded).
- Data proyek/konten utama hardcoded di file TS lokal; aset thumbnail lokal di `public/thumbnails/`.
- Tidak ada simulasi demo HTML lokal; proyek non-web (C/QEMU, Python/Pygame, C++, Kotlin/Android Native) cukup diwakili thumbnail, studi kasus, dan repositori GitHub.
- Responsif mobile + desktop.
- Deploy target Vercel.
- Akses publik tanpa autentikasi.

## 6. Non-Goals
- CMS/database dinamis, login/admin dashboard.
- Komentar pengunjung, analytics berat, tracking perilaku detail.
- Multi-bahasa.
- Upload media dinamis.
- Fitur dekoratif berat yang mengganggu performa/keterbacaan.

## 7. Model Data Konsep
- `Project`: id, title, description, techStack[], `liveUrl?: string` (opsional, URL HTTP/HTTPS situs live untuk proyek web yang benar-benar bisa diakses online), sourceRepoUrl, `thumbnailUrl: string` (path lokal ke gambar di `/public`), `isMobileScreenshot?: boolean` (penanda screenshot HP 9:16), statusBadge?, technicalHighlight, challenge, solution, category (mapping ke filter studi kasus).
- `Credential`: title, issuer, date, url (tautan verifikasi).
- `Milestone`: id, title, description?, date/label.
- `ExpertiseItem`: number (`01`-`04`), title, description.

## 8. Kriteria Kualitas
- `npx tsc --noEmit` dan `npm run build` lulus.
- Tidak ada secret hardcoded.
- UI mengikuti `docs/design.md` (token-only).
- Navigasi keyboard dan focus-visible berfungsi untuk navbar, filter, card, modal, toggle.
