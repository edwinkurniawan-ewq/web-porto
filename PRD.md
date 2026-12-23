# PRD — DevPortfolio Live Demo

> Product Requirements Document (MVP)

## 1. Tujuan & Ringkasan Masalah
Developer sering kesulitan menunjukkan bukti kompetensi karena recruiter atau rekan sejawat enggan menginstal dependensi lokal untuk mencoba proyek. MVP ini menyediakan platform portofolio statis yang memungkinkan interaksi langsung dengan aplikasi melalui embed iframe, menghilangkan hambatan teknis demo. Nilai intinya adalah kecepatan akses dan transparansi kode tanpa overhead infrastruktur berat.

## 2. Target Pengguna
*   **Rekan Developer:** Ingin melihat implementasi nyata, arsitektur, dan kualitas kode secara cepat tanpa setup lingkungan.
*   **Recruiter/Tech Lead:** Membutuhkan validasi fungsionalitas produk dalam waktu kurang dari 30 detik per kandidat.

## 3. Fitur Utama

### F1. Landing Page Minimalis
Pengguna dapat melihat daftar proyek terpilih dengan deskripsi singkat dan tautan ke halaman detail.
Selesai jika:
- Halaman memuat < 1 detik di koneksi standar.
- Tidak ada elemen dekoratif "AI slop" (gradien berlebihan, ikon generik); desain menggunakan tipografi bersih dan whitespace tinggi.
- Setiap kartu proyek menampilkan nama, stack teknologi, dan tombol "Lihat Demo".

### F2. Detail Proyek & Embed Iframe
Pengguna dapat menjalankan demo aplikasi web secara interaktif langsung di dalam halaman portofolio.
Selesai jika:
- Halaman detail memuat iframe eksternal yang menunjuk ke URL hosting demo (misal Vercel/Netlify).
- Iframe memiliki sandbox attribute yang aman namun tetap memungkinkan interaksi JS/CSS dasar.
- Terdapat indikator loading saat iframe dimuat.
- Pengunjung dapat berinteraksi dengan fitur utama aplikasi di dalam frame tanpa meninggalkan situs portofolio.

### F3. Tautan Sumber Kode
Pengguna dapat mengakses repository GitHub/GitLab terkait setelah mencoba demo.
Selesai jika:
- Tombol "View Source" terlihat jelas di bawah area demo.
- Link membuka tab baru menuju repo publik.
- Deskripsi singkat tentang tantangan teknis atau highlight kode disertakan sebagai teks biasa (bukan modal kompleks).

## 4. Batasan Scope (In-Scope MVP)
*   Struktur data hardcoded dalam file JSON/TS lokal (tidak perlu CMS atau database dinamis).
*   Responsif dasar untuk desktop dan tablet (mobile view hanya untuk browsing, bukan demo penuh).
*   Deploy otomatis via Vercel dengan preview branch.
*   Akses publik tanpa autentikasi.

## 5. Apa yang Tidak Dibuat (Non-Goals)
*   Sistem komentar atau feedback pengunjung pada demo.
*   Analytics mendalam atau tracking perilaku pengguna per klik.
*   Multi-bahasa atau konten dinamis berdasarkan lokasi user.
*   Fitur upload gambar/video oleh pemilik portofolio (hanya link eksternal).
*   Dark mode toggle manual (mengikuti preferensi sistem OS saja).

## 6. Model Data Konsep
*   `Project`: id (uuid), title (string), description (string), techStack (array[string]), demoUrl (string), sourceRepoUrl (string), thumbnailPath (string|null).