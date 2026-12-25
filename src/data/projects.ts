import type { Project } from "@/types/project";

/**
 * Katalog proyek portofolio (hardcoded).
 * 4 proyek asli + metadata case study untuk tampilan Editorial Bento.
 */
export const PROJECTS_DATA: readonly Project[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    title: "Wowit OS",
    description:
      "Mini OS berbasis C yang diuji di QEMU. Fitur: Round Robin scheduling, mutex synchronization, dan modul kas sederhana.",
    techStack: ["C", "QEMU", "OS", "Systems"],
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
    title: "N-Queens Visual Novel",
    description:
      "Game visual novel (Pygame) untuk membandingkan algoritma local search: Hill Climbing, Min-Conflicts, dan DFS pada problem N-Queens.",
    techStack: ["Python", "Pygame", "AI", "Local Search"],
    demoUrl: "/demos/nqueens.html",
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1",
    thumbnailPath: null,
    technicalHighlight:
      "Solver N-Queens 4x4/8x8 interaktif di browser. Menunjukkan konflik ratu secara visual dan langkah penyelesaian Min-Conflicts/Hill Climbing.",
    category: "AI & Game Dev",
    challenge:
      "Membuat perbedaan perilaku algoritma local search terasa intuitif, bukan hanya berupa pseudocode atau output teks statis.",
    solution:
      "Menghadirkan visualisasi papan N-Queens interaktif yang menampilkan konflik, langkah perbaikan, dan hasil akhir sehingga pengguna bisa membandingkan pendekatan algoritma secara langsung.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    title: "Kernel Chaos",
    description:
      "Web card game bertema Sistem Operasi dengan random environment events (Round Robin, Priority Scheduling, Memory Leak) dan kartu aksi.",
    techStack: ["Web", "Game", "OS Concept", "JavaScript"],
    demoUrl: "/demos/kernel-chaos.html",
    sourceRepoUrl: "https://github.com/asyraf-kylin/kernelchaos",
    thumbnailPath: null,
    technicalHighlight:
      "Simulator event OS acak + kartu aksi yang memengaruhi CPU, memori, dan stabilitas sistem. Menunjukkan trade-off keputusan manajemen resource.",
    category: "Web & Full-Stack",
    challenge:
      "Menerjemahkan konsep abstrak manajemen resource OS menjadi pengalaman yang cepat dipahami dan tetap menarik untuk dicoba.",
    solution:
      "Merancang game/simulator berbasis web dengan event acak dan kartu aksi yang memberi feedback langsung ke metrik CPU, memori, dan stabilitas sistem.",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    title: "HashMap NIM Dictionary",
    description:
      "Aplikasi kamus berbasis struktur data HashMap di C++ dengan pencarian cepat dan visualisasi bucket/index.",
    techStack: ["C++", "Data Structure", "HashMap"],
    demoUrl: "/demos/hashmap-nim.html",
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1",
    thumbnailPath: null,
    technicalHighlight:
      "Demo lookup key-value, perhitungan index bucket (hash mod), dan penanganan collision chain untuk memahami perilaku HashMap.",
    category: "Systems & OS",
    challenge:
      "Menunjukkan cara kerja HashMap (hashing, bucket index, collision) secara visual agar mudah diverifikasi tanpa membaca kode C++ saja.",
    solution:
      "Membuat demo lookup interaktif yang memperlihatkan proses hitung index dan kondisi bucket/collision sehingga perilaku struktur data bisa diamati langkah demi langkah.",
  },
] as const;
