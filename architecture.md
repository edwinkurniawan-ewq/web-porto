# Panduan Arsitektur & Aturan Teknis: website untuk kumpulan portofolio pribadi: Bisa demo projek

## Pilihan Teknologi (Tech Stack)
- **Fullstack Framework**: Next.js
- **Frontend**: Next.js
- **Backend**: Fullstack (API di Next.js)
- **Database**: Belum diputuskan
- **Deploy**: Vercel
- **Pola Arsitektur**: fullstack

## Keputusan Spesifikasi & Pertanyaan Terjawab
- **Siapa yang akan melihat portofolio ini?**: Rekan developer
- **Apa aksi utama pengunjung di halaman demo?**: Coba fitur langsung
- **Bagaimana cara menampilkan demo tanpa instalasi?**: Embed iframe eksternal

## Konvensi Rekayasa Perangkat Lunak
1. **Keterbacaan**: Utamakan kode yang jelas dan memiliki kepemilikan layer yang tegas.
2. **Keamanan Boundary**: Validasi semua input pengguna di API boundary (server-side).
3. **Konsistensi Gaya**: Ikuti pola penamaan file dan struktur folder yang sudah ada di codebase.
