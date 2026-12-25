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
- Motion: 180–280ms, `ease-out`; hover warna/opacity/transform kecil (`translateY(-2px)` max). Hormati `prefers-reduced-motion`.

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

### 01 · Featured Studies (Bento Grid 2 Kolom)
- Header section: label `01 · Featured Studies` (JetBrains Mono) + heading serif.
- Filter kategori (chip/pill): `All`, `Systems & OS`, `AI & Game Dev`, `Web & Full-Stack`.
- Grid 2 kolom desktop, 1 kolom mobile dengan `items-stretch` dan `h-full` pada kartu agar 6 kartu tersusun rapi 3 baris penuh (desktop) dengan tinggi seragam per baris. Card menampilkan judul, deskripsi singkat, tech stack, badge status bila ada, dan aksi.
- Aksi di bagian bawah setiap kartu (langsung terlihat, tanpa membuka modal dulu):
  - `Lihat di GitHub ↗` — tautan eksternal ke `sourceRepoUrl` (selalu ada).
  - `Coba Demo` — hanya bila `demoUrl` tersedia; membuka modal pada tab `Interactive Demo`.
  - `Studi Kasus` — membuka modal pada tab `The Challenge & Solution`.
- Modal case study:
  - Tab: `Interactive Demo` (default bila ada demo) dan `The Challenge & Solution`. Untuk `demoUrl: null`, tab demo disembunyikan dan ditampilkan notice repo-only dengan tautan GitHub.
  - Tab Interactive Demo: iframe merender file HTML lokal dari `/demos/*.html` (sesuai `demoUrl` proyek). Ada judul iframe, tombol buka tab baru, dan sandbox aman.
  - Konten case study: `The Challenge` dan `The Solution` (teks jelas), plus metadata stack/sumber.
  - Tombol `View Source` membuka repo di tab baru.
  - Modal bisa ditutup (Esc, klik backdrop, tombol close), fokus ter-trap.

### 02 · Tech Stack & Expertise
- Deretan ikon teknologi + filter/tab teknologi (filter menyorot item relevan; tidak memfilter proyek kecuali dinyatakan jelas di UI).
- Daftar keahlian bernomor `01–04` bergaya baris horizontal tipis:
  - layout: nomor mono | judul serif italic | deskripsi singkat Inter.
  - pemisah border tipis, hover subtle.

### 03 · Education, Credentials & Milestones
- Education/Role: `S1 Informatika ITK` (Angkatan 2025, NIM 11251082) & `Staf BUMH HMIF ITK Kabinet SOURCE`, lengkap dengan domisili Balikpapan.
- Header section menyediakan tombol `Arsip PDF Drive ↗` ke arsip PDF sertifikat.
- Grid kartu bersih untuk 11 sertifikat Dicoding terverifikasi: nomor kredensial, judul, penerbit, tanggal terbit, dan tautan `Verifikasi ↗` ke URL kredensial.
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
- Iframe demo punya `title`, `loading="lazy"`, dan `sandbox` yang aman.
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
