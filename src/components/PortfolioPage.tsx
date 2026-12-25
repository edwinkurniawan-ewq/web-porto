"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { PROJECTS_DATA } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/project";

type Theme = "dark" | "light";
type SectionId = "home" | "work" | "stack" | "expertise" | "credentials" | "milestones";
type CaseStudyTab = "demo" | "case";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Tech Stack" },
  { id: "expertise", label: "Expertise" },
  { id: "credentials", label: "Credentials" },
  { id: "milestones", label: "Milestones" },
];

const CATEGORIES: Array<"All" | ProjectCategory> = ["All", "Systems & OS", "AI & Game Dev", "Web & Full-Stack"];

const TECH_ITEMS = [
  { name: "C", group: "Systems" },
  { name: "C++", group: "Systems" },
  { name: "Python", group: "Scripting" },
  { name: "JavaScript", group: "Web" },
  { name: "TypeScript", group: "Web" },
  { name: "Next.js", group: "Web" },
  { name: "Tailwind CSS", group: "Web" },
  { name: "QEMU", group: "Tools" },
  { name: "Pygame", group: "Tools" },
  { name: "Git", group: "Tools" },
];

const EXPERTISE = [
  { num: "01", title: "Systems Programming", description: "Membangun fondasi dari level rendah: manajemen proses, memori, dan struktur data dengan C/C++." },
  { num: "02", title: "Algorithmic Thinking", description: "Menerjemahkan masalah ke algoritma yang bisa dijelaskan, diuji, dan divisualisasikan dengan jelas." },
  { num: "03", title: "Web Engineering", description: "Merakit antarmuka web yang rapi, cepat, dan fungsional dengan TypeScript dan Next.js." },
  { num: "04", title: "Learning in Public", description: "Mengubah proyek kuliah dan eksperimen menjadi artefak yang bisa dicoba, dibaca, dan dievaluasi." },
];

const CERTIFICATIONS = [
  { title: "Belajar Membuat Aplikasi Android untuk Pemula", issuer: "Dicoding Indonesia", year: "2026" },
  { title: "Memulai Pemrograman dengan Kotlin", issuer: "Dicoding Indonesia", year: "2026" },
  { title: "Belajar Machine Learning untuk Pemula", issuer: "Dicoding Indonesia", year: "2026" },
  { title: "Spec-Driven Development with Kiro", issuer: "Dicoding / AWS AI Academy", year: "2026" },
];

const MILESTONES = [
  { label: "2025", title: "Mulai Studi Informatika ITK", detail: "Angkatan 2025, Balikpapan." },
  { label: "2025", title: "Staf BUMH HMIF ITK Kabinet SOURCE", detail: "Kontribusi pada kegiatan dan operasional himpunan." },
  { label: "2026", title: "Sertifikasi Dicoding & AWS AI Academy", detail: "Android, Kotlin, ML fundamentals, dan spec-driven workflow." },
  { label: "2026", title: "Membangun Proyek & Demo Publik", detail: "Systems, AI/game dev, dan web — bisa dicoba langsung di browser." },
];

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

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return reduced;
}

function AsciiBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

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
    let drops: number[] = [];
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
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * rows));
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
    };

    const draw = () => {
      const style = getComputedStyle(document.documentElement);
      const fg = style.getPropertyValue("--color-fg").trim() || "#f5f5f4";
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fg;
      ctx.globalAlpha = 0.14;
      for (let i = 0; i < cols; i++) {
        const y = drops[i];
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, y * fontSize);
        if (y * fontSize > height && Math.random() > 0.975) drops[i] = 0;
        else drops[i] = y + 1;
      }
      ctx.globalAlpha = 1;
      timeoutId = window.setTimeout(() => {
        raf = window.requestAnimationFrame(draw);
      }, 70);
    };

    resize();
    if (reduced) {
      const style = getComputedStyle(document.documentElement);
      const fg = style.getPropertyValue("--color-fg").trim() || "#f5f5f4";
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fg;
      ctx.globalAlpha = 0.1;
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.84) {
            ctx.fillText(chars[Math.floor(Math.random() * chars.length)], c * fontSize, r * fontSize);
          }
        }
      }
      ctx.globalAlpha = 1;
    } else {
      raf = window.requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timeoutId);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />;
}

export function PortfolioPage() {
  const mounted = useIsMounted();
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [activeTech, setActiveTech] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [caseTab, setCaseTab] = useState<CaseStudyTab>("demo");
  const [showHelp, setShowHelp] = useState(false);
  const [portraitColor, setPortraitColor] = useState(false);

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
  const closeHelpRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const displayTheme: Theme = mounted
    ? (document.documentElement.dataset.theme === "light" ? "light" : "dark")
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

  const toggleTheme = useCallback(() => {
    const current = (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme;
    applyTheme(current === "dark" ? "light" : "dark");
  }, [applyTheme]);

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

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }, [reducedMotion]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setCaseTab("demo");
  }, []);

  const closeProject = useCallback(() => setSelectedProject(null), []);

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
    if (showHelp) closeHelpRef.current?.focus();
  }, [showHelp]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedProject) {
          setSelectedProject(null);
          return;
        }
        if (showHelp) {
          setShowHelp(false);
          return;
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, showHelp]);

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

      if (!selectedProject && !showHelp && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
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
  }, [filteredProjects.length, scrollToSection, selectedProject, showHelp]);

  const navPillClass = (id: SectionId) =>
    `relative rounded-[9999px] px-3 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors duration-200 ${
      activeSection === id ? "text-fg" : "text-fg-muted hover:text-fg"
    }`;

  return (
    <div className="relative min-h-full bg-bg text-fg">
      <header className="pointer-events-none fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[980px] -translate-x-1/2 sm:top-6">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto flex items-center justify-between gap-2 rounded-[9999px] border border-border bg-bg-elevated/92 px-2 py-2 shadow-[0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-md sm:px-3"
        >
          <button
            onClick={() => scrollToSection("home")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-bg font-mono text-[10px] tracking-[0.08em] text-fg transition-colors hover:border-border-strong"
            aria-label="Ke Home"
          >
            EK
          </button>

          <ul className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={navPillClass(item.id)}
                  aria-current={activeSection === item.id ? "true" : undefined}
                >
                  {item.label}
                  {activeSection === item.id ? (
                    <span className="absolute bottom-1 left-3 right-3 h-px bg-fg/70" aria-hidden="true" />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar md:hidden">
            {NAV_ITEMS.filter((n) => ["home", "work", "stack", "credentials"].includes(n.id)).map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)} className={navPillClass(item.id)}>
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              onClick={toggleTheme}
              className="inline-flex h-9 items-center rounded-[9999px] border border-border px-3 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              aria-label={displayTheme === "dark" ? "Ganti ke light mode" : "Ganti ke dark mode"}
              aria-pressed={displayTheme === "light"}
              title="Toggle theme"
            >
              {mounted ? (displayTheme === "dark" ? "LIGHT" : "DARK") : "THEME"}
            </button>
            <a
              href="https://github.com/edwinkurniawan-ewq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-[9999px] bg-accent px-3.5 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px sm:px-4"
            >
              <span>Say hi</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 rounded-[9999px] border border-border bg-bg-elevated/85 px-3 py-2 font-mono text-[10px] tracking-[0.1em] text-fg-muted backdrop-blur-sm transition-colors hover:border-border-strong hover:text-fg sm:inline-flex"
        aria-label="Buka bantuan navigasi keyboard"
        title="Keyboard shortcuts"
      >
        <span className="text-fg-subtle">Keyboard Nav:</span>
        <span className="text-fg">Tab</span>
        <span className="text-fg-subtle">/</span>
        <span className="text-fg">?</span>
      </button>

      <section
        id="home"
        ref={(el) => { sectionRefs.current.home = el; }}
        className="relative flex min-h-[100svh] items-end overflow-hidden border-b border-border pt-28 sm:pt-32"
      >
        <AsciiBackdrop />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_30%,transparent_0%,var(--color-bg)_100%)]" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-5 pb-14 sm:px-6 sm:pb-20 lg:grid-cols-[1.1fr_.72fr] lg:items-end lg:gap-16">
          <div>
            <p className="meta-label mb-6 flex items-center gap-3 text-fg-muted">
              <span className="inline-block h-px w-8 bg-border-strong" aria-hidden="true" />
              <span>Portfolio / 2026</span>
            </p>
            <h1 className="font-display text-[46px] leading-[0.92] tracking-[-0.03em] text-fg sm:text-[60px] md:text-[76px]">
              Edwin Kurniawan
              <br />
              <span className="italic text-fg-muted">Eka Julianda.</span>
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-fg-muted">
              <span className="text-fg">@edwinkurniawan-ewq</span>
              <span className="text-fg-subtle" aria-hidden="true">/</span>
              <span>Informatika ITK Angkatan 2025</span>
              <span className="text-fg-subtle" aria-hidden="true">/</span>
              <span>Balikpapan</span>
            </div>
            <p className="mt-8 max-w-[560px] font-sans text-[15px] leading-[1.85] text-fg-muted sm:text-base">
              Mahasiswa Informatika yang suka membangun dari fondasi: <span className="text-fg">systems programming</span>, <span className="text-fg">game/algorithm</span>, dan <span className="text-fg">web engineering</span>. Di sini kamu bisa coba demo proyek langsung.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection("work")}
                className="group inline-flex h-11 items-center gap-3 rounded-[9999px] bg-accent px-6 font-mono text-[11px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
              >
                <span>Lihat studi kasus</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </button>
              <a
                href="https://github.com/edwinkurniawan-ewq"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-3 rounded-[9999px] border border-border px-6 font-mono text-[11px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
              >
                <GitHubIcon size={14} />
                <span>GitHub</span>
              </a>
            </div>
            <div className="mt-14 grid max-w-[460px] grid-cols-3 gap-px border border-border bg-border">
              {[
                { k: "Fokus", v: "Systems / Web" },
                { k: "Base", v: "Balikpapan" },
                { k: "Status", v: "Open to learn" },
              ].map((s) => (
                <div key={s.k} className="bg-bg px-4 py-3">
                  <p className="font-mono text-[9px] tracking-[0.14em] uppercase text-fg-subtle">{s.k}</p>
                  <p className="mt-1.5 font-sans text-[12px] text-fg">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
              <p className="meta-label mb-3 text-fg-subtle">[ Fig. 01 — Portrait ]</p>
              <button
                type="button"
                onClick={() => setPortraitColor((v) => !v)}
                className="group relative block w-full overflow-hidden rounded-[16px] border border-border bg-bg-elevated p-2 text-left transition-colors duration-300 hover:border-border-strong"
                aria-pressed={portraitColor}
                aria-label={portraitColor ? "Tampilkan foto grayscale" : "Tampilkan foto berwarna"}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-bg-muted">
                  <Image
                    src="/profile.jpg"
                    alt="Foto profil Edwin Kurniawan Eka Julianda"
                    fill
                    sizes="(max-width: 1024px) 340px, 380px"
                    className={`object-cover transition-all duration-700 ease-out group-hover:scale-[1.01] ${portraitColor ? "grayscale-0" : "grayscale"} group-hover:grayscale-0`}
                    style={{ filter: portraitColor ? "grayscale(0%) contrast(1.02)" : undefined }}
                    priority
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/55 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 border-t border-border/70 bg-bg/55 px-4 py-3 backdrop-blur-sm">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">ID_EK-2025-ITK</p>
                      <p className="mt-1 font-sans text-[12px] text-fg">Edwin Kurniawan</p>
                    </div>
                    <p className="font-mono text-[9px] tracking-[0.1em] text-fg-subtle">{portraitColor ? "COLOR" : "GRAPHITE"}</p>
                  </div>
                </div>
              </button>
              <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-fg-subtle">
                Hover / klik untuk toggle warna. Foto: <span className="text-fg-muted">/profile.jpg</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" ref={(el) => { sectionRefs.current.work = el; }} className="scroll-mt-28 border-b border-border px-5 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                <span className="text-fg">01</span>
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Featured Studies</span>
              </p>
              <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                Proyek yang bisa <span className="italic text-fg-muted">dicoba langsung.</span>
              </h2>
              <p className="mt-4 max-w-[620px] text-sm leading-7 text-fg-muted sm:text-[15px]">
                Bukan sekadar screenshot. Pilih proyek, buka case study, lalu jalankan demonya di browser.
              </p>
            </div>
            <p className="meta-label text-fg-subtle">
              <span className="text-fg">{String(filteredProjects.length).padStart(2, "0")}</span> / {String(PROJECTS_DATA.length).padStart(2, "0")} shown
            </p>
          </div>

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

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <article
                key={project.id}
                className="group relative flex min-h-[280px] flex-col justify-between rounded-[16px] border border-border bg-bg-elevated p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong sm:p-6"
              >
                <div>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-[9999px] border border-border px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] uppercase text-fg-muted">
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.08em] text-fg-subtle">
                      {project.techStack.slice(0, 2).join(" · ")}
                    </span>
                  </div>

                  <h3 className="font-display text-[28px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[32px]">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-sm leading-7 text-fg-muted">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((t) => (
                      <span key={t} className="border border-border bg-bg px-2 py-1 font-mono text-[9px] tracking-[0.06em] text-fg-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-border pt-5">
                  <button
                    ref={(el) => { projectCardRefs.current[index] = el; }}
                    onClick={() => openProject(project)}
                    className="inline-flex h-10 items-center gap-2 rounded-[9999px] bg-accent px-4 font-mono text-[10px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
                    aria-label={`Buka case study ${project.title}`}
                  >
                    <span>Inspect / Live Demo</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                  <a
                    href={project.sourceRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
                  >
                    <span>Source</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 font-mono text-[10px] tracking-[0.06em] text-fg-subtle">
            Tip: fokus kartu proyek lalu pakai <span className="text-fg-muted">← →</span> untuk pindah kartu. Tekan <span className="text-fg-muted">?</span> untuk bantuan keyboard.
          </p>
        </div>
      </section>

      <section id="stack" ref={(el) => { sectionRefs.current.stack = el; }} className="scroll-mt-28 border-b border-border px-5 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                <span className="text-fg">02</span>
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Tech Stack</span>
              </p>
              <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                Alat yang saya <span className="italic text-fg-muted">pakai.</span>
              </h2>
              <p className="mt-4 max-w-[440px] text-sm leading-7 text-fg-muted">
                Dipilih karena kebutuhan proyek: dari low-level systems sampai antarmuka web yang rapi.
              </p>

              <div className="mt-8 flex flex-wrap gap-2" aria-label="Filter teknologi">
                {["All", "Systems", "Scripting", "Web", "Tools"].map((group) => {
                  const active = activeTech === group;
                  return (
                    <button
                      key={group}
                      onClick={() => setActiveTech(group)}
                      aria-pressed={active}
                      className={`rounded-[9999px] border px-3.5 py-2 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                        active
                          ? "border-accent bg-accent text-accent-fg"
                          : "border-border text-fg-muted hover:border-border-strong hover:text-fg"
                      }`}
                    >
                      {group}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {TECH_ITEMS.filter((t) => activeTech === "All" || t.group === activeTech).map((t) => (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-2 rounded-[9999px] border border-border bg-bg-elevated px-4 py-2.5 font-mono text-[11px] tracking-[0.02em] text-fg"
                  >
                    <span className="h-1 w-1 rounded-full bg-fg-muted" aria-hidden="true" />
                    {t.name}
                  </span>
                ))}
              </div>
              <p className="mt-8 font-mono text-[10px] tracking-[0.06em] text-fg-subtle">
                {activeTech === "All" ? "Menampilkan semua stack." : `Filter: ${activeTech}.`} Klik filter untuk menyorot kelompok.
              </p>
            </div>

            <div id="expertise" ref={(el) => { sectionRefs.current.expertise = el; }} className="scroll-mt-28">
              <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Expertise</span>
              </p>
              <div className="border-t border-border">
                {EXPERTISE.map((item) => (
                  <div
                    key={item.num}
                    className="grid grid-cols-[52px_1fr] gap-4 border-b border-border py-5 transition-colors duration-200 hover:bg-bg-muted/40 sm:grid-cols-[64px_minmax(180px,0.9fr)_1fr] sm:items-start sm:gap-6 sm:py-6"
                  >
                    <span className="font-mono text-[11px] tracking-[0.12em] text-fg-subtle">{item.num}</span>
                    <h3 className="font-display text-[24px] italic leading-[1.15] tracking-[-0.01em] text-fg sm:text-[28px]">
                      {item.title}
                    </h3>
                    <p className="col-span-2 text-sm leading-7 text-fg-muted sm:col-span-1 sm:pt-1">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" ref={(el) => { sectionRefs.current.credentials = el; }} className="scroll-mt-28 border-b border-border px-5 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-10">
            <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
              <span className="text-fg">03</span>
              <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
              <span>Education &amp; Credentials</span>
            </p>
            <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
              Latar belakang &amp; <span className="italic text-fg-muted">bukti belajar.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[.85fr_1.15fr]">
            <div className="rounded-[16px] border border-border bg-bg-elevated p-6 sm:p-7">
              <p className="meta-label mb-6 text-fg-subtle">Education / Role</p>
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">2025 — Sekarang</p>
                  <h3 className="mt-2 font-display text-[28px] leading-[1.15] tracking-[-0.01em] text-fg">S1 Informatika ITK</h3>
                  <p className="mt-2 text-sm leading-7 text-fg-muted">Institut Teknologi Kalimantan, Angkatan 2025. Balikpapan, Kalimantan Timur.</p>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">Organisasi</p>
                  <h3 className="mt-2 font-display text-[24px] leading-[1.2] tracking-[-0.01em] text-fg">Staf BUMH HMIF ITK</h3>
                  <p className="mt-1 font-sans text-sm text-fg-muted">Kabinet SOURCE</p>
                  <p className="mt-3 text-sm leading-7 text-fg-muted">Berkontribusi pada kegiatan dan operasional himpunan mahasiswa Informatika ITK.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[16px] border border-border bg-bg-elevated p-6 sm:p-7">
              <div className="mb-6 flex items-end justify-between gap-4">
                <p className="meta-label text-fg-subtle">Dicoding Credentials</p>
                <p className="font-mono text-[10px] tracking-[0.08em] text-fg-subtle">{CERTIFICATIONS.length} items</p>
              </div>
              <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
                {CERTIFICATIONS.map((cert, i) => (
                  <div key={cert.title} className="bg-bg-elevated p-4 sm:p-5">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-fg-subtle">CRED_{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-mono text-[10px] tracking-[0.08em] text-fg-muted">{cert.year}</span>
                    </div>
                    <h3 className="font-sans text-[14px] font-medium leading-6 text-fg">{cert.title}</h3>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-fg-muted">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="milestones" ref={(el) => { sectionRefs.current.milestones = el; }} className="scroll-mt-28 relative overflow-hidden px-5 py-16 sm:px-6 sm:py-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 mx-auto max-w-[1200px]">
            {[
              { left: "8%", delay: "0s", duration: "7s" },
              { left: "22%", delay: "1.4s", duration: "8s" },
              { left: "41%", delay: "0.6s", duration: "6.5s" },
              { left: "58%", delay: "2.2s", duration: "7.5s" },
              { left: "73%", delay: "1s", duration: "9s" },
              { left: "88%", delay: "2.8s", duration: "7.2s" },
            ].map((p, i) => (
              <span
                key={i}
                className="particle-line"
                style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
              />
            ))}
          </div>
          <div className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-border to-transparent opacity-60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="meta-label mb-4 flex items-center gap-3 text-fg-muted">
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Events &amp; Milestones</span>
              </p>
              <h2 className="font-display text-[34px] leading-[1.05] tracking-[-0.02em] text-fg sm:text-[48px]">
                Perjalanan yang <span className="italic text-fg-muted">sedang berjalan.</span>
              </h2>
            </div>
            <p className="max-w-[420px] text-sm leading-7 text-fg-muted">
              Beberapa titik penting selama kuliah dan proses belajar membangun.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MILESTONES.map((m, i) => (
              <div key={`${m.label}-${m.title}`} className="rounded-[16px] border border-border bg-bg-elevated/80 p-5 backdrop-blur-[2px] sm:p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-fg-muted">{m.label}</span>
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.1em] text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-[24px] leading-[1.2] tracking-[-0.01em] text-fg">{m.title}</h3>
                <p className="mt-2 text-sm leading-7 text-fg-muted">{m.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-[28px] italic tracking-[-0.01em] text-fg sm:text-[34px]">Punya ide atau ingin ngobrol?</p>
              <p className="mt-2 text-sm text-fg-muted">Saya terbuka untuk kolaborasi, diskusi, dan kesempatan belajar.</p>
            </div>
            <a
              href="https://github.com/edwinkurniawan-ewq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-3 rounded-[9999px] bg-accent px-6 font-mono text-[11px] tracking-[0.12em] text-accent-fg transition-transform duration-200 hover:-translate-y-px"
            >
              <span>Say hi</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 sm:px-6">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-[11px] tracking-[0.14em] text-fg-muted">EDWIN KURNIAWAN EKA JULIANDA</p>
            <p className="font-mono text-[10px] tracking-[0.06em] text-fg-subtle">© 2026 · Built with Next.js · Deployed on Vercel</p>
          </div>
          <div className="flex items-center gap-5">
            <a href="https://github.com/edwinkurniawan-ewq" target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:text-fg">
              GITHUB ↗
            </a>
            <span className="font-mono text-[10px] tracking-[0.08em] text-fg-subtle">ITK / 2025</span>
          </div>
        </div>
      </footer>

      {selectedProject ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6" role="dialog" aria-modal="true" aria-label={`Case study: ${selectedProject.title}`}>
          <button className="absolute inset-0 bg-bg/80 backdrop-blur-sm" aria-label="Tutup modal" onClick={closeProject} tabIndex={-1} />
          <div className="relative z-10 flex max-h-[calc(100svh-1.5rem)] w-full max-w-[1180px] flex-col overflow-hidden rounded-[16px] border border-border bg-bg-elevated shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
            <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] text-fg-subtle">
                  <span className="text-fg-muted">CASE STUDY</span>
                  <span aria-hidden="true">/</span>
                  <span className="uppercase">{selectedProject.category}</span>
                </div>
                <h3 className="font-display text-[28px] leading-[1.1] tracking-[-0.02em] text-fg sm:text-[36px]">{selectedProject.title}</h3>
                <p className="mt-2 max-w-[760px] text-sm leading-6 text-fg-muted">{selectedProject.description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={selectedProject.sourceRepoUrl} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center gap-2 rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg sm:inline-flex">
                  <span>View Source</span>
                  <ArrowUpRight size={13} />
                </a>
                <button ref={closeModalRef} onClick={closeProject} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-border-strong hover:text-fg" aria-label="Tutup modal">
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 border-b border-border px-4 py-3 sm:px-6" role="tablist" aria-label="Tab case study">
              {([
                { id: "demo" as const, label: "Interactive Demo" },
                { id: "case" as const, label: "The Challenge & Solution" },
              ]).map((tab) => {
                const active = caseTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    aria-controls={`case-tab-${tab.id}`}
                    onClick={() => setCaseTab(tab.id)}
                    className={`rounded-[9999px] px-4 py-2 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                      active ? "bg-accent text-accent-fg" : "border border-border text-fg-muted hover:border-border-strong hover:text-fg"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
              <div className="ml-auto hidden items-center gap-3 font-mono text-[10px] tracking-[0.06em] text-fg-subtle md:flex">
                <span>ESC to close</span>
              </div>
            </div>

            <div className="min-h-0 overflow-auto">
              {caseTab === "demo" ? (
                <div id="case-tab-demo" role="tabpanel" className="p-3 sm:p-5">
                  <div className="overflow-hidden rounded-[12px] border border-border bg-bg">
                    <div className="flex items-center justify-between gap-3 border-b border-border bg-bg-muted/50 px-4 py-2.5">
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-fg-subtle">
                        <span className="inline-block h-2 w-2 rounded-full bg-fg-muted/60" aria-hidden="true" />
                        <span className="truncate">{selectedProject.demoUrl}</span>
                      </div>
                      <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 font-mono text-[10px] tracking-[0.1em] text-fg-muted transition-colors hover:text-fg">
                        Open in new tab ↗
                      </a>
                    </div>
                    <iframe
                      src={selectedProject.demoUrl}
                      title={`Demo interaktif ${selectedProject.title}`}
                      className="block h-[58vh] min-h-[420px] w-full bg-bg sm:h-[62vh]"
                      loading="lazy"
                      sandbox="allow-scripts allow-forms allow-popups"
                    />
                  </div>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.04em] text-fg-subtle">Demo lokal berjalan di browser. Tanpa instalasi.</p>
                </div>
              ) : (
                <div id="case-tab-case" role="tabpanel" className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr_1fr]">
                  <div className="border-b border-border p-5 sm:p-7 lg:border-b-0 lg:border-r">
                    <p className="meta-label mb-4 text-fg-subtle">The Challenge</p>
                    <p className="text-[15px] leading-[1.9] text-fg-muted">{selectedProject.challenge}</p>
                    <div className="mt-8">
                      <p className="meta-label mb-3 text-fg-subtle">Tech Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((t) => (
                          <span key={t} className="border border-border bg-bg px-2.5 py-1.5 font-mono text-[10px] tracking-[0.04em] text-fg-muted">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 sm:p-7">
                    <p className="meta-label mb-4 text-fg-subtle">The Solution</p>
                    <p className="text-[15px] leading-[1.9] text-fg-muted">{selectedProject.solution}</p>
                    <div className="mt-8 border-t border-border pt-6">
                      <p className="meta-label mb-3 text-fg-subtle">Technical Highlight</p>
                      <p className="text-sm leading-7 text-fg-muted">{selectedProject.technicalHighlight}</p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2">
                      <button onClick={() => setCaseTab("demo")} className="inline-flex h-10 items-center gap-2 rounded-[9999px] bg-accent px-4 font-mono text-[10px] tracking-[0.12em] text-accent-fg">
                        <span>Coba Live Demo</span>
                        <span aria-hidden="true">→</span>
                      </button>
                      <a href={selectedProject.sourceRepoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-[9999px] border border-border px-4 font-mono text-[10px] tracking-[0.12em] text-fg-muted transition-colors hover:border-border-strong hover:text-fg">
                        <span>View Source</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {showHelp ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
          <button className="absolute inset-0 bg-bg/70 backdrop-blur-sm" aria-label="Tutup bantuan" onClick={() => setShowHelp(false)} tabIndex={-1} />
          <div className="relative z-10 w-full max-w-[520px] rounded-[16px] border border-border bg-bg-elevated p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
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
          </div>
        </div>
      ) : null}
    </div>
  );
}
