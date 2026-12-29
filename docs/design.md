# Design System — Editorial & Interactive Bento Portfolio (Edwin Kurniawan)

> Baca file ini sebelum membuat atau mengubah UI apa pun. Semua warna, font, radius, spacing, dan motion WAJIB lewat token/pola di bawah. Jangan menulis hex atau ukuran acak di komponen.

## 1. Arah Visual: Editorial Minimalism (Anti AI-slop)

Karakter: tenang, tipografis, presisi editorial, interaktif secukupnya. Bukan landing startup generik.

- Mode tema: **Dark + Light** (toggle manual, default mengikuti preferensi sistem; pilihan user disimpan lokal).
- Tone: monokrom hangat, kontras tinggi, aksen warna sangat terbatas (hanya untuk status/fokus bila perlu).
- Layout: bento grid, garis tipis, whitespace disiplin, tekstur halus (ASCII matrix) bukan dekorasi ramai.
- Hindari: gradient ungu-biru, glassmorphism berat, blob 3D, shadow berlapis, ikon dekoratif generik.

## 2. Token Warna

Gunakan CSS custom properties sebagai source of truth. Nilai hex hanya boleh muncul di definisi token.

| Token | Dark | Light | Pakai untuk |
|---|---|---:|---|
| `--bg` | `#0A0A0A` | `#F5F5F4` | Latar halaman utama |
| `--bg-elevated` | `#141414` | `#FFFFFF` | Card, modal, pill navbar |
| `--bg-muted` | `#1A1A1A` | `#ECEAE7` | Hover halus, chip, surface sekunder |
| `--fg` | `#F5F5F4` | `#0A0A0A` | Teks utama |
| `--fg-muted` | `#A3A3A3` | `#525252` | Teks sekunder, metadata |
| `--fg-subtle` | `#737373` | `#6B6B6B` | Label kecil, placeholder |
| `--border` | `#262626` | `#D6D3D1` | Garis/border default |
| `--border-strong` | `#404040` | `#A8A29E` | Border hover/focus |
| `--accent` | `#F5F5F4` | `#0A0A0A` | CTA utama, indikator aktif (kontras terhadap bg) |
| `--accent-fg` | `#0A0A0A` | `#F5F5F4` | Teks di atas accent |
| `--focus` | `#D4D4D4` | `#171717` | Focus ring |
| `--danger` | `#DC2626` | `#B91C1C` | Error (jarang, hanya bila perlu) |
| `--accent-blue` | `#38BDF8` | `#38BDF8` | Garis aksen biru halus (hover/fokus/active expertise) |

### Kontras (WCAG)
- Teks utama (`--fg`) terhadap `--bg` wajib >= 4.5:1 (kedua mode memenuhi).
- Teks muted hanya untuk metadata/secondary; jangan untuk body panjang kecil.
- Fokus ring harus selalu terlihat di dark dan light mode.

## 3. Tipografi

Font dimuat via `next/font` (Google Fonts) dan diekspos sebagai CSS variable.

| Peran | Font | Weight/Style | Penggunaan |
|---|---|---|---|
| Display / Heading | `Instrument Serif` | 400 normal, 400 italic | Nama hero, judul section, judul expertise (italic) |
| Body / UI | `Inter` | 400, 500, 600 | Paragraf, tombol, nav, deskripsi |
| Meta / Label | `JetBrains Mono` | 400, 500 | Nomor section, label kecil, tech tag, keyboard hint, caption |

### Skala ukuran (desktop / mobile)

| Token | Desktop | Mobile | Line-height | Catatan |
|---|---:|---:|---:|---|
| `display` | 72px | 42px | 0.95 | Hero name, Instrument Serif |
| `h1` | 48px | 34px | 1.05 | Section hero/title |
| `h2` | 32px | 26px | 1.15 | Judul card/proyek |
| `h3` | 22px | 20px | 1.2 | Subheading |
| `body` | 16px | 16px | 1.7 | Deskripsi |
| `small` | 14px | 14px | 1.6 | UI sekunder |
| `meta` | 12px | 12px | 1.5 | JetBrains Mono, uppercase/tracking wide bila perlu |

Aturan: heading utama boleh italic serif untuk aksen editorial; body tetap Inter agar terbaca.

## 4. Spacing, Radius, Border, Motion

- Spacing basis 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Container max width: 1200px; padding horizontal 24px (mobile 16px).
- Radius:
  - `--radius-pill`: 9999px (navbar pill, chip/filter).
  - `--radius-card`: 16px (bento card, modal).
  - `--radius-sm`: 8px (button/input kecil).
- Border: 1px solid `--border` default; hindari shadow kecuali modal (`0 8px 32px rgba(0,0,0,0.25)` max).
- Motion: 180–280ms, `ease-out`; hover warna/opacity/transform kecil (`translateY(-2px)` max). Koreografi khusus: ticker linear tanpa jeda + garis aksen biru dengan kurva `[0.22, 1, 0.36, 1]`. Hormati `prefers-reduced-motion`.

## 5. Komponen Kunci

### Floating Pill Navbar (tengah atas)
- Posisi fixed/sticky top center, bg `--bg-elevated`, border `--border`, radius pill, blur sangat ringan opsional.
- Isi: Home, Work, Tech Stack, Expertise, Credentials, Milestones, toggle DARK/LIGHT, CTA `Say hi ↗`.
- Item aktif: teks `--fg` + underline/indikator tipis; item lain `--fg-muted`.
- Toggle tema: button pill dengan label `DARK`/`LIGHT` (JetBrains Mono), mengubah tema root.
- Keyboard: semua item focus-visible dengan ring `--focus`.

### Keyboard Nav Widget (pojok kiri bawah)
- Kecil, fixed bottom-left pada `left-16` agar tidak tertutup badge dev Next.js, teks meta: `Keyboard Nav: Tab / ?`.
- `?` membuka ringkas shortcut (modal kecil) atau tooltip; `Tab` navigasi normal browser.
- Jangan mengganggu konten; opacity muted, kontras tetap terbaca.

### Hero Section
- Background: pola karakter ASCII matriks samar (CSS/SVG/canvas ringan), opacity rendah, tidak mengurangi keterbacaan.
- Kiri: identitas
  - Nama: `Edwin Kurniawan Eka Julianda` (Instrument Serif, display)
  - Handle/meta: `@edwinkurniawan-ewq` (JetBrains Mono)
  - Afiliasi: `Informatika ITK Angkatan 2025, Balikpapan` (Inter/Meta)
- Kanan: **Graphite Portrait Card** menampilkan `/profile.jpg`.
  - Render langsung tag `<img src="/profile.jpg" alt="Edwin Kurniawan Eka Julianda" className="w-full h-full object-cover" />` di dalam container `aspect-[6/7] min-h-[360px]`; **jangan** menggantinya dengan placeholder/fallback inisial "EK".
  - Default grayscale, border tipis, radius card.
  - Hover/klik: transisi ke berwarna; state klik bisa toggle (aksesibel via button/wrapper).
  - Ada caption/meta kecil (opsional) dengan JetBrains Mono.

### 01 · Work (Bento Grid 2x2)
- Header section: label `01 · Work` (JetBrains Mono), heading serif, dan subjudul `Kumpulan studi kasus dan eksplorasi teknis dari sistem operasi, struktur data, hingga aplikasi mobile.`
- Setiap `<section>` memakai `scroll-mt-28` agar tidak tertutup navbar saat diklik.
- Filter kategori (chip/pill): `All`, `Systems & OS`, `AI & Game Dev`, `Mobile & Web`.
- Grid 2x2 desktop (2 kolom), 1 kolom mobile dengan `items-stretch` dan `h-full` pada kartu agar 4 kartu tersusun rapi 2 baris penuh (desktop) dengan tinggi seragam per baris.
- Frame thumbnail di bagian atas kartu: `aspect-[16/9] w-full overflow-hidden border-b border-border bg-bg-muted flex items-center justify-center relative`.
  - Desktop/landscape (`!isMobileScreenshot`): `<img>` memenuhi container (`h-full w-full object-cover`) dengan zoom halus `group-hover:scale-[1.03]`.
  - Mobile (`isMobileScreenshot: true`, Kopi Nusantara): bingkai persegi kompak `aspect-square h-44 w-44 sm:h-48 sm:w-48 overflow-hidden rounded-xl border border-border object-cover object-top shadow-xl` di tengah container di atas latar gelap beraksen hangat (`.mobile-preview-backdrop`), berlaku di kartu grid maupun modal Case Study.
- Aksi di bagian bawah setiap kartu (langsung terlihat, tanpa membuka modal dulu):
  - `Lihat di GitHub ↗` — tombol utama, tautan eksternal ke `sourceRepoUrl` (selalu ada).
  - `Studi Kasus` — membuka modal detail proyek.
  - `Buka Situs ↗` — hanya bila `liveUrl` tersedia (proyek web yang benar-benar sudah deploy), tautan eksternal ke situs live.
- Modal case study:
  - Preview gambar yang sama di bagian atas modal.
  - Konten: `Ringkasan Proyek`, `Tech Stack`, `The Challenge`, dan `The Solution` (teks jelas).
  - Tombol aksi: `Lihat Repository di GitHub ↗` (selalu ada) dan `Buka Aplikasi Live ↗` (hanya jika `liveUrl` tersedia).
  - Modal bisa ditutup (Esc, klik backdrop, tombol close), fokus ter-trap.

### 02 · Tech Stack & Expertise
Tata letak 2 layer bertingkat (atas–bawah), bukan 2 kolom:

- **Layer 1 (Atas) — Seamless Infinite Tech Stack Ticker**:
  - Heading `02 — TECH STACK · Alat yang saya pakai.` di atas marquee, dilanjutkan judul serif editorial.
  - Marquee horizontal tanpa putus berisi logo ikon SVG + label untuk seluruh stack: C, C++, Python, Kotlin, Android, JavaScript, TypeScript, Next.js, Tailwind CSS, QEMU, Pygame, Git.
  - Duplikasi array 2x dengan animasi linear tanpa jeda (`translateX(0) -> translateX(-50%)`), fade transparan di sisi kiri/kanan container via `mask-image`.
  - Pause otomatis saat kursor hover / fokus keyboard (`animation-play-state: paused`); hormati `prefers-reduced-motion` (animasi dimatikan, salinan duplikat disembunyikan, item dibungkus rapi).
- **Layer 2 (Bawah) — Expertise Accordion (01–04)**:
  - Daftar keahlian bernomor `01–04` tepat di bawah Layer 1 dalam container lebar penuh yang proporsional; baris horizontal tipis: nomor mono | judul serif italic | deskripsi singkat Inter saat terbuka.
  - Garis aksen biru halus (`--accent-blue` / `#38BDF8`) di bagian bawah setiap baris, meluncur mulus dari kiri ke kanan (`scaleX(0 -> 1)`, easing `[0.22, 1, 0.36, 1]`) saat hover/fokus sebelum diklik, dan tetap menyala penuh saat item aktif.
  - Transisi buka/tutup deskripsi halus (height + opacity, kurva `EASE_EDITORIAL`).

### 03 · Education, Credentials & Milestones
- Education/Role: `S1 Informatika ITK` (Angkatan 2025, NIM 11251082) & `Staf BUMH HMIF ITK Kabinet SOURCE`, lengkap dengan domisili Balikpapan.
- Header section menyediakan tombol `Arsip PDF Drive ↗` ke arsip PDF sertifikat.
- Grid kartu bersih untuk 11 sertifikat Dicoding terverifikasi (`CERTIFICATIONS` berisi `title, issuer, date, url, imageUrl, summary, skills`).
- Setiap kartu menampilkan thumbnail preview sertifikat lokal di bagian atas: frame `aspect-[16/11] w-full overflow-hidden border-b border-border bg-bg-muted relative` dengan `<img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />`.
- Bila gambar gagal dimuat, kartu menampilkan fallback editorial monokrom (gradient + tipografi) agar layout tetap rapi.
- Klik thumbnail atau tombol `Lihat Penuh` membuka **Certificate Viewer** (lightbox modal) yang menampilkan gambar sertifikat besar (`max-h-[75vh] w-auto object-contain rounded-lg shadow-2xl`), judul, penerbit, tanggal terbit, keterangan lengkap + badge `skills` tepat di bawah gambar, tombol `Verifikasi Kredensial Dicoding ↗` (external, `target="_blank"`), dan tombol tutup. Modal bisa ditutup via tombol close, klik backdrop, atau `Esc`; fokus ditangani saat modal aktif dan scroll body dikunci.
- Tombol `Verifikasi ↗` tetap tersedia langsung di kartu; tombol `Arsip PDF Drive ↗` tetap ada di header section.
- Events & Milestones: daftar/timeline penutup dengan efek partikel garis vertikal cahaya (halus, dekoratif, non-blocking, respect reduced motion).

### 04 · About Me & Kontak
- Kartu profil ringkas: nama lengkap, NIM 11251082, Informatika ITK Angkatan 2025, Staf BUMH HMIF ITK Kabinet SOURCE, Balikpapan.
- Kartu kontak interaktif dengan token yang sama: GitHub `@edwinkurniawan-ewq`, Instagram `@fang_sanz`, dan WhatsApp (`https://wa.me/${WHATSAPP_NUMBER}`) + tombol `Salin nomor` dengan umpan balik `Tersalin ✓`.
- Konstanta `WHATSAPP_NUMBER` diletakkan di bagian atas `src/components/PortfolioPage.tsx` agar mudah diisi.

## 6. Aksesibilitas & Interaksi
- Semua kontrol bisa keyboard (Tab/Shift+Tab/Enter/Space/Esc).
- Focus-visible wajib; jangan hilangkan outline tanpa pengganti.
- Target sentuh minimal 44px di mobile.
- Gambar punya alt bermakna; dekorasi murni `aria-hidden`.
- Toggle tema dan filter memiliki state `aria-pressed`/`aria-selected` yang sesuai.

## 7. Token siap pakai (Tailwind CSS v4 @theme)

```css
@theme {
  --font-heading: "Instrument Serif", serif;
  --font-sans: "Inter", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  --color-bg: #0A0A0A;
  --color-bg-elevated: #141414;
  --color-bg-muted: #1A1A1A;
  --color-fg: #F5F5F4;
  --color-fg-muted: #A3A3A3;
  --color-fg-subtle: #737373;
  --color-border: #262626;
  --color-border-strong: #404040;
  --color-accent: #F5F5F4;
  --color-accent-fg: #0A0A0A;
  --color-focus: #D4D4D4;
  --color-danger: #DC2626;
  --color-accent-blue: #38BDF8;

  --radius-pill: 9999px;
  --radius-card: 16px;
  --radius-sm: 8px;
}

/* Light mode override (aktif saat html[data-theme="light"]) */
:root[data-theme="light"] {
  --color-bg: #F5F5F4;
  --color-bg-elevated: #FFFFFF;
  --color-bg-muted: #ECEAE7;
  --color-fg: #0A0A0A;
  --color-fg-muted: #525252;
  --color-fg-subtle: #6B6B6B;
  --color-border: #D6D3D1;
  --color-border-strong: #A8A29E;
  --color-accent: #0A0A0A;
  --color-accent-fg: #F5F5F4;
  --color-focus: #171717;
  --color-danger: #B91C1C;
}
```

Catatan implementasi: komponen memakai token semantik (`bg-bg`, `text-fg`, `border-border`, dll). Jangan pakai hex langsung di class/component.
