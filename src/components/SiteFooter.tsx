export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted">
            EDWIN KURNIAWAN EKA JULIANDA
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] text-muted-2">
            &copy; 2026 — Built with Next.js. Deployed on Vercel.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/edwinkurniawan-ewq"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.12em] text-muted transition-colors hover:text-accent"
          >
            GITHUB ↗
          </a>
          <span className="font-mono text-[11px] text-muted-2" aria-hidden="true">
            ITK / 2025
          </span>
        </div>
      </div>
    </footer>
  );
}
