import type { Project } from "@/types/project";

/**
 * Katalog proyek portofolio (hardcoded).
 * 4 proyek utama + metadata case study untuk tampilan Editorial Bento.
 * `liveUrl` opsional, hanya diisi untuk proyek web yang benar-benar sudah deploy
 * dan dapat diakses online; jika tidak ada, proyek tampil sebagai repo-only.
 */
export const PROJECTS_DATA: readonly Project[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    title: "Wowit OS",
    description:
      "Mini operating system berbasis C yang diuji di QEMU dengan Round Robin scheduling, mutex synchronization, dan modul kas.",
    techStack: ["C", "QEMU", "Round Robin", "Mutex"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/mini-os",
    thumbnailUrl: "/thumbnails/mini-os.png",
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
    thumbnailUrl: "/thumbnails/tsaritsa.png",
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
    thumbnailUrl: "/thumbnails/programmers-nightmare.png",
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
    title: "Kopi Nusantara",
    description:
      "Aplikasi katalog dan informasi kopi nusantara berbasis Android Native (Kotlin, Android Studio).",
    techStack: ["Kotlin", "Android", "XML"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/KopiNusantara",
    thumbnailUrl: "/thumbnails/kopi-nusantara.png",
    isMobileScreenshot: true,
    technicalHighlight:
      "Aplikasi Android Native berbasis Kotlin dengan tata letak XML untuk menampilkan katalog dan informasi kopi nusantara, dirancang nyaman dibaca di layar ponsel.",
    category: "Mobile & Web",
    challenge:
      "Menyajikan informasi beragam kopi nusantara dalam aplikasi mobile yang ringan, rapi, dan mudah dijelajahi pada ukuran layar ponsel.",
    solution:
      "Membangun aplikasi Android Native dengan Kotlin dan XML di Android Studio: daftar katalog kopi, detail informasi, dan navigasi yang memanfaatkan komponen standar platform Android.",
  },
] as const;
