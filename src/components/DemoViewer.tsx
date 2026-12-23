"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ExternalLink,
  Loader2,
  Monitor,
  RotateCw,
  Tablet,
} from "lucide-react";
import { getDemoSandboxAttributes, isExternalDemoUrl } from "@/lib/validation";

interface DemoViewerProps {
  projectId: string;
  projectTitle: string;
  demoUrl: string;
  fallbackProject?: {
    id: string;
    title: string;
  } | null;
}

type FrameStatus = "loading" | "loaded" | "slow" | "blocked";
type ViewportMode = "desktop" | "tablet";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function DemoViewer({
  projectId,
  projectTitle,
  demoUrl,
  fallbackProject,
}: DemoViewerProps) {
  const hasMounted = useIsMounted();
  const [reloadCount, setReloadCount] = useState(0);
  const [status, setStatus] = useState<FrameStatus>("loading");
  const [blockReason, setBlockReason] = useState<string | null>(null);
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [showMobileDemo, setShowMobileDemo] = useState(false);

  const external = isExternalDemoUrl(demoUrl);
  const sandboxAttr = getDemoSandboxAttributes(demoUrl);

  useEffect(() => {
    if (!hasMounted || status !== "loading") {
      return;
    }

    const timer = window.setTimeout(() => {
      setStatus((prev) => (prev === "loading" ? "slow" : prev));
    }, 10000);

    return () => window.clearTimeout(timer);
  }, [hasMounted, status, reloadCount]);

  useEffect(() => {
    if (!hasMounted || !external) {
      return;
    }

    let cancelled = false;
    async function verifyExternalEmbed() {
      try {
        const res = await fetch(`/api/projects/${projectId}/demo-status`);
        if (!res.ok) return;
        const data = (await res.json()) as {
          embeddable: boolean;
          reason: string | null;
        };
        if (!cancelled && !data.embeddable) {
          setStatus("blocked");
          setBlockReason(
            data.reason ??
              "Demo eksternal menolak tampilan di dalam iframe.",
          );
        }
      } catch {
        // Preflight check bersifat best-effort; fallback timeout tetap menjaga pengalaman user.
      }
    }

    verifyExternalEmbed();
    return () => {
      cancelled = true;
    };
  }, [hasMounted, external, projectId, reloadCount]);

  function handleReload() {
    setBlockReason(null);
    setStatus("loading");
    setReloadCount((prev) => prev + 1);
  }

  function handleFrameLoad() {
    setStatus((prev) => (prev === "blocked" ? prev : "loaded"));
  }

  function handleFrameError() {
    setStatus("blocked");
    setBlockReason("Aplikasi demo gagal dimuat di dalam iframe.");
  }

  const frameTitle = `Demo interaktif ${projectTitle}`;
  const statusIndicatorClass =
    status === "loaded"
      ? "bg-success"
      : status === "blocked"
        ? "bg-danger"
        : "bg-warning";

  const statusText =
    status === "loaded"
      ? "Demo aktif"
      : status === "blocked"
        ? "Embed dibatasi"
        : status === "slow"
          ? "Memuat lebih lama dari biasanya"
          : "Memuat demo...";

  return (
    <section aria-labelledby="demo-viewer-heading" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-0.5">
          <h2
            id="demo-viewer-heading"
            className="font-heading text-lg font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Demo Interaktif
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Coba langsung fungsionalitas aplikasi di dalam area sandbox berikut.
          </p>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <div
            role="group"
            aria-label="Ukuran pratinjau demo"
            className="inline-flex items-center rounded-base border border-neutral-200 bg-neutral-50 p-1 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-pressed={viewport === "desktop"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-base px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                viewport === "desktop"
                  ? "bg-background text-primary-500 shadow-xs dark:bg-neutral-800 dark:text-neutral-100"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
              }`}
            >
              <Monitor size={14} aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setViewport("tablet")}
              aria-pressed={viewport === "tablet"}
              className={`inline-flex h-8 items-center gap-1.5 rounded-base px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                viewport === "tablet"
                  ? "bg-background text-primary-500 shadow-xs dark:bg-neutral-800 dark:text-neutral-100"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
              }`}
            >
              <Tablet size={14} aria-hidden="true" />
              <span>Tablet</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile browsing notice (sesuai batasan scope PRD: mobile untuk browsing, desktop/tablet untuk demo penuh) */}
      {!showMobileDemo ? (
        <div className="rounded-base border border-neutral-200 bg-neutral-50 p-5 md:hidden dark:border-neutral-800 dark:bg-neutral-900">
          <div className="space-y-3">
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Mode layar kecil terdeteksi
            </p>
            <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
              Demo interaktif penuh dioptimalkan untuk layar tablet dan desktop.
              Anda dapat membuka demo di tab baru atau tetap memuatnya di
              perangkat ini.
            </p>
            <div className="flex flex-col gap-2 pt-1 sm:flex-row">
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-base bg-primary-500 px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-neutral-100 dark:text-primary-900"
              >
                <span>Buka Demo di Tab Baru</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setShowMobileDemo(true)}
                className="inline-flex h-11 items-center justify-center rounded-base border border-primary-500 px-4 text-sm font-medium text-primary-600 transition-colors hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Muat Demo di Halaman Ini
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div
        className={`${
          showMobileDemo ? "block" : "hidden md:block"
        } overflow-hidden rounded-base border border-neutral-200 bg-background dark:border-neutral-800 dark:bg-neutral-900`}
      >
        {/* Toolbar Frame */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-50 px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${statusIndicatorClass}`}
              aria-hidden="true"
            />
            <span className="truncate font-mono text-xs text-neutral-600 dark:text-neutral-400">
              {demoUrl}
            </span>
            <span className="sr-only">{statusText}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReload}
              disabled={!hasMounted}
              aria-label="Muat ulang demo"
              className="inline-flex h-8 items-center gap-1.5 rounded-base border border-neutral-200 bg-background px-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <RotateCw size={14} aria-hidden="true" />
              <span>Muat Ulang</span>
            </button>

            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-base border border-neutral-200 bg-background px-2.5 text-xs font-medium text-secondary-500 transition-colors hover:bg-secondary-50 hover:text-secondary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-secondary-400 dark:hover:bg-neutral-800"
            >
              <span>Tab Baru</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Viewport Container */}
        <div className="bg-neutral-100/60 p-0 md:p-3 dark:bg-neutral-950/60">
          <div
            className={`relative mx-auto overflow-hidden rounded-none border-neutral-200 bg-background transition-all md:rounded-base md:border dark:border-neutral-800 dark:bg-neutral-900 ${
              viewport === "tablet" ? "max-w-[768px]" : "w-full"
            }`}
          >
            {status === "loading" ? (
              <div
                role="status"
                aria-live="polite"
                className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-background/95 px-4 text-center dark:bg-neutral-900/95"
              >
                <Loader2
                  size={24}
                  aria-hidden="true"
                  className="animate-spin text-primary-500 dark:text-neutral-200"
                />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Memuat demo interaktif...
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Menyiapkan sandbox terisolasi untuk {projectTitle}
                  </p>
                </div>
              </div>
            ) : null}

            {status === "blocked" ? (
              <div
                role="alert"
                className="flex h-[520px] flex-col items-center justify-center gap-4 px-6 text-center lg:h-[600px]"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-danger dark:border-neutral-700 dark:bg-neutral-800">
                  <AlertTriangle size={24} aria-hidden="true" />
                </div>
                <div className="max-w-md space-y-1.5">
                  <h3 className="font-heading text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    Demo tidak dapat dimuat di dalam frame
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {blockReason ??
                      "Server tujuan membatasi tampilan iframe. Anda tetap dapat mencoba demo di tab baru atau beralih ke proyek lain."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-base bg-primary-500 px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                  >
                    <span>Buka Demo di Tab Baru</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                  {fallbackProject ? (
                    <Link
                      href={`/projects/${fallbackProject.id}`}
                      className="inline-flex h-10 items-center rounded-base bg-neutral-100 px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                    >
                      Ganti ke {fallbackProject.title}
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}

            {hasMounted && status !== "blocked" ? (
              <iframe
                key={`${projectId}-${reloadCount}`}
                src={demoUrl}
                title={frameTitle}
                sandbox={sandboxAttr}
                loading="eager"
                onLoad={handleFrameLoad}
                onError={handleFrameError}
                className="block h-[540px] w-full border-0 bg-background lg:h-[620px]"
              />
            ) : status !== "blocked" ? (
              <div className="h-[540px] w-full bg-background lg:h-[620px] dark:bg-neutral-900" />
            ) : null}
          </div>
        </div>

        {status === "slow" ? (
          <div
            role="status"
            className="flex flex-col items-start justify-between gap-3 border-t border-neutral-200 bg-neutral-50 px-4 py-3 text-sm sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-neutral-950"
          >
            <p className="text-neutral-700 dark:text-neutral-300">
              Demo membutuhkan waktu muat lebih lama. Anda bisa memuat ulang,
              membuka di tab baru, atau mencoba proyek lain.
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleReload}
                className="inline-flex h-8 items-center rounded-base bg-neutral-200 px-3 text-xs font-medium text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-100"
              >
                Coba Lagi
              </button>
              {fallbackProject ? (
                <Link
                  href={`/projects/${fallbackProject.id}`}
                  className="inline-flex h-8 items-center rounded-base bg-primary-500 px-3 text-xs font-medium text-on-primary hover:bg-primary-600"
                >
                  Ganti Proyek Lain
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
