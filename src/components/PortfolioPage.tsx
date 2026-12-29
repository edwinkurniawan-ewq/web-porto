"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PROJECTS_DATA } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/project";

type Theme = "dark" | "light";
type SectionId = "home" | "work" | "stack" | "expertise" | "credentials" | "milestones";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Tech Stack" },
  { id: "expertise", label: "Expertise" },
  { id: "credentials", label: "Credentials" },
  { id: "milestones", label: "Milestones" },
];

const CATEGORIES: Array<"All" | ProjectCategory> = ["All", "Systems & OS", "AI & Game Dev", "Mobile & Web"];

const TECH_STACK = [
  "C",
  "C++",
  "Python",
  "Kotlin",
  "Android",
  "JavaScript",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "QEMU",
  "Pygame",
  "Git",
] as const;

type TechName = (typeof TECH_STACK)[number];

const EXPERTISE = [
  {
    num: "01",
    title: "Systems Programming",
    description:
      "Membangun fondasi dari level rendah: manajemen proses, memori, dan struktur data dengan C/C++. Fokus pada pemahaman bagaimana OS, memori, dan data bekerja di balik abstraksi.",
  },
  {
    num: "02",
    title: "Algorithmic Thinking",
    description:
      "Menerjemahkan masalah ke algoritma yang bisa dijelaskan, diuji, dan divisualisasikan dengan jelas. Dari N-Queens sampai struktur data, logika jadi artefak yang bisa dipahami.",
  },
  {
    num: "03",
    title: "Web Engineering",
    description:
      "Merakit antarmuka web yang rapi, cepat, dan fungsional dengan TypeScript dan Next.js. Mengutamakan struktur yang bisa dirawat dan pengalaman pengguna yang jelas.",
  },
  {
    num: "04",
    title: "Learning in Public",
    description:
      "Mengubah proyek kuliah dan eksperimen menjadi artefak yang bisa dicoba, dibaca, dan dievaluasi. Proses belajar yang transparan, bukan cuma hasil akhir.",
  },
];

type ExpertiseItem = (typeof EXPERTISE)[number];

/** Isi dengan nomor WhatsApp aktif (format internasional tanpa tanda +, mis. 6281234567890). */
const WHATSAPP_NUMBER = "6285754562100";
const CREDENTIAL_ARCHIVE_URL =
  "https://drive.google.com/drive/folders/1lYuHFId_FbLxYtvJ8JDDghVnh5pWtaLn?usp=sharing";
const GITHUB_PROFILE_URL = "https://github.com/edwinkurniawan-ewq";
const INSTAGRAM_PROFILE_URL = "https://instagram.com/fang_sanz";

const CERTIFICATIONS: Array<{
  title: string;
  issuer: string;
  date: string;
  url: string;
  imageUrl: string;
  summary: string;
  skills: string[];
}> = [
  {
    title: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding Indonesia",
    date: "01 September 2026",
    url: "https://www.dicoding.com/certificates/L4PQW4WGQPO1",
    imageUrl: "/certificates/aws-cloud.png",
    summary:
      "Mempelajari arsitektur komputasi awan AWS (EC2, S3, IAM, jaringan, keamanan) serta konsep dasar dan penerapan Generative AI di layanan cloud AWS.",
    skills: ["AWS", "Cloud Computing", "Generative AI"],
  },
  {
    title: "Spec-Driven Development dengan Kiro",
    issuer: "Dicoding Indonesia",
    date: "21 Agustus 2026",
    url: "https://www.dicoding.com/certificates/JMZVLMVVOXN9",
    imageUrl: "/certificates/kiro-sdd.png",
    summary:
      "Menerapkan alur pengembangan perangkat lunak terstruktur berbasis spesifikasi menggunakan Kiro dari perencanaan kebutuhan, desain teknis, hingga eksekusi tugas.",
    skills: ["Spec-Driven Dev", "Kiro", "Software Engineering"],
  },
  {
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia",
    date: "30 Juni 2026",
    url: "https://www.dicoding.com/certificates/NVP7N2QLRZR0",
    imageUrl: "/certificates/java.png",
    summary:
      "Menguasai dasar pemrograman berorientasi objek (OOP) di Java, struktur kontrol, koleksi data, hingga manajemen pengecualian (exception handling).",
    skills: ["Java", "OOP", "Collections"],
  },
  {
    title: "Memulai Pemrograman dengan Kotlin",
    issuer: "Dicoding Indonesia",
    date: "27 Juni 2026",
    url: "https://www.dicoding.com/certificates/GRX5W881RZ0M",
    imageUrl: "/certificates/kotlin.png",
    summary:
      "Mempelajari sintaks modern Kotlin, null safety, pemrograman fungsional, konsep OOP, serta coroutines dasar untuk pengembangan aplikasi Android.",
    skills: ["Kotlin", "Functional Programming", "OOP"],
  },
  {
    title: "Belajar Membuat Aplikasi Android untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "27 Juni 2026",
    url: "https://www.dicoding.com/certificates/72ZDJN6KJZYW",
    imageUrl: "/certificates/android-pemula.png",
    summary:
      "Membangun aplikasi Android native menggunakan Android Studio, komponen Activity, Intent, tata letak XML, serta daftar interaktif berbasis RecyclerView.",
    skills: ["Android Studio", "Kotlin", "RecyclerView", "XML"],
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "25 Juni 2026",
    url: "https://www.dicoding.com/certificates/81P2ORO6QZOY",
    imageUrl: "/certificates/machine-learning.png",
    summary:
      "Memahami alur pengembangan model machine learning meliputi pra-pemrosesan data, supervised & unsupervised learning, klasifikasi gambar, dan evaluasi model.",
    skills: ["Machine Learning", "Python", "Data Preprocessing"],
  },
  {
    title: "Belajar Dasar Pengembangan Aplikasi Mobile",
    issuer: "Dicoding Indonesia",
    date: "22 Juni 2026",
    url: "https://www.dicoding.com/certificates/ERZRLO40NZYV",
    imageUrl: "/certificates/mobile-dasar.png",
    summary:
      "Mempelajari fundamental ekosistem pengembangan aplikasi seluler, siklus hidup aplikasi, prinsip desain antarmuka mobile, dan arsitektur dasar.",
    skills: ["Mobile Development", "UI/UX Principles"],
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "26 Mei 2026",
    url: "https://www.dicoding.com/certificates/QLZ99ON72Z5D",
    imageUrl: "/certificates/python.png",
    summary:
      "Menguasai fundamental bahasa Python, manipulasi struktur data, fungsi, pemrograman berorientasi objek, serta pengujian unit dasar.",
    skills: ["Python", "Data Structures", "OOP"],
  },
  {
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia",
    date: "27 April 2026",
    url: "https://www.dicoding.com/certificates/KEXLQ786WPG2",
    imageUrl: "/certificates/financial-literacy.png",
    summary:
      "Memahami dasar pengelolaan keuangan pribadi, perencanaan anggaran, manajemen risiko, serta prinsip investasi dan literasi finansial.",
    skills: ["Financial Planning", "Budgeting", "Risk Management"],
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    date: "22 April 2026",
    url: "https://www.dicoding.com/certificates/GRX5W4M7YZ0M",
    imageUrl: "/certificates/ai-dasar.png",
    summary:
      "Mempelajari konsep fundamental Kecerdasan Buatan (AI), data-driven AI, dasar machine learning & deep learning, serta etika pemanfaatan AI.",
    skills: ["Artificial Intelligence", "Data Literacy", "Deep Learning"],
  },
  {
    title: "Memulai Pemrograman Dengan C",
    issuer: "Dicoding Indonesia",
    date: "08 Juni 2024",
    url: "https://www.dicoding.com/certificates/RVZKRW67OPD5",
    imageUrl: "/certificates/bahasa-c.png",
    summary:
      "Menguasai dasar pemrograman prosedural bahasa C, manajemen memori, pointer, array, dan alur logika algoritma tingkat rendah.",
    skills: ["C", "Pointers", "Memory Management"],
  },
];

type Certificate = (typeof CERTIFICATIONS)[number];

const MILESTONES = [
  { label: "2025", title: "Mulai Studi Informatika ITK", detail: "Angkatan 2025, Balikpapan." },
  { label: "2025", title: "Staf BUMH HMIF ITK Kabinet SOURCE", detail: "Kontribusi pada kegiatan dan operasional himpunan." },
  { label: "2026", title: "Sertifikasi Dicoding & AWS AI Academy", detail: "Android, Kotlin, ML fundamentals, dan spec-driven workflow." },
  { label: "2026", title: "Membangun Proyek & Studi Kasus Publik", detail: "Systems, AI/game dev, dan web — kode sumber terbuka di GitHub." },
];

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NAV_SPRING = { type: "spring" as const, stiffness: 380, damping: 30, mass: 0.8 };

function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}
function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

/* ---------------------------- Tech stack SVG logos -------------------------- */
function TechLogo({ name }: { name: TechName }) {
  const svg = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "C":
      return (
        <svg {...svg}>
          <path d="M17.6 7.2a6.5 6.5 0 1 0 0 9.6" />
        </svg>
      );
    case "C++":
      return (
        <svg {...svg}>
          <path d="M13.8 7.2a6.5 6.5 0 1 0 0 9.6" />
          <path d="M17 9.8v4.4M14.8 12h4.4M21.5 9.8v4.4M19.3 12h4.4" />
        </svg>
      );
    case "Python":
      return (
        <svg {...svg}>
          <path d="M11.8 3.8H8.2a3 3 0 0 0-3 3v2.9a2.3 2.3 0 0 0 2.3 2.3h4.4a1.5 1.5 0 0 1 1.5 1.5v1.2a3 3 0 0 1-3 3H6.3" />
          <path d="M12.2 20.2h3.6a3 3 0 0 0 3-3v-2.9a2.3 2.3 0 0 0-2.3-2.3h-4.4a1.5 1.5 0 0 1-1.5-1.5V9.1a3 3 0 0 1 3-3h3.8" />
          <circle cx="9" cy="7.1" r="0.75" fill="currentColor" stroke="none" />
          <circle cx="15" cy="16.9" r="0.75" fill="currentColor" stroke="none" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg {...svg}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <text x="12" y="15.6" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="currentColor" stroke="none">
            JS
          </text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...svg}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <text x="12" y="15.6" textAnchor="middle" fontSize="9" fontFamily="var(--font-mono), monospace" fill="currentColor" stroke="none">
            TS
          </text>
        </svg>
      );
    case "Kotlin":
      return (
        <svg {...svg}>
          <path d="M3.5 3.5h9L3.5 12.5v8h9l8-8V3.5h-9" />
          <path d="M3.5 3.5 20.5 20.5" />
        </svg>
      );
    case "Android":
      return (
        <svg {...svg}>
          <path d="M5 14v-4a7 7 0 0 1 14 0v4" />
          <path d="M4.5 14h15a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-3A1.5 1.5 0 0 1 4.5 14Z" />
          <path d="M7 5.5 5.8 3.5M17 5.5l1.2-2" />
          <circle cx="9" cy="17" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="15" cy="17" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Next.js":
      return (
        <svg {...svg}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.6 16.4V7.6l7.4 9.4M15.4 7.6v5.2" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...svg}>
          <path d="M3.5 10.5c1-3.2 3-4.8 6-4.8 4.5 0 4.5 3.6 7 3.6 1.3 0 2.4-.6 3.2-1.8-1 3.2-3 4.8-6 4.8-4.5 0-4.5-3.6-7-3.6-1.3 0-2.4.6-3.2 1.8Z" />
          <path d="M3.5 16.5c1-3.2 3-4.8 6-4.8 4.5 0 4.5 3.6 7 3.6 1.3 0 2.4-.6 3.2-1.8-1 3.2-3 4.8-6 4.8-4.5 0-4.5-3.6-7-3.6-1.3 0-2.4.6-3.2 1.8Z" />
        </svg>
      );
    case "QEMU":
      return (
        <svg {...svg}>
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m15 15 5 5" />
          <path d="M10.5 3.2v1.8M10.5 16v1.8M3.2 10.5H5M16 10.5h1.8" />
        </svg>
      );
    case "Pygame":
      return (
        <svg {...svg}>
          <rect x="2.5" y="7" width="19" height="10" rx="4" />
          <path d="M7 10v4M5 12h4M15.5 11h.01M18 13.5h.01" strokeWidth="2" />
        </svg>
      );
    case "Git":
      return (
        <svg {...svg}>
          <circle cx="6.5" cy="17.5" r="2" />
          <circle cx="6.5" cy="6.5" r="2" />
          <circle cx="17.5" cy="12" r="2" />
          <path d="M6.5 8.5v7M8.2 7.4l7.6 3.6M8.2 16.6l7.6-3.6" />
        </svg>
      );
  }
}

/* ------------------------- Infinite tech stack ticker ----------------------- */
function TechStackTicker() {
  const items = [...TECH_STACK, ...TECH_STACK];
  return (
    <div className="border-y border-border py-4 sm:py-5">
      <div className="tech-marquee-viewport group overflow-hidden">
        <div className="tech-marquee-track flex w-max items-center">
          {items.map((name, index) => {
            const duplicate = index >= TECH_STACK.length;
            return (
              <div
                key={`${name}-${index}`}
                aria-hidden={duplicate || undefined}
                className={`flex shrink-0 items-center gap-3 pr-8 sm:pr-10 ${
                  duplicate ? "tech-marquee-duplicate" : ""
                }`}
              >
                <span className="text-fg-muted transition-colors duration-200 group-hover:text-fg">
                  <TechLogo name={name} />
                </span>
                <span className="whitespace-nowrap font-mono text-[12px] tracking-[0.08em] text-fg transition-opacity duration-200 group-hover:opacity-80">
                  {name}
                </span>
                <span className="ml-2 h-1 w-1 rounded-full bg-border-strong" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

/* ------------------------------ Motion helpers ----------------------------- */
function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={reduced ? { duration: 0 } : { duration: 0.75, ease: EASE_EDITORIAL, delay }}
    >
      {children}
    </motion.div>
  );
}

function Stagger({
  children,
  className,
  delay = 0,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: reduced ? 0 : delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_EDITORIAL } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------- Hero: ASCII backdrop -------------------------- */
function AsciiBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let timeoutId = 0;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let grid: string[] = [];
    let ticks = 0;
    const chars = "01{}<>/[]\\=+*#@%$&;:._-";
    const fontSize = 14;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / fontSize);
      rows = Math.ceil(height / fontSize);
      grid = Array.from({ length: cols * rows }, () => chars[Math.floor(Math.random() * chars.length)]);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
    };

    const renderFrame = (animate: boolean) => {
      const style = getComputedStyle(document.documentElement);
      const fg = style.getPropertyValue("--color-fg").trim() || "#f5f5f4";
      const accent = style.getPropertyValue("--color-fg-muted").trim() || "#a3a3a3";
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";

      const mx = pointerRef.current.x;
      const my = pointerRef.current.y;
      const radius = 150;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (animate && Math.random() > 0.992) {
            grid[i] = chars[Math.floor(Math.random() * chars.length)];
          }
          const x = c * fontSize;
          const y = r * fontSize;
          const dx = x - mx;
          const dy = y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const near = pointerRef.current.active ? Math.max(0, 1 - dist / radius) : 0;

          const flicker = animate ? 0.055 + ((Math.sin((ticks + i) * 0.11) + 1) / 2) * 0.05 : 0.1;
          const alpha = Math.min(0.6, flicker + near * 0.42);
          if (alpha < 0.03) continue;

          ctx.fillStyle = near > 0.22 ? fg : accent;
          ctx.globalAlpha = alpha;
          if (animate && near > 0.35 && Math.random() > 0.965) {
            grid[i] = chars[Math.floor(Math.random() * chars.length)];
          }
          ctx.fillText(grid[i], x, y);
        }
      }
      ctx.globalAlpha = 1;
      ticks++;
    };

    const loop = () => {
      renderFrame(true);
      timeoutId = window.setTimeout(() => {
        raf = window.requestAnimationFrame(loop);
      }, 85);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active =
        e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = -9999;
      pointerRef.current.y = -9999;
    };

    resize();
    if (reduced) {
      renderFrame(false);
    } else {
      raf = window.requestAnimationFrame(loop);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      canvas.addEventListener("pointerleave", onPointerLeave);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timeoutId);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />;
}

/* --------------------- Graphite portrait (spotlight + toggle) --------------- */
function GraphitePortrait() {
  const reduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState(false);
  const [isPhotoColorLocked, setIsPhotoColorLocked] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLButtonElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18, mass: 0.6 });
  const glowX = useSpring(50, { stiffness: 180, damping: 20 });
  const glowY = useSpring(50, { stiffness: 180, damping: 20 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 10);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handleRevealMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = revealRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    if (!spotlight) setSpotlight(true);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    glowX.set(50);
    glowY.set(50);
    setSpotlight(false);
  };

  const glowBackground = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x}% ${y}%, color-mix(in srgb, var(--color-fg) 10%, transparent), transparent 65%)`,
  );

  return (
    <div className="relative mx-auto w-full max-w-[380px]" style={{ perspective: 1000 }}>
      <motion.div
        ref={frameRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        <div className="group relative block w-full overflow-hidden rounded-[16px] border border-border bg-bg-elevated p-2 transition-colors duration-300 hover:border-border-strong">
          <button
            ref={revealRef}
            type="button"
            onClick={() => setIsPhotoColorLocked((v) => !v)}
            onMouseMove={handleRevealMove}
            onMouseLeave={() => setSpotlight(false)}
            aria-pressed={isPhotoColorLocked}
            aria-label={isPhotoColorLocked ? "Kembali ke foto grayscale dengan spotlight warna" : "Tampilkan foto berwarna penuh"}
            title={isPhotoColorLocked ? "Klik untuk kembali ke spotlight grayscale" : "Klik untuk tampilkan foto berwarna penuh"}
            className="portrait-spotlight relative block aspect-[6/7] min-h-[360px] w-full cursor-pointer overflow-hidden rounded-[10px] bg-bg-muted p-0 text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Base grayscale sesuai spesifikasi Graphite Portrait Card */}
            <img src="/profile.jpg" alt="Edwin Kurniawan Eka Julianda" className="absolute inset-0 h-full w-full object-cover grayscale" />
            {/* eslint-disable-next-line @next/next/no-img-element -- Layer warna penuh (terkunci) atau spotlight mengikuti kursor */}
            <img
              src="/profile.jpg"
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                isPhotoColorLocked ? "opacity-100" : `portrait-spotlight-color ${spotlight ? "opacity-100" : "opacity-0"}`
              }`}
            />
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={reduced ? undefined : { background: glowBackground }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 flex items-end gap-4 border-t border-border/70 bg-bg/55 px-4 py-3 backdrop-blur-sm">
              <div>
                <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">ID_EK-2025-ITK</p>
                <p className="mt-1 font-sans text-[12px] text-fg">Edwin Kurniawan Eka J.</p>
              </div>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------- Project thumbnail frame ------------------------ */
function ProjectThumbnailFrame({ project }: { project: Project }) {
  const alt = project.isMobileScreenshot
    ? `Pratinjau tampilan mobile ${project.title}`
    : `Pratinjau antarmuka ${project.title}`;

  return (
    <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-border bg-bg-muted">
      {project.isMobileScreenshot ? (
        <>
          <div className="mobile-preview-backdrop pointer-events-none absolute inset-0" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element -- Thumbnail statis lokal di /public/thumbnails */}
          <img
            src={project.thumbnailUrl}
            alt={alt}
            className="relative z-10 aspect-square h-44 w-44 overflow-hidden rounded-xl border border-border object-cover object-top shadow-xl transition-transform duration-500 group-hover:scale-[1.04] sm:h-48 sm:w-48"
          />
        </>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element -- Thumbnail statis lokal di /public/thumbnails */
        <img
          src={project.thumbnailUrl}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
    </div>
  );
}

/* --------------------------- Certificate card / thumb ----------------------- */
function CertificateThumb({
  cert,
  onOpen,
}: {
  cert: Certificate;
  onOpen: (cert: Certificate) => void;
}) {
  const [broken, setBroken] = useState(false);

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-border bg-bg-elevated transition-colors duration-200 hover:border-border-strong">
      <button
        type="button"
        onClick={() => onOpen(cert)}
        className="block w-full text-left"
        aria-label={`Lihat sertifikat ${cert.title} ukuran penuh`}
      >
        <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-border bg-bg-muted">
          {!broken ? (
            /* eslint-disable-next-line @next/next/no-img-element -- Preview sertifikat statis lokal di /public/certificates */
            <img
              src={cert.imageUrl}
              alt={cert.title}
              loading="lazy"
              onError={() => setBroken(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 flex h-full w-full flex-col justify-between bg-[linear-gradient(135deg,var(--color-bg-muted)_0%,var(--color-bg-elevated)_100%)] p-4">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-fg-subtle">Certificate</span>
                <span className="font-mono text-[9px] tracking-[0.1em] text-fg-subtle">Dicoding</span>
              </div>
              <div className="border border-border/70 bg-bg/40 px-3 py-3 backdrop-blur-[1px]">
                <p className="font-mono text-[8px] tracking-[0.14em] uppercase text-fg-subtle">Verified Credential</p>
                <p className="mt-2 line-clamp-2 font-display text-[18px] leading-[1.15] tracking-[-0.01em] text-fg/85">
                  {cert.title}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 font-mono text-[8px] tracking-[0.1em] uppercase text-fg-subtle">
                <span className="truncate">{cert.issuer}</span>
                <span className="shrink-0">{cert.date}</span>
              </div>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <button
          type="button"
          onClick={() => onOpen(cert)}
          className="block w-full text-left"
          aria-label={`Lihat penuh sertifikat ${cert.title}`}
        >
          <div className="mb-4 flex items-start justify-between gap-3">
            <span className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle">CRED_{String(CERTIFICATIONS.indexOf(cert) + 1).padStart(2, "0")}</span>
            <span className="font-mono text-[10px] tracking-[0.04em] text-fg-muted">{cert.date}</span>
          </div>
          <h3 className="font-sans text-[14px] font-medium leading-6 text-fg">{cert.title}</h3>
          <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-fg-subtle">{cert.issuer}</p>
          <p className="mt-3 line-clamp-2 text-xs leading-5 text-fg-muted">{cert.summary}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {cert.skills.map((skill) => (
              <span key={skill} className="rounded-[9999px] border border-border bg-bg/60 px-2 py-0.5 font-mono text-[9px] tracking-[0.04em] text-fg-muted">
                {skill}
              </span>
            ))}
          </div>
        </button>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpen(cert)}
            className="inline-flex h-9 items-center gap-2 rounded-[9999px] border border-border px-3.5 font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
            aria-label={`Lihat penuh sertifikat ${cert.title}`}
          >
            <span>Lihat Penuh</span>
          </button>
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:text-fg"
            aria-label={`Verifikasi sertifikat ${cert.title}`}
          >
            <span>Verifikasi</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- Bento project card -------------------------- */
function ProjectBentoCard({
  project,
  index,
  onOpen,
  buttonRef,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotX = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.4 });
  const spotY = useSpring(my, { stiffness: 220, damping: 28, mass: 0.4 });
  const [hovered, setHovered] = useState(false);

  const spotlight = useTransform(
    [spotX, spotY],
    ([x, y]) =>
      `radial-gradient(340px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-fg) 9%, transparent), transparent 62%)`,
  );

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      variants={{
        hidden: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE_EDITORIAL } },
      }}
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[16px] border border-border bg-bg-elevated transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-border-strong"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={reduced ? undefined : { background: spotlight, opacity: hovered ? 1 : 0 }}
        aria-hidden="true"
      />
      <ProjectThumbnailFrame project={project} />

      <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
              <span className="rounded-[9999px] border border-border px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase text-fg-muted">
                {project.category}
              </span>
              {project.statusBadge ? (
                <span className="rounded-[9999px] border border-border-strong bg-bg/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-fg">
                  {project.statusBadge}
                </span>
              ) : null}
            </div>
            <span className="hidden font-mono text-[9px] tracking-[0.08em] text-fg-subtle sm:inline">
              {project.techStack.slice(0, 2).join(" · ")}
            </span>
          </div>

          <h3 className="font-display text-[28px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[32px]">{project.title}</h3>
          <p className="mt-3 max-w-[48ch] text-sm leading-7 text-fg-muted">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span key={t} className="border border-border bg-bg/80 px-2 py-1 font-mono text-[9px] tracking-[0.06em] text-fg-muted">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-5">
          <a
            href={project.sourceRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[9999px] bg-accent px-4 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
            aria-label={`Lihat di GitHub: ${project.title}`}
          >
            <GitHubIcon size={13} />
            <span>Lihat di GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={buttonRef}
            onClick={() => onOpen(project)}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors duration-200 hover:border-border-strong hover:text-fg"
            aria-label={`Buka case study ${project.title}`}
          >
            <span>Studi Kasus</span>
          </button>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              aria-label={`Buka situs ${project.title}`}
            >
              <span>Buka Situs</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

/* --------------------------- Expertise accordion row ----------------------- */
function ExpertiseRow({
  item,
  open,
  onToggle,
}: {
  item: ExpertiseItem;
  open: boolean;
  onToggle: () => void;
}) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const contentId = `expertise-panel-${item.num}`;
  const lineActive = open || hovered || focused;

  return (
    <div className="relative border-b border-border">
      <button
        onClick={onToggle}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-expanded={open}
        aria-controls={contentId}
        className="group relative grid w-full grid-cols-[52px_1fr_auto] items-start gap-4 py-5 text-left transition-colors duration-200 hover:bg-bg-muted/30 sm:grid-cols-[64px_1fr_auto] sm:gap-6 sm:py-6"
      >
        <span className="font-mono text-[11px] tracking-[0.12em] text-fg-subtle">{item.num}</span>
        <h4 className="font-display text-[24px] italic leading-[1.15] tracking-[-0.01em] text-fg transition-colors group-hover:text-fg sm:text-[28px]">
          {item.title}
        </h4>
        <motion.span
          aria-hidden="true"
          className="mt-1 flex h-7 w-7 items-center justify-center rounded-full border border-border text-fg-muted"
          animate={{ rotate: open ? 45 : 0 }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 22 }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </motion.span>
      </button>

      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-px origin-left bg-accent-blue"
        initial={false}
        animate={{ scaleX: lineActive ? 1 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.45, ease: EASE_EDITORIAL }}
      />

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={contentId}
            key="content"
            initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.38, ease: EASE_EDITORIAL }}
            className="overflow-hidden"
          >
            <p className="pb-6 pl-[68px] pr-10 text-sm leading-7 text-fg-muted sm:pl-[88px] sm:pr-14">
              {item.description}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------- Milestone particle line ------------------------ */
function MilestoneParticle({
  left,
  delay,
  duration,
  drift,
  size,
  opacity,
}: {
  left: string;
  delay: number;
  duration: number;
  drift: number;
  size: number;
  opacity: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <span
        className="absolute bottom-[12%] w-px bg-gradient-to-t from-transparent via-fg-muted/35 to-transparent"
        style={{ left, height: size, opacity: opacity * 0.35 }}
        aria-hidden="true"
      />
    );
  }
  return (
    <motion.span
      className="absolute bottom-[-48px] w-px bg-gradient-to-t from-transparent via-fg-muted/70 to-transparent"
      style={{ left, height: size }}
      animate={{ y: [0, -260 - drift * 30], x: [0, drift, 0], opacity: [0, opacity, opacity * 0.55, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
      aria-hidden="true"
    />
  );
}

/* --------------------------------- Page ------------------------------------ */
export function PortfolioPage() {
  const mounted = useIsMounted();
  const reducedMotion = useReducedMotion();
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [openExpertise, setOpenExpertise] = useState<string>("01");
  const [copiedNumber, setCopiedNumber] = useState(false);

  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({
    home: null,
    work: null,
    stack: null,
    expertise: null,
    credentials: null,
    milestones: null,
  });
  const projectCardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeModalRef = useRef<HTMLButtonElement>(null);
  const closeCertRef = useRef<HTMLButtonElement>(null);
  const closeHelpRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.2,
    restDelta: 0.001,
  });

  const displayTheme: Theme = mounted
    ? document.documentElement.dataset.theme === "light"
      ? "light"
      : "dark"
    : theme;

  const applyTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* ignore */
    }
    setTheme(next);
  }, []);

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const current = (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme;
      const next: Theme = current === "dark" ? "light" : "dark";
      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const root = document.documentElement;

      const startViewTransition = (
        document as Document & {
          startViewTransition?: (callback: () => void) => { finished: Promise<void> };
        }
      ).startViewTransition;

      if (!reducedMotion && typeof startViewTransition === "function") {
        root.style.setProperty("--reveal-x", `${x}px`);
        root.style.setProperty("--reveal-y", `${y}px`);
        root.style.setProperty("--reveal-radius", `${maxRadius}px`);
        const transition = startViewTransition.call(document, () => applyTheme(next));
        transition.finished
          .catch(() => {})
          .finally(() => {
            root.style.removeProperty("--reveal-x");
            root.style.removeProperty("--reveal-y");
            root.style.removeProperty("--reveal-radius");
          });
        return;
      }

      root.classList.add("theme-fallback");
      applyTheme(next);
      window.setTimeout(() => root.classList.remove("theme-fallback"), 320);
    },
    [applyTheme, reducedMotion],
  );

  useEffect(() => {
    const ids: SectionId[] = ["home", "work", "stack", "expertise", "credentials", "milestones"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    },
    [reducedMotion],
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);

  const openCertificate = useCallback((cert: Certificate) => {
    setSelectedCertificate(cert);
  }, []);

  const closeCertificate = useCallback(() => setSelectedCertificate(null), []);

  useEffect(() => {
    if (!copiedNumber) return;
    const timer = window.setTimeout(() => setCopiedNumber(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copiedNumber]);

  const handleCopyNumber = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER);
      setCopiedNumber(true);
    } catch {
      setCopiedNumber(false);
    }
  }, []);

  useEffect(() => {
    if (selectedProject) {
      closeModalRef.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [selectedProject]);

  useEffect(() => {
    if (selectedCertificate) {
      closeCertRef.current?.focus();
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [selectedCertificate]);

  useEffect(() => {
    if (showHelp) closeHelpRef.current?.focus();
  }, [showHelp]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedCertificate) {
          setSelectedCertificate(null);
          return;
        }
        if (selectedProject) {
          setSelectedProject(null);
          return;
        }
        if (showHelp) {
          setShowHelp(false);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, selectedCertificate, showHelp]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const typing = tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
      if (typing) return;

      if (e.key === "?" || (e.key === "/" && e.shiftKey)) {
        e.preventDefault();
        setShowHelp((v) => !v);
        return;
      }

      if (e.altKey && /^[1-6]$/.test(e.key)) {
        e.preventDefault();
        const id = NAV_ITEMS[Number(e.key) - 1]?.id;
        if (id) scrollToSection(id);
        return;
      }

      if (!selectedProject && !selectedCertificate && !showHelp && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const active = document.activeElement as HTMLElement | null;
        const cardIndex = projectCardRefs.current.findIndex((el) => el === active);
        if (cardIndex !== -1) {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = Math.min(filteredProjects.length - 1, Math.max(0, cardIndex + dir));
          projectCardRefs.current[next]?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filteredProjects.length, scrollToSection, selectedProject, selectedCertificate, showHelp]);

  const navPillClass = (id: SectionId) =>
    `relative rounded-[9999px] px-3 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors duration-200 ${
      activeSection === id ? "text-fg" : "text-fg-muted hover:text-fg"
    }`;

  return (
    <div className="relative min-h-full bg-bg text-fg">
      <header className="pointer-events-none fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[980px] -translate-x-1/2 sm:top-6">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto relative overflow-hidden rounded-[9999px] border border-border bg-bg-elevated/92 px-2 py-2 shadow-[0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-md sm:px-3"
        >
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => scrollToSection("home")}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg font-mono text-[10px] tracking-[0.08em] text-fg transition-colors hover:border-border-strong"
              aria-label="Ke Home"
            >
              EK
            </button>

            <ul className="hidden items-center gap-0.5 md:flex">
              {NAV_ITEMS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <li key={item.id} className="relative">
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className={navPillClass(item.id)}
                      aria-current={active ? "true" : undefined}
                    >
                      <span className="relative z-10">{item.label}</span>
                      {active ? (
                        <motion.span
                          layoutId="nav-indicator"
                          className="absolute inset-x-1 -bottom-[1px] h-px bg-fg/80"
                          transition={NAV_SPRING}
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar md:hidden">
              {NAV_ITEMS.filter((n) => ["home", "work", "stack", "credentials"].includes(n.id)).map((item) => {
                const active = activeSection === item.id;
                return (
                  <button key={item.id} onClick={() => scrollToSection(item.id)} className={navPillClass(item.id)} aria-current={active ? "true" : undefined}>
                    <span className="relative z-10">{item.label}</span>
                    {active ? (
                      <motion.span
                        layoutId="nav-indicator-mobile"
                        className="absolute inset-x-1 -bottom-[1px] h-px bg-fg/75"
                        transition={NAV_SPRING}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                onClick={(e) => toggleTheme(e)}
                className="inline-flex h-9 items-center rounded-[9999px] border border-border px-3 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                aria-label={displayTheme === "dark" ? "Ganti ke light mode" : "Ganti ke dark mode"}
                aria-pressed={displayTheme === "light"}
                title="Toggle theme"
              >
                {mounted ? (displayTheme === "dark" ? "LIGHT" : "DARK") : "THEME"}
              </button>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-[9999px] bg-accent px-3.5 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px sm:px-4"
              >
                <span>Say hi</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* Scroll progress bar (bottom side of pill navbar) */}
          <div className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-border/60 sm:inset-x-6" aria-hidden="true">
            <motion.div
              className="h-full origin-left bg-fg/45"
              style={reducedMotion ? { scaleX: scrollYProgress } : { scaleX: progressScaleX }}
            />
          </div>
        </nav>
      </header>

      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-4 left-16 z-40 hidden items-center gap-2 rounded-[9999px] border border-border bg-bg-elevated/85 px-3 py-2 font-mono text-[10px] tracking-[0.1em] text-fg-muted backdrop-blur-sm transition-colors hover:border-border-strong hover:text-fg sm:inline-flex"
        aria-label="Buka bantuan navigasi keyboard"
        title="Keyboard shortcuts"
      >
        <span className="text-fg-subtle">Keyboard Nav:</span>
        <span className="text-fg">Tab</span>
        <span className="text-fg-subtle">/</span>
        <span className="text-fg">?</span>
      </button>

      {/* --------------------------------- HERO --------------------------------- */}
      <section
        id="home"
        ref={(el) => {
          sectionRefs.current.home = el;
        }}
        className="relative flex min-h-[100svh] w-full scroll-mt-28 items-end overflow-hidden border-b border-border pt-28 sm:pt-32"
      >
        <AsciiBackdrop />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_30%,transparent_0%,var(--color-bg)_100%)]" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 pb-14 sm:px-10 sm:pb-20 lg:grid-cols-[1.1fr_.72fr] lg:items-end lg:gap-16 xl:gap-20">
          <div>
            <Reveal delay={0.02} y={10}>
              <p className="mb-6 font-display text-[34px] italic leading-none tracking-[-0.01em] text-fg-muted sm:text-[42px]">
                Hi.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-display text-5xl leading-[0.95] tracking-[-0.03em] text-fg sm:text-6xl lg:text-7xl">
                Edwin Kurniawan
                <br />
                <span className="italic text-fg-muted">Eka Julianda.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.18} y={14}>
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-fg-muted">
                <span className="text-fg">@edwinkurniawan-ewq</span>
                <span className="text-fg-subtle" aria-hidden="true">/</span>
                <span>NIM 11251082</span>
                <span className="text-fg-subtle" aria-hidden="true">/</span>
                <span>Informatika ITK Angkatan 2025</span>
                <span className="text-fg-subtle" aria-hidden="true">/</span>
                <span>Balikpapan</span>
              </div>
            </Reveal>

            <Reveal delay={0.24} y={14}>
              <p className="mt-8 max-w-[680px] font-sans text-[15px] leading-[1.85] text-fg-muted sm:text-base">
                Mahasiswa Informatika <span className="text-fg">Institut Teknologi Kalimantan Angkatan 2025 (NIM 11251082)</span>, Staf{" "}
                <span className="text-fg">BUMH HMIF ITK Kabinet SOURCE</span>, berdomisili di Balikpapan. Suka membangun dari fondasi:{" "}
                <span className="text-fg">systems programming</span>, <span className="text-fg">game/algorithm</span>, dan{" "}
                <span className="text-fg">web engineering</span>. Jelajahi studi kasus dan kode sumber proyeknya di sini.
              </p>
            </Reveal>

            <Reveal delay={0.3} y={14}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToSection("work")}
                  className="group inline-flex h-11 items-center gap-3 rounded-[9999px] bg-accent px-6 font-mono text-[11px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
                >
                  <span>Lihat studi kasus</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </button>
                <a
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-3 rounded-[9999px] border border-border px-6 font-mono text-[11px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                >
                  <GitHubIcon size={14} />
                  <span>GitHub</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.36} y={14}>
              <div className="mt-14 grid max-w-[520px] grid-cols-3 gap-px border border-border bg-border">
                {[
                  { k: "NIM", v: "11251082" },
                  { k: "Peran", v: "Staf BUMH HMIF ITK" },
                  { k: "Base", v: "Balikpapan" },
                ].map((s) => (
                  <div key={s.k} className="bg-bg px-4 py-3">
                    <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-fg-subtle">{s.k}</p>
                    <p className="mt-1.5 font-sans text-[12px] text-fg">{s.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.16} y={24} className="lg:justify-self-end">
            <GraphitePortrait />
          </Reveal>
        </div>
      </section>
      {/* ---------------------------------- WORK --------------------------------- */}
      <section
        id="work"
        ref={(el) => {
          sectionRefs.current.work = el;
        }}
        className="w-full scroll-mt-28 border-b border-border py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                  <span className="text-fg">01</span>
                  <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                  <span>Work</span>
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                  Proyek yang bisa <span className="italic text-fg-muted">dicoba langsung.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-[760px] text-sm leading-7 text-fg-muted sm:text-[15px]">
                  Kumpulan studi kasus dan eksplorasi teknis dari sistem operasi, struktur data, hingga aplikasi mobile.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={10}>
              <p className="meta-label text-fg-subtle">
                <span className="text-fg">{String(filteredProjects.length).padStart(2, "0")}</span> /{" "}
                {String(PROJECTS_DATA.length).padStart(2, "0")} shown
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08} y={12}>
            <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori proyek">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-[9999px] border px-4 py-2 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors duration-200 ${
                      active
                        ? "border-accent bg-accent text-accent-fg"
                        : "border-border bg-transparent text-fg-muted hover:border-border-strong hover:text-fg"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8" stagger={0.1}>
            {filteredProjects.map((project, index) => (
              <ProjectBentoCard
                key={project.id}
                project={project}
                index={index}
                onOpen={openProject}
                buttonRef={(el) => {
                  projectCardRefs.current[index] = el;
                }}
              />
            ))}
          </Stagger>

          <Reveal delay={0.05} y={10}>
            <p className="mt-5 font-mono text-[10px] tracking-[0.06em] text-fg-subtle">
              Tip: fokus kartu proyek lalu pakai <span className="text-fg-muted">â† â†’</span> untuk pindah kartu. Tekan{" "}
              <span className="text-fg-muted">?</span> untuk bantuan keyboard.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------- STACK / EXPERTISE ----------------------------- */}
      <section
        id="stack"
        ref={(el) => {
          sectionRefs.current.stack = el;
        }}
        className="w-full scroll-mt-28 border-b border-border py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          {/* Layer 1 — Seamless infinite tech stack ticker */}
          <div>
            <Reveal>
              <p className="meta-label mb-4 text-fg-muted">
                <span className="text-fg">02</span>
                <span aria-hidden="true"> — </span>
                <span>TECH STACK</span>
                <span aria-hidden="true"> · </span>
                <span>Alat yang saya pakai.</span>
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                Alat yang saya <span className="italic text-fg-muted">pakai.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-[620px] text-sm leading-7 text-fg-muted">
                Dipilih karena kebutuhan proyek: dari low-level systems sampai antarmuka web yang rapi.
              </p>
            </Reveal>

            <Reveal delay={0.16} y={12}>
              <div className="mt-8" aria-label="Tech stack: alat yang saya pakai">
                <TechStackTicker />
              </div>
            </Reveal>
          </div>

          {/* Layer 2 — Expertise accordion (01–04) */}
          <div
            id="expertise"
            ref={(el) => {
              sectionRefs.current.expertise = el;
            }}
            className="scroll-mt-28 pt-12 sm:pt-16"
          >
            <Reveal>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                    <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                    <span>Expertise</span>
                  </p>
                  <h3 className="font-display text-[28px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[36px]">
                    Cara saya <span className="italic text-fg-muted">bekerja.</span>
                  </h3>
                </div>
                <p className="meta-label text-fg-subtle">01 — 04</p>
              </div>
            </Reveal>

            <div className="border-t border-border">
              {EXPERTISE.map((item, i) => (
                <Reveal key={item.num} delay={i * 0.06} y={14}>
                  <ExpertiseRow
                    item={item}
                    open={openExpertise === item.num}
                    onToggle={() => setOpenExpertise((prev) => (prev === item.num ? "" : item.num))}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* --------------------------- CREDENTIALS / MILESTONES --------------------------- */}
      <section
        id="credentials"
        ref={(el) => {
          sectionRefs.current.credentials = el;
        }}
        className="w-full scroll-mt-28 border-b border-border py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                  <span className="text-fg">03</span>
                  <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                  <span>Education &amp; Credentials</span>
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                  Latar belakang &amp; <span className="italic text-fg-muted">bukti belajar.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={10}>
              <a
                href={CREDENTIAL_ARCHIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <span>Arsip PDF Drive</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.08} y={18}>
            <div className="mb-8 rounded-[16px] border border-border bg-bg-elevated p-6 sm:p-7">
              <p className="meta-label mb-6 text-fg-subtle">About Me / Education &amp; Role</p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 xl:gap-16">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">2025 — Sekarang</p>
                  <h3 className="mt-2 font-display text-[28px] leading-[1.15] tracking-[-0.01em] text-fg">S1 Informatika ITK</h3>
                  <p className="mt-2 text-sm leading-7 text-fg-muted">
                    Institut Teknologi Kalimantan, Angkatan 2025 · NIM <span className="text-fg">11251082</span>. Berdomisili di Balikpapan, Kalimantan Timur.
                  </p>
                </div>
                <div className="border-t border-border pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">Organisasi</p>
                  <h3 className="mt-2 font-display text-[24px] leading-[1.2] tracking-[-0.01em] text-fg">Staf BUMH HMIF ITK</h3>
                  <p className="mt-1 font-sans text-sm text-fg-muted">Kabinet SOURCE</p>
                  <p className="mt-3 text-sm leading-7 text-fg-muted">
                    Berkontribusi pada kegiatan dan operasional himpunan mahasiswa Informatika ITK.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} y={16}>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="meta-label text-fg-subtle">Dicoding Credentials</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-fg-muted">
                  {CERTIFICATIONS.length} Sertifikat Terverifikasi
                </p>
              </div>
              <a
                href={CREDENTIAL_ARCHIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:text-fg"
              >
                Arsip PDF Drive ↗
              </a>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" stagger={0.04}>
            {CERTIFICATIONS.map((cert) => (
              <StaggerItem key={cert.url} className="h-full">
                <CertificateThumb cert={cert} onOpen={openCertificate} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ------------------------------ MILESTONES ------------------------------- */}
      <section
        id="milestones"
        ref={(el) => {
          sectionRefs.current.milestones = el;
        }}
        className="relative w-full scroll-mt-28 overflow-hidden py-16 sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* top/bottom fade so particles feel natural */}
          <div className="absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-bg to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-bg to-transparent" />
          <div className="absolute inset-0 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
            {[
              { left: "6%", delay: 0, duration: 8.5, drift: 10, size: 72, opacity: 0.22 },
              { left: "14%", delay: 1.6, duration: 10.5, drift: -8, size: 44, opacity: 0.14 },
              { left: "24%", delay: 0.8, duration: 7.2, drift: 14, size: 90, opacity: 0.28 },
              { left: "36%", delay: 2.4, duration: 9.8, drift: -12, size: 56, opacity: 0.16 },
              { left: "48%", delay: 0.2, duration: 11.5, drift: 6, size: 38, opacity: 0.12 },
              { left: "57%", delay: 1.2, duration: 7.8, drift: -16, size: 84, opacity: 0.26 },
              { left: "68%", delay: 2.9, duration: 9.2, drift: 10, size: 52, opacity: 0.18 },
              { left: "77%", delay: 0.6, duration: 12, drift: -6, size: 34, opacity: 0.12 },
              { left: "86%", delay: 1.9, duration: 8.8, drift: 12, size: 76, opacity: 0.24 },
              { left: "93%", delay: 3.2, duration: 10.2, drift: -10, size: 48, opacity: 0.15 },
            ].map((p, i) => (
              <MilestoneParticle key={i} {...p} />
            ))}
          </div>
          <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent opacity-60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                  <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                  <span>Events &amp; Milestones</span>
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                  Perjalanan yang <span className="italic text-fg-muted">sedang berjalan.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={10}>
              <p className="max-w-[420px] text-sm leading-7 text-fg-muted">
                Beberapa titik penting selama kuliah dan proses belajar membangun.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8" stagger={0.09}>
            {MILESTONES.map((m, i) => (
              <StaggerItem key={`${m.label}-${m.title}`} className="h-full">
                <div className="h-full rounded-[16px] border border-border bg-bg-elevated/80 p-5 backdrop-blur-[2px] sm:p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">{m.label}</span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-[0.1em] text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-[24px] leading-[1.2] tracking-[-0.01em] text-fg">{m.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-fg-muted">{m.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.12} y={14}>
            <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-[28px] italic tracking-[-0.01em] text-fg sm:text-[34px]">Punya ide atau ingin ngobrol?</p>
                <p className="mt-2 text-sm text-fg-muted">Saya terbuka untuk kolaborasi, diskusi, dan kesempatan belajar.</p>
              </div>
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-3 rounded-[9999px] bg-accent px-6 font-mono text-[11px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
              >
                <span>Say hi</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------- ABOUT ME & KONTAK ---------------------------- */}
      <section
        id="contact"
        className="w-full scroll-mt-28 border-b border-border py-16 sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal>
                <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                  <span className="text-fg">04</span>
                  <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                  <span>About Me &amp; Kontak</span>
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                  Kenalan &amp; <span className="italic text-fg-muted">terhubung.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1} y={10}>
              <p className="max-w-[420px] text-sm leading-7 text-fg-muted">
                Terbuka untuk diskusi proyek, kolaborasi, dan kesempatan belajar bersama.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
            <Reveal delay={0.08} y={18} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-[16px] border border-border bg-bg-elevated p-6 sm:p-7">
                <div>
                  <p className="meta-label mb-6 text-fg-subtle">About Me</p>
                  <h3 className="font-display text-[30px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[34px]">
                    Edwin Kurniawan Eka Julianda
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-fg-muted">
                    Mahasiswa Informatika Institut Teknologi Kalimantan Angkatan 2025 dengan NIM{" "}
                    <span className="text-fg">11251082</span>. Saat ini menjabat sebagai Staf BUMH HMIF ITK Kabinet SOURCE dan berdomisili di Balikpapan.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
                  {[
                    { k: "NIM", v: "11251082" },
                    { k: "Angkatan", v: "2025" },
                    { k: "Organisasi", v: "BUMH HMIF ITK" },
                    { k: "Domisili", v: "Balikpapan" },
                  ].map((item) => (
                    <div key={item.k} className="bg-bg px-4 py-3">
                      <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-fg-subtle">{item.k}</p>
                      <p className="mt-1.5 font-sans text-[12px] text-fg">{item.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14} y={18} className="h-full">
              <div className="flex h-full flex-col rounded-[16px] border border-border bg-bg-elevated p-6 sm:p-7">
                <div className="mb-6 flex items-end justify-between gap-4">
                  <p className="meta-label text-fg-subtle">Kontak</p>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-fg-subtle">03 channels</p>
                </div>
                <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={GITHUB_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-[12px] border border-border bg-bg p-4 transition-colors hover:border-border-strong sm:col-span-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle">GitHub</p>
                        <p className="mt-2 font-sans text-[15px] text-fg">@edwinkurniawan-ewq</p>
                      </div>
                      <GitHubIcon size={16} />
                    </div>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors group-hover:text-fg">
                      Buka profil ↗
                    </p>
                  </a>

                  <a
                    href={INSTAGRAM_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-[12px] border border-border bg-bg p-4 transition-colors hover:border-border-strong"
                  >
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle">Instagram</p>
                      <p className="mt-2 font-sans text-[15px] text-fg">@fang_sanz</p>
                    </div>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors group-hover:text-fg">
                      Buka profil ↗
                    </p>
                  </a>

                  <div className="flex flex-col justify-between rounded-[12px] border border-border bg-bg p-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle">WhatsApp</p>
                      <p className="mt-2 font-sans text-[15px] text-fg">+{WHATSAPP_NUMBER}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:text-fg"
                      >
                        Buka WhatsApp ↗
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyNumber}
                        className="rounded-[9999px] border border-border px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                        aria-label="Salin nomor WhatsApp"
                      >
                        {copiedNumber ? "Tersalin ✓" : "Salin nomor"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="w-full py-8">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-16">
          <div className="space-y-2">
            <p className="font-mono text-[11px] tracking-[0.14em] text-fg-muted">EDWIN KURNIAWAN EKA JULIANDA</p>
            <p className="font-mono text-[10px] tracking-[0.06em] text-fg-subtle">© 2026 · Built with Next.js · Deployed on Vercel</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:text-fg">
              GITHUB ↗
            </a>
            <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:text-fg">
              INSTAGRAM ↗
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:text-fg">
              WHATSAPP ↗
            </a>
            <span className="font-mono text-[10px] tracking-[0.08em] text-fg-subtle">ITK / 2025</span>
          </div>
        </div>
      </footer>

      {/* --------------------------- CASE STUDY MODAL ---------------------------- */}
      <AnimatePresence>
        {selectedProject ? (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={`Case study: ${selectedProject.title}`}>
            <motion.button
              className="absolute inset-0 bg-bg/72 backdrop-blur-md"
              aria-label="Tutup modal"
              onClick={closeProject}
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: EASE_EDITORIAL }}
            />
            <motion.div
              className="group relative z-10 flex max-h-[calc(100svh-1.5rem)] w-full max-w-[1180px] flex-col overflow-hidden rounded-[16px] border border-border bg-bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.985 }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
            >
              <ProjectThumbnailFrame project={selectedProject} />

              <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-4 sm:px-6">
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-fg-subtle">
                    <span className="text-fg-muted">CASE STUDY</span>
                    <span aria-hidden="true">/</span>
                    <span className="uppercase">{selectedProject.category}</span>
                    {selectedProject.statusBadge ? (
                      <>
                        <span aria-hidden="true">/</span>
                        <span className="rounded-[9999px] border border-border px-2 py-0.5 text-fg">{selectedProject.statusBadge}</span>
                      </>
                    ) : null}
                  </div>
                  <h3 className="font-display text-[28px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[36px]">{selectedProject.title}</h3>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden font-mono text-[10px] tracking-[0.06em] text-fg-subtle md:inline">ESC to close</span>
                  <button ref={closeModalRef} onClick={closeProject} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg" aria-label="Tutup modal">
                    <CloseIcon />
                  </button>
                </div>
              </div>

              <div className="min-h-0 overflow-auto p-5 sm:p-7">
                <div className="mb-8 border-b border-border pb-8">
                  <p className="meta-label mb-4 text-fg-subtle">Ringkasan Proyek</p>
                  <p className="max-w-[760px] text-[15px] leading-[1.9] text-fg">{selectedProject.description}</p>
                  <p className="mt-3 max-w-[760px] text-sm leading-7 text-fg-muted">{selectedProject.technicalHighlight}</p>
                  <div className="mt-6">
                    <p className="meta-label mb-3 text-fg-subtle">Tech Stack</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((t) => (
                        <span key={t} className="border border-border bg-bg px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-fg-muted">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
                  <div>
                    <p className="meta-label mb-4 text-fg-subtle">The Challenge</p>
                    <p className="text-[15px] leading-[1.9] text-fg-muted">{selectedProject.challenge}</p>
                  </div>
                  <div>
                    <p className="meta-label mb-4 text-fg-subtle">The Solution</p>
                    <p className="text-[15px] leading-[1.9] text-fg-muted">{selectedProject.solution}</p>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
                  <a
                    href={selectedProject.sourceRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-[9999px] bg-accent px-4 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
                  >
                    <GitHubIcon size={13} />
                    <span>Lihat Repository di GitHub</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                    >
                      <span>Buka Aplikasi Live</span>
                      <ArrowUpRight size={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* ------------------------ CERTIFICATE LIGHTBOX --------------------------- */}
      <AnimatePresence>
        {selectedCertificate ? (
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={selectedCertificate.title}>
            <motion.button
              className="absolute inset-0 bg-bg/78 backdrop-blur-sm"
              aria-label="Tutup lightbox sertifikat"
              onClick={closeCertificate}
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE_EDITORIAL }}
            />
            <motion.div
              className="relative z-10 flex max-h-[calc(100vh-2rem)] w-full max-w-[1120px] flex-col overflow-y-auto rounded-[16px] border border-border bg-bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 28 }}
            >
              <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="meta-label mb-2 text-fg-subtle">Certificate Viewer</p>
                  <h3 className="font-display text-[24px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[30px]">
                    {selectedCertificate.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] tracking-[0.06em] text-fg-muted">
                    <span>{selectedCertificate.issuer}</span>
                    <span className="text-fg-subtle" aria-hidden="true">/</span>
                    <span>{selectedCertificate.date}</span>
                  </div>
                </div>
                <button
                  ref={closeCertRef}
                  onClick={closeCertificate}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                  aria-label="Tutup lightbox sertifikat"
                >
                  <CloseIcon />
                </button>
              </div>

              <div className="flex shrink-0 items-center justify-center bg-bg-muted/40 p-4 sm:p-6">
                {/* eslint-disable-next-line @next/next/no-img-element -- Sertifikat statis lokal ditampilkan penuh di lightbox */}
                <img
                  src={selectedCertificate.imageUrl}
                  alt={`Sertifikat ${selectedCertificate.title}`}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />
              </div>

              <div className="border-t border-border px-5 py-4 sm:px-6">
                <p className="meta-label mb-2 text-fg-subtle">Keterangan</p>
                <p className="text-sm leading-6 text-fg-muted sm:text-[15px]">{selectedCertificate.summary}</p>
                <p className="meta-label mb-2.5 mt-4 text-fg-subtle">Skill</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCertificate.skills.map((skill) => (
                    <span key={skill} className="rounded-[9999px] border border-border bg-bg px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-fg">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 sm:px-6">
                <p className="font-mono text-[10px] tracking-[0.08em] text-fg-subtle">Esc / klik luar untuk menutup</p>
                <a
                  href={selectedCertificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[9999px] bg-accent px-4 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
                >
                  <span>Verifikasi Kredensial Dicoding</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* ----------------------------- HELP MODAL -------------------------------- */}
      <AnimatePresence>
        {showHelp ? (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
            <motion.button
              className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
              aria-label="Tutup bantuan"
              onClick={() => setShowHelp(false)}
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25, ease: EASE_EDITORIAL }}
            />
            <motion.div
              className="relative z-10 w-full max-w-[520px] rounded-[16px] border border-border bg-bg-elevated p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 28 }}
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="meta-label mb-2 text-fg-subtle">Keyboard Nav</p>
                  <h3 className="font-display text-[28px] leading-none tracking-[-0.02em] text-fg">Shortcuts</h3>
                </div>
                <button ref={closeHelpRef} onClick={() => setShowHelp(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted hover:border-border-strong hover:text-fg" aria-label="Tutup">
                  <CloseIcon />
                </button>
              </div>
              <div className="space-y-0 border-t border-border">
                {[
                  ["Tab / Shift+Tab", "Pindah fokus antar elemen interaktif"],
                  ["Enter / Space", "Aktifkan tombol, link, atau kartu"],
                  ["← / →", "Pindah antar kartu proyek (saat fokus di kartu)"],
                  ["Alt + 1..6", "Lompat ke section (Home, Work, Stack, Expertise, Credentials, Milestones)"],
                  ["?", "Buka / tutup bantuan shortcut"],
                  ["Esc", "Tutup modal / bantuan"],
                ].map(([key, desc]) => (
                  <div key={key} className="grid grid-cols-[140px_1fr] gap-4 border-b border-border py-3 text-sm">
                    <span className="font-mono text-[11px] tracking-[0.04em] text-fg">{key}</span>
                    <span className="text-fg-muted">{desc}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
