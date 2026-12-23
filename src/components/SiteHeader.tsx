"use client";

import Link from "next/link";

function GitHubIcon({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.79.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

const NAV = [
  { label: "Projects", href: "#projects", code: "01" },
  { label: "Certs", href: "#certifications", code: "02" },
  { label: "About", href: "#about", code: "03" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-text"
          aria-label="Beranda"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center border border-border bg-surface font-mono text-[10px] font-semibold tracking-wider text-accent">
            EK
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-muted sm:inline">
            EDWIN_KURNIAWAN
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex items-center gap-1 sm:gap-2">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex h-9 items-center gap-2 px-2.5 font-mono text-[11px] tracking-[0.12em] text-muted transition-colors hover:text-text"
            >
              <span className="hidden text-muted-2 group-hover:text-accent sm:inline">
                {item.code}
              </span>
              <span>{item.label.toUpperCase()}</span>
            </a>
          ))}
          <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
          <a
            href="https://github.com/edwinkurniawan-ewq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 border border-border bg-transparent px-3 font-mono text-[11px] tracking-[0.12em] text-muted transition-colors hover:border-border-strong hover:text-text"
          >
            <GitHubIcon size={14} />
            <span className="hidden sm:inline">GITHUB</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
