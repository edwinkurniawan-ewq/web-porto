# Flow Aplikasi: Editorial & Interactive Bento Portfolio

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  %% Nodes
  s(["Buka portofolio"]):::terminal
  h["Lihat hero + identitas"]
  n{"Navigasi?"}:::decision
  w["Buka 01 · Featured Studies"]
  f["Filter kategori proyek"]
  c["Pilih kartu proyek"]
  m["Buka modal case study"]
  t{"Tab dipilih?"}:::decision
  d["Coba Interactive Demo (iframe /demos/*.html)"]
  cs["Baca The Challenge & The Solution"]
  src(["Buka View Source / repo"]):::terminal
  ts["Lihat Tech Stack & Expertise"]
  ec["Lihat Education, Credentials & Milestones"]
  contact(["Klik Say hi ↗"]):::terminal

  %% Edges
  s --> h
  h --> n
  n -->|Navbar/scroll| w
  n -->|Navbar/scroll| ts
  n -->|Navbar/scroll| ec
  n -->|CTA| contact
  w --> f
  f --> c
  c --> m
  m --> t
  t -->|Interactive Demo| d
  t -->|Case Study| cs
  d --> src
  cs --> src

  %% Styling
  classDef terminal fill:#1f1f1f,stroke:#525252,color:#f5f5f4,stroke-width:1.5px;
  classDef decision fill:#eceae7,stroke:#a8a29e,color:#0a0a0a,stroke-width:1.5px;
```

## Langkah Alur
1. Pengunjung membuka portofolio (hero tampil dengan identitas Edwin dan ASCII matrix background).
2. Pengunjung memakai floating pill navbar / scroll / keyboard (`Tab`, `?`) untuk berpindah section.
3. Pengunjung mengaktifkan toggle `DARK/LIGHT` bila ingin mengganti tema.
4. Di `01 · Featured Studies`, pengunjung memfilter kategori (`All`, `Systems & OS`, `AI & Game Dev`, `Web & Full-Stack`).
5. Pengunjung memilih proyek lalu klik `Inspect` / `Live Demo`.
6. Modal case study terbuka; pengunjung mencoba demo lokal di tab `Interactive Demo` (iframe `/demos/*.html`) atau membaca `The Challenge` dan `The Solution`.
7. Pengunjung membuka `View Source` untuk melihat repo, atau menutup modal dan lanjut ke section lain.
8. Pengunjung meninjau `Tech Stack & Expertise`, lalu `Education, Credentials & Milestones`.
9. Pengunjung menghubungi lewat `Say hi ↗` (selesai).
