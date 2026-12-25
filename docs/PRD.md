# PRD — Editorial & Interactive Bento Portfolio (Edwin Kurniawan)

> Product Requirements Document (MVP refresh / redesign)

## 1. Tujuan & Ringkasan Masalah
Developer butuh cara cepat membuktikan kemampuan nyata tanpa memaksa pengunjung menyiapkan environment lokal. Website ini adalah portofolio pribadi Edwin Kurniawan yang menampilkan identitas, studi kasus proyek, dan demo interaktif langsung di browser. Nilai utama: akses demo instan, narasi proyek yang jelas, dan presentasi visual editorial yang bersih (bukan AI-slop).

## 2. Target Pengguna
- **Rekan developer / kolaborator:** ingin melihat cara berpikir, implementasi, dan mencoba demo dengan cepat.
- **Recruiter / dosen / reviewer teknis:** ingin validasi bukti kerja dan konteks proyek dalam waktu singkat.

## 3. Identitas & Konten Wajib
- Nama: **Edwin Kurniawan Eka Julianda**
- Handle: **@edwinkurniawan-ewq**
- Afiliasi: **Mahasiswa Informatika Institut Teknologi Kalimantan Angkatan 2025, NIM 11251082**
- Organisasi: **Staf BUMH HMIF ITK Kabinet SOURCE**
- Domisili: **Balikpapan**
- Foto profil: `/profile.jpg` (dirender langsung via tag `<img>` di Graphite Portrait Card, tanpa fallback "EK")
- Sumber proyek: `src/data/projects.ts` (**6 proyek asli**) dengan demo lokal `/demos/*.html` bila tersedia; `demoUrl: null` untuk proyek repo-only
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

### F2. Hero Section (Editorial + ASCII)
Pengguna langsung memahami identitas pemilik portofolio.
Selesai jika:
- Hero menampilkan teks identitas lengkap Edwin Kurniawan Eka Julianda, `@edwinkurniawan-ewq`, `NIM 11251082`, `Informatika ITK Angkatan 2025`, `Staf BUMH HMIF ITK Kabinet SOURCE`, dan `Balikpapan`.
- Latar hero memakai pola karakter ASCII matriks samar (dekoratif, tidak mengganggu keterbacaan).
- Graphite Portrait Card langsung merender `<img src="/profile.jpg" alt="Edwin Kurniawan Eka Julianda" className="w-full h-full object-cover" />` di dalam container `aspect-[6/7] min-h-[360px]` tanpa fallback "EK"; filter grayscale default dengan toggle warna saat hover/klik.
- Layout desktop dua kolom (teks kiri, portrait kanan), mobile stack rapi.

### F3. 01 · Featured Studies (Bento Grid + Case Study Modal)
Pengguna dapat memfilter proyek, membaca studi kasus, dan mencoba demo langsung.
Selesai jika:
- Section berlabel `01 · Featured Studies` dengan bento grid 2 kolom (desktop) / 1 kolom (mobile).
- Filter kategori tersedia: `All`, `Systems & OS`, `AI & Game Dev`, `Web & Full-Stack`.
- 6 proyek asli dari `src/data/projects.ts` tampil sesuai kategori: Wowit OS, Tsaritsa: Searching for Gnosis, The Programmer's Nightmare, Sistem Karyawan PT AIYAIYA, MABG (My Asisten Belajar Gwej), dan Kopi Nusantara. Grid 2 kolom desktop / 1 kolom mobile dengan tinggi kartu seragam per baris (6 kartu = 3 baris penuh di desktop).
- Bagian bawah setiap kartu langsung menampilkan tombol/tautan `Lihat di GitHub ↗` (ke `sourceRepoUrl`), berdampingan dengan `Coba Demo` (bila `demoUrl` tersedia) dan `Studi Kasus` (membuka modal detail).
- Badge status ditampilkan di kartu untuk proyek repo-only / status khusus (`Desktop App / Java`, `In Development / v2 Planned`).
- Klik `Coba Demo` membuka modal pada tab `Interactive Demo`; klik `Studi Kasus` membuka modal pada tab `The Challenge & Solution`.
- Modal memuat tab `Interactive Demo` yang merender demo HTML lokal via iframe (`/demos/*.html`) dengan judul iframe dan sandbox aman; bila `demoUrl: null`, tab demo disembunyikan dan ditampilkan notice repo-only.
- Modal memuat penjelasan `The Challenge` dan `The Solution` serta tombol `View Source`.
- Modal dapat ditutup via tombol close, backdrop, dan tombol `Esc`; fokus tidak bocor.

### F4. 02 · Tech Stack & Expertise
Pengguna dapat melihat teknologi dan area keahlian secara ringkas.
Selesai jika:
- Menampilkan deretan ikon teknologi + filter/tab teknologi (interaktif, state aktif jelas).
- Menampilkan daftar keahlian bernomor `01–04` bergaya baris horizontal tipis dengan judul italic serif dan deskripsi singkat.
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
- Data proyek/konten utama hardcoded di file TS lokal.
- Demo memakai file HTML lokal di `public/demos/` yang sudah ada.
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
- `Project`: id, title, description, techStack[], demoUrl (`string | null`), sourceRepoUrl, thumbnailPath|null, statusBadge?, technicalHighlight, challenge, solution, category (mapping ke filter studi kasus).
- `Credential`: title, issuer, date, url (tautan verifikasi).
- `Milestone`: id, title, description?, date/label.
- `ExpertiseItem`: number (`01`-`04`), title, description.

## 8. Kriteria Kualitas
- `npx tsc --noEmit` dan `npm run build` lulus.
- Tidak ada secret hardcoded.
- UI mengikuti `docs/design.md` (token-only).
- Navigasi keyboard dan focus-visible berfungsi untuk navbar, filter, card, modal, toggle.
