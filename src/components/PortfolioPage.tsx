"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Terminal,
  X,
} from "lucide-react";

function GitHubIcon({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  sourceRepoUrl: string;
  demoUrl: string;
  demoLabel: string;
};

const PROJECTS: Project[] = [
  {
    id: "wowit-os",
    title: "Wowit OS",
    description:
      "Mini OS berbasis C yang diuji di QEMU. Fitur: Round Robin scheduling, mutex synchronization, dan modul kas.",
    techStack: ["C", "QEMU", "OS", "Systems"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/mini-os",
    demoUrl: "/demos/wowit-os.html",
    demoLabel: "Terminal interaktif: help, sched, mutex, kas",
  },
  {
    id: "nqueens-visual-novel",
    title: "N-Queens Visual Novel",
    description:
      "Game visual novel (Pygame) untuk membandingkan algoritma local search: Hill Climbing, Min-Conflicts, dan DFS pada problem N-Queens.",
    techStack: ["Python", "Pygame", "AI", "Local Search"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Tugas-besar-PKA_B1",
    demoUrl: "/demos/nqueens.html",
    demoLabel: "Solver papan 4x4 / 8x8 (Min-Conflicts & Hill Climbing)",
  },
  {
    id: "kernel-chaos",
    title: "Kernel Chaos",
    description:
      "Web card game bertema Sistem Operasi dengan random environment events (Round Robin, Priority Scheduling, Memory Leak) dan kartu aksi.",
    techStack: ["Web", "Game", "OS Concept", "JavaScript"],
    sourceRepoUrl: "https://github.com/asyraf-kylin/kernelchaos",
    demoUrl: "/demos/kernel-chaos.html",
    demoLabel: "Simulator event OS acak + kartu aksi",
  },
  {
    id: "hashmap-nim-dictionary",
    title: "HashMap NIM Dictionary",
    description:
      "Aplikasi kamus berbasis struktur data HashMap di C++ dengan pencarian cepat dan visualisasi index bucket.",
    techStack: ["C++", "Data Structure", "HashMap"],
    sourceRepoUrl: "https://github.com/edwinkurniawan-ewq/Strukdat-kel-1",
    demoUrl: "/demos/hashmap-nim.html",
    demoLabel: "Lookup key-value & visualisasi bucket HashMap",
  },
];

const CERTIFICATIONS = [
  {
    title: "Belajar Membuat Aplikasi Android untuk Pemula",
    issuer: "Dicoding Indonesia",
    year: "2026-06",
    note: "Android / Kotlin fundamentals",
  },
  {
    title: "Memulai Pemrograman dengan Kotlin",
    issuer: "Dicoding Indonesia",
    year: "2026",
    note: "Kotlin language basics",
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    year: "2026",
    note: "ML fundamentals",
  },
  {
    title: "Spec-Driven Development with Kiro",
    issuer: "Dicoding / AWS AI Academy",
    year: "2026",
    note: "Spec-driven workflow",
  },
];

const TECH_GROUPS = [
  { label: "Systems", items: ["C", "C++"] },
  { label: "Scripting", items: ["Python"] },
  { label: "Mobile", items: ["Java", "Kotlin"] },
  { label: "Web", items: ["TypeScript", "Next.js", "Tailwind CSS"] },
  { label: "Tools", items: ["QEMU", "MySQL", "Git"] },
];

function SectionLabel({ code, label }: { code: string; label: string }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="font-mono text-[11px] tracking-[0.16em] text-accent">{code}</span>
      <span className="h-px w-8 bg-border" aria-hidden="true" />
      <span className="font-mono text-[11px] tracking-[0.16em] text-muted">{label}</span>
    </div>
  );
}

function DemoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Demo: ${project.title}`}
    >
      <button
        className="absolute inset-0 bg-[#09090b]/85 backdrop-blur-[2px]"
        aria-label="Tutup demo"
        onClick={onClose}
        tabIndex={-1}
      />
      <div className="relative z-10 flex w-full max-w-[1120px] flex-col border border-border bg-surface shadow-[0_0_0_1px_rgba(245,158,11,0.08)]">
        <div className="flex items-start justify-between gap-4 border-b border-border bg-[#0e0e11] px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-muted-2">
              <span className="text-accent">LIVE_DEMO</span>
              <span>/</span>
              <span className="truncate">{project.id.toUpperCase()}</span>
            </div>
            <h3 className="font-heading text-base font-semibold tracking-tight text-text sm:text-lg">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-muted">{project.demoLabel}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 items-center gap-2 border border-border px-3 font-mono text-[10px] tracking-[0.12em] text-muted transition-colors hover:border-border-strong hover:text-text sm:inline-flex"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>OPEN_TAB</span>
            </a>
            <button
              ref={closeRef}
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center border border-border text-muted transition-colors hover:border-border-strong hover:text-text"
              aria-label="Tutup modal demo"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="bg-[#0a0a0b] p-2 sm:p-3">
          <div className="relative border border-border bg-bg">
            <iframe
              src={project.demoUrl}
              title={`Demo interaktif ${project.title}`}
              className="block h-[62vh] min-h-[420px] w-full bg-bg sm:h-[68vh]"
              sandbox="allow-scripts allow-forms allow-popups"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-2.5 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.08em] text-muted-2">
            Berjalan lokal di browser. Tanpa instalasi.
          </p>
          <a
            href={project.sourceRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-accent"
          >
            <span>SOURCE_CODE</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function PortfolioPage() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeDemo, setActiveDemo] = useState<Project | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-project-card]");
    const amount = card ? card.offsetWidth + 16 : 360;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_.7fr] lg:items-end lg:gap-16">
          <div>
            <p className="mb-5 font-mono text-[11px] tracking-[0.18em] text-muted-2">
              <span className="text-accent">{"//"}</span> PORTFOLIO / 2025
            </p>
            <h1 className="font-heading text-[34px] font-bold leading-[1.08] tracking-tight text-text sm:text-[44px] md:text-[54px]">
              Edwin Kurniawan
              <br />
              <span className="text-muted">Eka Julianda.</span>
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.1em] text-muted">
              <span className="text-accent">@edwinkurniawan-ewq</span>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span>INFORMATIKA — ITK</span>
              <span className="text-border-strong" aria-hidden="true">/</span>
              <span>ANGKATAN 2025</span>
            </div>
            <p className="mt-8 max-w-[58ch] text-[15px] leading-7 text-muted">
              Mahasiswa Informatika Institut Teknologi Kalimantan. Fokus pada{" "}
              <span className="text-text">Systems Programming</span>,{" "}
              <span className="text-text">Game Development</span>, &amp;{" "}
              <span className="text-text">Web Engineering</span>.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-3 bg-accent px-5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#09090b] transition-colors hover:bg-accent-soft"
              >
                <span>LIHAT_PROYEK</span>
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="https://github.com/edwinkurniawan-ewq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-3 border border-border bg-transparent px-5 font-mono text-[11px] tracking-[0.14em] text-text transition-colors hover:border-border-strong hover:bg-surface"
              >
                <GitHubIcon size={14} />
                <span>GITHUB</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-[420px] grid-cols-3 gap-px border border-border bg-border">
              {[
                { k: "FOKUS", v: "Systems / Web" },
                { k: "BASE", v: "Kalimantan" },
                { k: "STATUS", v: "Open to learn" },
              ].map((s) => (
                <div key={s.k} className="bg-bg px-4 py-3">
                  <p className="font-mono text-[9px] tracking-[0.14em] text-muted-2">{s.k}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-text">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]">
              <div className="absolute -left-3 -top-3 font-mono text-[10px] tracking-[0.14em] text-muted-2" aria-hidden="true">
                [ FIG_01 ]
              </div>
              <div className="relative border border-border bg-surface p-2">
                <div className="absolute left-0 top-0 h-3 w-3 border-l border-t border-accent" aria-hidden="true" />
                <div className="absolute right-0 top-0 h-3 w-3 border-r border-t border-accent" aria-hidden="true" />
                <div className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-accent" aria-hidden="true" />
                <div className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-accent" aria-hidden="true" />
                <div className="relative aspect-[4/5] overflow-hidden border border-border bg-[#0d0d10]">
                  <Image
                    src="/profile.jpg"
                    alt="Foto profil Edwin Kurniawan Eka Julianda"
                    fill
                    sizes="(max-width: 1024px) 340px, 380px"
                    className="object-cover grayscale contrast-[1.05] brightness-[0.92]"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 border-t border-border/80 bg-bg/70 px-3 py-2 backdrop-blur-sm">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-muted">
                      <span className="text-accent">ID</span> EK-2025-ITK
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-3 font-mono text-[10px] leading-5 tracking-[0.08em] text-muted-2">
                /public/profile.jpg — ganti file ini dengan foto profil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20">
          <div className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel code="01" label="SELECTED_PROJECTS" />
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                Proyek &amp; demo langsung.
              </h2>
              <p className="mt-3 max-w-[60ch] text-sm leading-6 text-muted">
                Scroll horizontal untuk melihat semua. Tiap proyek punya demo yang bisa dicoba langsung di browser.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Geser proyek ke kiri"
                className="inline-flex h-10 w-10 items-center justify-center border border-border bg-transparent text-muted transition-colors hover:border-border-strong hover:text-text disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Geser proyek ke kanan"
                className="inline-flex h-10 w-10 items-center justify-center border border-border bg-transparent text-muted transition-colors hover:border-border-strong hover:text-text disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={scrollerRef}
            className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6"
            tabIndex={0}
            aria-label="Daftar proyek, scroll horizontal"
          >
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                data-project-card
                className="group flex w-[86%] shrink-0 snap-start flex-col border border-border bg-surface p-5 transition-colors hover:border-border-strong sm:w-[420px] md:p-6"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted-2">
                    PRJ_{String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {project.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="border border-border bg-bg px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-5 border border-border bg-[#0d0d10] px-4 py-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-border bg-surface text-accent">
                      <Terminal size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-mono text-[11px] tracking-[0.06em] text-text">
                        {project.sourceRepoUrl.replace("https://github.com/", "")}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-muted-2">
                        {project.techStack.join(" · ")}
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="font-heading text-xl font-semibold tracking-tight text-text">
                  {project.title}
                </h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveDemo(project)}
                    className="inline-flex h-10 items-center gap-2 bg-accent px-4 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#09090b] transition-colors hover:bg-accent-soft"
                  >
                    <Play size={13} aria-hidden="true" />
                    <span>COBA_DEMO</span>
                  </button>
                  <a
                    href={project.sourceRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 border border-border px-4 font-mono text-[10px] tracking-[0.14em] text-muted transition-colors hover:border-border-strong hover:text-text"
                  >
                    <span>REPO</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}

            <div className="flex w-[72%] shrink-0 snap-start flex-col justify-center border border-dashed border-border bg-transparent p-6 sm:w-[320px]">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted-2">NEXT_SLOT</p>
              <p className="mt-3 font-heading text-lg font-semibold text-muted">Proyek berikutnya.</p>
              <p className="mt-2 text-sm leading-6 text-muted-2">
                Slot ini siap diisi saat ada proyek baru. Struktur kartu dibuat agar mudah ditambah.
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.1em] text-muted-2">
            <span className="text-accent">{String(PROJECTS.length).padStart(2, "0")}</span>
            <span>/</span>
            <span>PROJECTS_LOADED</span>
            <span className="hidden sm:inline">—</span>
            <span className="hidden sm:inline">SCROLL / DRAG HORIZONTAL</span>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="scroll-mt-20 border-b border-border">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20">
          <SectionLabel code="02" label="CERTIFICATIONS" />
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              Sertifikasi.
            </h2>
            <p className="max-w-[52ch] text-sm leading-6 text-muted">
              Rekam jejak pembelajaran terverifikasi dari Dicoding / AWS AI Academy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
            {CERTIFICATIONS.map((cert, i) => (
              <div key={cert.title} className="bg-surface p-5 sm:p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-accent">
                    CERT_{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-muted-2">
                    {cert.year}
                  </span>
                </div>
                <h3 className="font-heading text-base font-semibold leading-6 text-text">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-4 font-mono text-[10px] tracking-[0.08em] text-muted-2">
                  {cert.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20">
          <SectionLabel code="03" label="ABOUT_&_STACK" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                Membangun dari level rendah ke antarmuka.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-muted">
                <p>
                  Saya <span className="text-text">Edwin Kurniawan Eka Julianda</span>, mahasiswa
                  Informatika Institut Teknologi Kalimantan (ITK) angkatan 2025. Saya tertarik
                  memahami bagaimana software bekerja dari fondasi: memori, proses, dan struktur data.
                </p>
                <p>
                  Di kampus, saya aktif sebagai{" "}
                  <span className="text-text">Staf BUMH HMIF ITK Kabinet SOURCE</span>. Di luar itu,
                  saya mengerjakan proyek yang melatih sisi systems (OS berbasis C, HashMap di C++),
                  game (N-Queens visual novel), dan aplikasi web.
                </p>
                <p>
                  Portofolio ini dirancang supaya proyek bisa dicoba langsung di browser tanpa setup
                  lokal — cukup buka, jalankan demo, lalu lihat source code kalau tertarik.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <a
                  href="https://github.com/edwinkurniawan-ewq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted transition-colors hover:text-accent"
                >
                  <GitHubIcon size={14} />
                  <span>github.com/edwinkurniawan-ewq</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div>
              <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-muted-2">
                TECH_STACK / TOOLBOX
              </p>
              <div className="space-y-0 border border-border">
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.label}
                    className="grid grid-cols-[110px_1fr] gap-4 border-b border-border px-4 py-4 last:border-b-0 sm:grid-cols-[140px_1fr]"
                  >
                    <p className="font-mono text-[10px] tracking-[0.12em] text-muted-2">
                      {group.label.toUpperCase()}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-mono text-[11px] tracking-[0.02em] text-text"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border border-border bg-surface px-4 py-4">
                <p className="font-mono text-[10px] tracking-[0.14em] text-muted-2">CURRENT_FOCUS</p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Memperdalam systems programming, algoritma, dan membangun aplikasi web yang rapi &amp; fungsional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {activeDemo ? <DemoModal project={activeDemo} onClose={() => setActiveDemo(null)} /> : null}
    </>
  );
}

