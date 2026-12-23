# Design System — website untuk kumpulan portofolio pribadi: Bisa demo projek

> Baca file ini sebelum membuat atau mengubah UI apa pun. Semua warna, font, radius, dan spacing WAJIB lewat token di bawah. Jangan menulis hex atau ukuran acak di komponen.

## 1. Gaya: Minimal Clean

Bersih, banyak ruang kosong, fokus ke konten.

- Mode tema: **Light**
- Font heading: **Inter**, font body: **Inter** (Google Fonts)
- Radius dasar: **8px**

## 2. Warna

| Token | Hex | Dipakai untuk |
|---|---|---|
| `primary` | `#18181B` | CTA utama, state aktif, fokus, link penting |
| `secondary` | `#2563EB` | Aksen pendukung, badge, highlight sekunder |
| `neutral` | `#71717A` | Teks, border, background permukaan, ikon |
| `background` (light) | `#FFFFFF` | Latar halaman |
| `success` | `#16A34A` | Berhasil, status aktif |
| `warning` | `#D97706` | Peringatan |
| `danger` | `#DC2626` | Error, aksi hapus |

### Skala shade (50 paling terang, 950 paling gelap; 500 = warna dasar)

| Token | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `primary` | `#F2F2F2` | `#E5E5E5` | `#BEBEBF` | `#99999B` | `#545457` | `#18181B` | `#111113` | `#0A0A0C` | `#050506` | `#020202` | `#000001` |
| `secondary` | `#F4F8FF` | `#E8F0FF` | `#C7DAFE` | `#A6C4FC` | `#6696F5` | `#2563EB` | `#1C4EBD` | `#133A91` | `#0A2868` | `#041641` | `#01061E` |
| `neutral` | `#F7F7F8` | `#F0F0F1` | `#DADADC` | `#C4C4C8` | `#9999A0` | `#71717A` | `#5A5A61` | `#434349` | `#2E2E32` | `#1A1A1D` | `#09090A` |

### Kontras (WCAG)

- Teks di atas `primary`: pakai `#FFFFFF` (rasio 17.7:1).
- Teks utama mode light: `neutral-900` `#1A1A1D` di atas `#FFFFFF` (rasio 17.4:1).
- Minimal 4.5:1 untuk teks biasa, 3:1 untuk teks besar dan ikon. Cek ulang kalau mengganti warna.

## 3. Tipografi

| Peran | Font | Ukuran / line-height | Weight |
|---|---|---|---|
| Display | Inter | 48px / 56px | 700 |
| H1 | Inter | 36px / 44px | 700 |
| H2 | Inter | 28px / 36px | 600 |
| H3 | Inter | 22px / 30px | 600 |
| Body | Inter | 16px / 24px | 400 |
| Small | Inter | 14px / 20px | 400 |
| Label | Inter | 14px / 20px | 500 |

Di mobile, turunkan Display ke 36px dan H1 ke 30px.

## 4. Spacing, radius, elevasi

- Spacing kelipatan 4px: 4, 8, 12, 16, 24, 32, 48, 64.
- Radius: `8px` untuk tombol, input, kartu; `9999px` untuk badge/avatar.
- Elevasi: maksimal 2 level shadow (kartu, lalu modal/dropdown). Utamakan border `neutral-200` daripada shadow.
- Lebar konten maksimal 1200px; area baca teks panjang maksimal 70 karakter per baris.

## 5. Komponen

- **Button primary**: bg `primary-500`, teks `#FFFFFF`, hover `primary-600`, tinggi 40px (mobile 44px), padding x 16px.
- **Button secondary**: bg `neutral-100`, teks `neutral-900`, hover `neutral-200`.
- **Button outline**: border 1px `primary-500`, teks `primary-600`, bg transparan.
- **Button destructive**: bg `danger`, teks putih. Wajib ada konfirmasi untuk aksi hapus.
- **Input**: tinggi 40px, border `neutral-300`, fokus ring 2px `primary-500`, label di atas field, pesan error `danger` di bawah field.
- **Card**: bg putih (light) / `neutral-900` (dark), border `neutral-200` / `neutral-800`, padding 16–24px.
- **Navigasi**: item aktif pakai `primary-500` (ikon/teks atau pill bg `primary-50`), item lain `neutral-500`.
- **State wajib**: setiap komponen interaktif punya hover, focus-visible, disabled, dan loading. Setiap list punya empty state.

## 6. Do & Don't

- Pakai warna Secondary hanya untuk link dan aksi penting; sisanya monokrom.
- Pisahkan bagian dengan whitespace dan border tipis neutral-200, bukan dengan background berwarna.
- Pakai satu set ikon saja (mis. Lucide), ukuran 16/20/24px. Jangan pakai emoji sebagai ikon.
- Jangan pakai gradient ungu-biru generik atau glassmorphism kecuali diminta.
- Jangan menambah warna baru di luar token. Butuh variasi? Ambil dari skala shade.
- Semua elemen interaktif bisa diakses keyboard dan punya focus ring yang terlihat.

## 7. Token siap pakai

Tailwind CSS v4: taruh di CSS utama, lalu kelas seperti `bg-primary-500`, `text-neutral-900`, `font-heading`, `rounded-base` langsung tersedia. Tanpa Tailwind: ganti `@theme` menjadi `:root` dan pakai `var(--color-primary-500)`.

```css
@theme {
  --color-primary-50: #F2F2F2;
  --color-primary-100: #E5E5E5;
  --color-primary-200: #BEBEBF;
  --color-primary-300: #99999B;
  --color-primary-400: #545457;
  --color-primary-500: #18181B;
  --color-primary-600: #111113;
  --color-primary-700: #0A0A0C;
  --color-primary-800: #050506;
  --color-primary-900: #020202;
  --color-primary-950: #000001;
  --color-secondary-50: #F4F8FF;
  --color-secondary-100: #E8F0FF;
  --color-secondary-200: #C7DAFE;
  --color-secondary-300: #A6C4FC;
  --color-secondary-400: #6696F5;
  --color-secondary-500: #2563EB;
  --color-secondary-600: #1C4EBD;
  --color-secondary-700: #133A91;
  --color-secondary-800: #0A2868;
  --color-secondary-900: #041641;
  --color-secondary-950: #01061E;
  --color-neutral-50: #F7F7F8;
  --color-neutral-100: #F0F0F1;
  --color-neutral-200: #DADADC;
  --color-neutral-300: #C4C4C8;
  --color-neutral-400: #9999A0;
  --color-neutral-500: #71717A;
  --color-neutral-600: #5A5A61;
  --color-neutral-700: #434349;
  --color-neutral-800: #2E2E32;
  --color-neutral-900: #1A1A1D;
  --color-neutral-950: #09090A;
  --color-background: #FFFFFF;
  --color-on-primary: #FFFFFF;
  --color-success: #16A34A;
  --color-warning: #D97706;
  --color-danger: #DC2626;
  --radius-base: 8px;
  --font-heading: "Inter", sans-serif;
  --font-sans: "Inter", sans-serif;
}
```

Tailwind v3 atau framework lain: petakan nama token yang sama di config tema.
