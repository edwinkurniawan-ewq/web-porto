# Flow Aplikasi: Editorial & Interactive Bento Portfolio

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  %% Nodes
  s(["Buka portofolio"]):::terminal
  h["Lihat hero + identitas"]
  n{"Navigasi?"}:::decision
  w["Buka 01 · Work"]
  f["Filter kategori proyek"]
  c["Pilih kartu proyek"]
  gh(["Lihat di GitHub ↗"]):::terminal
  site(["Buka Situs ↗ bila liveUrl tersedia"]):::terminal
  m["Buka modal case study"]
  cs["Lihat preview thumbnail + baca Ringkasan, Tech Stack, The Challenge & The Solution"]
  repo(["Lihat Repository di GitHub ↗"]):::terminal
  ts["Lihat Tech Stack & Expertise"]
  ec["Lihat Education, Credentials & Milestones"]
  contact(["Hubungi lewat About Me & Kontak / Say hi ↗"]):::terminal

  %% Edges
  s --> h
  h --> n
  n -->|Navbar/scroll| w
  n -->|Navbar/scroll| ts
  n -->|Navbar/scroll| ec
  n -->|CTA| contact
  w --> f
  f --> c
  c --> gh
  c -->|bila liveUrl| site
  c -->|Studi Kasus| m
  m --> cs
  cs --> repo

  %% Styling
  classDef terminal fill:#1f1f1f,stroke:#525252,color:#f5f5f4,stroke-width:1.5px;
  classDef decision fill:#eceae7,stroke:#a8a29e,color:#0a0a0a,stroke-width:1.5px;
```

## Langkah Alur
1. Pengunjung membuka portofolio (hero tampil dengan identitas Edwin dan ASCII matrix background).
2. Pengunjung memakai floating pill navbar / scroll / keyboard (`Tab`, `?`) untuk berpindah section.
3. Pengunjung mengaktifkan toggle `DARK/LIGHT` bila ingin mengganti tema.
4. Di `01 · Work`, pengunjung memfilter kategori (`All`, `Systems & OS`, `AI & Game Dev`, `Mobile & Web`) dan melihat thumbnail 16:9 (atau 9:16 utuh untuk screenshot mobile).
5. Pengunjung dapat langsung membuka repositori lewat `Lihat di GitHub ↗`, atau situs live lewat `Buka Situs ↗` bila `liveUrl` tersedia.
6. Pengunjung mengklik `Studi Kasus` untuk membuka modal yang menampilkan preview thumbnail di bagian atas, lalu `Ringkasan Proyek`, `Tech Stack`, `The Challenge`, dan `The Solution`.
7. Di dalam modal, pengunjung dapat menekan `Lihat Repository di GitHub ↗` (dan `Buka Aplikasi Live ↗` bila `liveUrl` tersedia), lalu menutup modal.
8. Pengunjung meninjau `Tech Stack & Expertise`, `Education, Credentials & Milestones`, lalu `About Me & Kontak`.
9. Pengunjung menghubungi lewat GitHub, Instagram, WhatsApp, atau `Say hi ↗` (selesai).
