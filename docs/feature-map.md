# Flow Aplikasi: website untuk kumpulan portofolio pribadi: Bisa demo projek

## Diagram Alur Pengguna (Mermaid)

```mermaid
flowchart TD
  %% Nodes
  s(["Buka portofolio"]):::terminal
  k["Pilih proyek demo"]
  d["Muat iframe demo"]
  c["Coba fitur langsung"]
  b{"Demo berhasil?"}:::decision
  e1(["Lihat kode sumber"]):::terminal
  e2(["Ganti proyek lain"]):::terminal

  %% Edges / Relations
  s --> k
  k --> d
  d --> c
  c --> b
  b -->|Ya| e1
  b -->|Tidak| e2

  %% Visual Styling
  classDef terminal fill:#2a706b,stroke:#1f5550,color:#ffffff,stroke-width:2px;
  classDef decision fill:#fdecea,stroke:#e0605c,color:#1f2421,stroke-width:2px;
```

## Langkah Alur
1. Buka portofolio (Mulai)
2. Pilih proyek demo (Langkah)
3. Muat iframe demo (Langkah)
4. Coba fitur langsung (Langkah)
5. Demo berhasil? (Keputusan)
6. Lihat kode sumber (Selesai)
7. Ganti proyek lain (Selesai)
