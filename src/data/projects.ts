import type { Project } from "@/types/project";

/**
 * Katalog proyek portofolio (hardcoded).
 * 6 proyek asli + metadata case study untuk tampilan Editorial Bento.
 * `demoUrl: null` berarti proyek bersifat repo-only (tanpa demo iframe).
 */
export const PROJECTS_DATA: readonly Project[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    title: "Wowit OS",
    description:
      "Mini operating system berbasis C yang diuji di QEMU dengan Round Robin scheduling, mutex synchronization, dan modul kas sederhana.",
    techStack: ["C", "QEMU", "Round Robin", "Mutex"],
    demoUrl: "/demos/wowit-os.html",
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/mini-os",
    thumbnailPath: null,
    technicalHighlight:
      "Simulasi terminal interaktif yang memperlihatkan perilaku scheduler Round Robin, alur mutex lock/unlock, dan modul kas berbasis perintah.",
    category: "Systems & OS",
    challenge:
      "Menjelaskan konsep low-level seperti penjadwalan proses dan sinkronisasi mutex secara konkret tanpa memaksa pengunjung menyiapkan toolchain C/QEMU secara lokal.",
    solution:
      "Membangun demo terminal berbasis web yang mensimulasikan perintah inti OS (scheduler, mutex, kas) sehingga alur eksekusi dan trade-off desain bisa dicoba langsung di browser.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    title: "Tsaritsa: Searching for Gnosis",
    description:
      "Game visual novel berbasis Python & Pygame bertema Genshin Impact yang membandingkan algoritma local search (Hill Climbing, Min-Conflicts, DFS) pada masalah N-Queens.",
    techStack: ["Python", "Pygame", "N-Queens", "Local Search"],
    demoUrl: "/demos/nqueens.html",
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1",
    thumbnailPath: null,
    technicalHighlight:
      "Solver N-Queens 4x4/8x8 interaktif di browser. Menunjukkan konflik ratu secara visual dan langkah penyelesaian Min-Conflicts/Hill Climbing.",
    category: "AI & Game Dev",
    challenge:
      "Membuat perbedaan perilaku algoritma local search terasa intuitif di dalam narasi visual novel, bukan hanya berupa pseudocode atau output teks statis.",
    solution:
      "Menghadirkan visualisasi papan N-Queens interaktif yang menampilkan konflik, langkah perbaikan, dan hasil akhir sehingga pengguna bisa membandingkan Hill Climbing, Min-Conflicts, dan DFS secara langsung.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    title: "The Programmer's Nightmare",
    description:
      "Aplikasi kamus berbasis struktur data HashMap di C++ dengan pencarian cepat dan fitur easter egg NIM.",
    techStack: ["C++", "HashMap", "Data Structure", "NIM Easter Egg"],
    demoUrl: "/demos/hashmap-nim.html",
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1",
    thumbnailPath: null,
    technicalHighlight:
      "Demo lookup key-value, perhitungan index bucket (hash mod), penanganan collision chain, dan pencarian NIM sebagai easter egg.",
    category: "Systems & OS",
    challenge:
      "Menunjukkan cara kerja HashMap (hashing, bucket index, collision) secara visual agar mudah diverifikasi tanpa membaca kode C++ saja.",
    solution:
      "Membuat demo lookup interaktif yang memperlihatkan proses hitung index dan kondisi bucket/collision sehingga perilaku struktur data bisa diamati langkah demi langkah.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    title: "Sistem Karyawan PT AIYAIYA",
    description:
      "Aplikasi E-Payroll dan manajemen data karyawan berbasis Java GUI (Apache NetBeans) yang terintegrasi dengan database MySQL.",
    techStack: ["Java", "MySQL", "Apache NetBeans", "GUI"],
    demoUrl: null,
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
    demoUrl: null,
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/MABG",
    thumbnailPath: null,
    statusBadge: "In Development / v2 Planned",
    technicalHighlight:
      "Gamifikasi produktivitas kuliah: daftar tugas dipetakan sebagai quest harian, progres belajar terpantau, dan focus timer membantu menjaga sesi belajar.",
    category: "Web & Full-Stack",
    challenge:
      "Mengubah manajemen tugas kuliah yang terasa kaku menjadi pengalaman yang memotivasi tanpa mengorbankan kejelasan informasi dan alur penggunaan.",
    solution:
      "Membangun antarmuka RPG dark-mode dengan daily quest dan focus timer; versi saat ini terus dikembangkan menuju v2 yang lebih lengkap.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440006",
    title: "Kopi Nusantara",
    description:
      "Website profil dan katalog digital kopi nusantara dengan tampilan interaktif dan responsif.",
    techStack: ["HTML", "CSS", "JavaScript"],
    demoUrl: null,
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
