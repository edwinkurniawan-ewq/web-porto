import type { Project } from "@/types/project";

/**
 * Katalog proyek portofolio (hardcoded).
 * 6 proyek asli + metadata case study untuk tampilan Editorial Bento.
 * `liveUrl` opsional, hanya diisi untuk proyek web yang benar-benar sudah deploy
 * dan dapat diakses online; jika tidak ada, proyek tampil sebagai repo-only.
 */
export const PROJECTS_DATA: readonly Project[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    title: "Wowit OS",
    description:
      "Mini operating system berbasis C yang diuji di QEMU dengan Round Robin scheduling, mutex synchronization, dan modul kas sederhana.",
    techStack: ["C", "QEMU", "Round Robin", "Mutex"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/mini-os",
    thumbnailPath: null,
    technicalHighlight:
      "Implementasi kernel mini di C yang dijalankan di QEMU: penjadwalan proses Round Robin, sinkronisasi akses bersama dengan mutex, dan modul kas berbasis perintah terminal.",
    category: "Systems & OS",
    challenge:
      "Membangun fondasi sistem operasi yang stabil di lingkungan QEMU dengan penjadwalan proses dan mekanisme penguncian sumber daya yang dapat diuji secara deterministik.",
    solution:
      "Merancang scheduler Round Robin, primitif mutex lock/unlock, dan modul kas dalam satu kernel C minimalis yang dapat dikompilasi dan diverifikasi langsung lewat repositori.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    title: "Tsaritsa: Searching for Gnosis",
    description:
      "Game visual novel berbasis Python & Pygame bertema Genshin Impact yang membandingkan algoritma local search (Hill Climbing, Min-Conflicts, DFS) pada masalah N-Queens.",
    techStack: ["Python", "Pygame", "N-Queens", "Local Search"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1",
    thumbnailPath: null,
    technicalHighlight:
      "Visual novel Pygame yang mengintegrasikan solver N-Queens dengan perbandingan Hill Climbing, Min-Conflicts, dan DFS serta visualisasi konflik ratu pada papan.",
    category: "AI & Game Dev",
    challenge:
      "Membuat perbedaan perilaku algoritma local search terasa intuitif di dalam narasi visual novel, bukan hanya berupa pseudocode atau output teks statis.",
    solution:
      "Menggabungkan cerita interaktif berbasis Pygame dengan papan N-Queens yang menampilkan konflik dan langkah perbaikan, sehingga Hill Climbing, Min-Conflicts, dan DFS dapat dibandingkan secara langsung.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    title: "The Programmer's Nightmare",
    description:
      "Aplikasi kamus berbasis struktur data HashMap di C++ dengan pencarian cepat dan fitur easter egg NIM.",
    techStack: ["C++", "HashMap", "Data Structure", "NIM Easter Egg"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1",
    thumbnailPath: null,
    technicalHighlight:
      "Implementasi HashMap buatan sendiri di C++ dengan fungsi hash, penanganan collision chain, pencarian key-value yang cepat, dan pencarian NIM sebagai easter egg.",
    category: "Systems & OS",
    challenge:
      "Menyediakan pencarian kamus yang cepat sekaligus menjaga implementasi struktur data tetap transparan dan mudah diuji tanpa bergantung pada container standar.",
    solution:
      "Membangun struktur HashMap dari dasar di C++ lengkap dengan perhitungan bucket index, resolusi collision, dan alur lookup yang dapat ditelusuri dari kode sumber.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    title: "Sistem Karyawan PT AIYAIYA",
    description:
      "Aplikasi E-Payroll dan manajemen data karyawan berbasis Java GUI (Apache NetBeans) yang terintegrasi dengan database MySQL.",
    techStack: ["Java", "MySQL", "Apache NetBeans", "GUI"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/pbo",
    thumbnailPath: null,
    statusBadge: "Desktop App / Java",
    technicalHighlight:
      "Aplikasi desktop CRUD karyawan dengan perhitungan penggajian (E-Payroll) dan koneksi JDBC ke database MySQL, dikembangkan di Apache NetBeans.",
    category: "Web & Full-Stack",
    challenge:
      "Mengelola data karyawan dan proses penggajian dengan alur yang rapi serta integrasi yang konsisten antara antarmuka Java GUI dan database relasional.",
    solution:
      "Merancang modul manajemen data karyawan, kalkulasi E-Payroll, dan lapisan akses MySQL dalam satu aplikasi desktop yang dapat dijalankan langsung dari repositori.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440005",
    title: "MABG (My Asisten Belajar Gwej)",
    description:
      "Web app manajemen belajar dan tugas kuliah bergaya RPG dark-mode dengan sistem daily quest dan focus timer.",
    techStack: ["Web App", "Dark Mode", "Daily Quest", "Focus Timer"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/MABG",
    thumbnailPath: null,
    statusBadge: "In Development / v2 Planned",
    technicalHighlight:
      "Gamifikasi produktivitas kuliah: daftar tugas dipetakan sebagai quest harian, progres belajar terpantau, dan focus timer membantu menjaga sesi belajar.",
    category: "Web & Full-Stack",
    challenge:
      "Mengubah manajemen tugas kuliah yang terasa kaku menjadi pengalaman yang memotivasi tanpa mengorbankan kejelasan informasi dan alur penggunaan.",
    solution:
      "Membangun antarmuka RPG dark-mode dengan daily quest dan focus timer; versi saat ini terus dikembangkan menuju v2 yang lebih lengkap. Tautan situs live akan ditambahkan setelah deploy.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440006",
    title: "Kopi Nusantara",
    description:
      "Website profil dan katalog digital kopi nusantara dengan tampilan interaktif dan responsif.",
    techStack: ["HTML", "CSS", "JavaScript"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/KopiNusantara",
    thumbnailPath: null,
    statusBadge: "Static Web / Catalog",
    technicalHighlight:
      "Katalog kopi nusantara berbasis HTML, CSS, dan JavaScript murni dengan layout responsif dan interaksi katalog yang ringan tanpa framework.",
    category: "Web & Full-Stack",
    challenge:
      "Menyajikan informasi profil dan katalog kopi nusantara secara menarik, mudah dijelajahi, dan tetap nyaman dibaca di berbagai ukuran layar.",
    solution:
      "Merancang halaman profil dan katalog digital responsif dengan CSS modern serta interaksi JavaScript murni yang langsung dapat dijalankan dari repositori.",
  },
] as const;
