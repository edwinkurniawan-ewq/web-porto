import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { DemoViewer } from "@/components/DemoViewer";
import { NotFoundError, ValidationError } from "@/lib/errors";
import { getAllProjects } from "@/repositories/projectRepository";
import { getProjectDetail } from "@/services/projectService";

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[id]">): Promise<Metadata> {
  const { id } = await params;

  try {
    const { project } = getProjectDetail(id);
    return {
      title: project.title,
      description: project.description,
    };
  } catch {
    return {
      title: "Proyek Tidak Ditemukan",
      description: "Proyek portofolio yang diminta tidak tersedia.",
    };
  }
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[id]">) {
  const { id } = await params;

  let detail;
  try {
    detail = getProjectDetail(id);
  } catch (err) {
    if (err instanceof ValidationError || err instanceof NotFoundError) {
      notFound();
    }
    throw err;
  }

  const { project, adjacentProjects, otherProjects } = detail;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 md:py-12">
      {/* Navigasi atas & switcher proyek */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-base px-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Kembali ke Daftar Proyek</span>
        </Link>

        <div className="flex items-center gap-2">
          {adjacentProjects.previous ? (
            <Link
              href={`/projects/${adjacentProjects.previous.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-base border border-neutral-200 bg-background px-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span className="hidden sm:inline">Proyek Sebelumnya</span>
              <span className="sm:hidden">Sebelumnya</span>
            </Link>
          ) : null}

          {adjacentProjects.next ? (
            <Link
              href={`/projects/${adjacentProjects.next.id}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-base border border-neutral-200 bg-background px-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
            >
              <span className="hidden sm:inline">Ganti Proyek Lain</span>
              <span className="sm:hidden">Berikutnya</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>

      {/* Header proyek */}
      <header className="mb-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <h1 className="font-heading text-[30px] leading-[38px] font-bold tracking-tight text-neutral-900 md:text-[36px] md:leading-[44px] dark:text-neutral-100">
          {project.title}
        </h1>

        <p className="max-w-[70ch] text-base leading-6 text-neutral-600 dark:text-neutral-400">
          {project.description}
        </p>
      </header>

      {/* Area Demo Iframe (F2) */}
      <div className="mb-10">
        {project.demoUrl ? (
          <DemoViewer
            key={project.id}
            projectId={project.id}
            projectTitle={project.title}
            demoUrl={project.demoUrl}
            fallbackProject={adjacentProjects.next}
          />
        ) : (
          <section
            aria-labelledby="demo-unavailable-heading"
            className="rounded-base border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <h2
              id="demo-unavailable-heading"
              className="font-heading text-lg font-semibold text-neutral-900 dark:text-neutral-100"
            >
              {project.statusBadge ?? "Repo-only"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              Proyek ini belum memiliki demo interaktif di browser. Jelajahi kode sumber dan dokumentasinya langsung di GitHub.
            </p>
            <a
              href={project.sourceRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-base bg-primary-500 px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600"
            >
              <FolderGit2 size={16} aria-hidden="true" />
              <span>Lihat di GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </section>
        )}
      </div>

      {/* Tautan Sumber Kode & Highlight Teknis (F3 — teks biasa di bawah area demo) */}
      <section
        aria-labelledby="source-and-highlights-heading"
        className="mb-12 rounded-base border border-neutral-200 bg-background p-6 dark:border-neutral-800 dark:bg-neutral-900"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[70ch] space-y-2">
            <h2
              id="source-and-highlights-heading"
              className="font-heading text-[22px] leading-[30px] font-semibold text-neutral-900 dark:text-neutral-100"
            >
              Highlight Implementasi & Tantangan Teknis
            </h2>
            <p className="text-base leading-6 text-neutral-700 dark:text-neutral-300">
              {project.technicalHighlight}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start md:items-end">
            <a
              href={project.sourceRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-base bg-primary-500 px-5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 md:h-10 dark:bg-neutral-100 dark:text-primary-900 dark:hover:bg-neutral-200"
            >
              <FolderGit2 size={16} aria-hidden="true" />
              <span>View Source</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={project.sourceRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-secondary-500 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-secondary-400"
            >
              {project.sourceRepoUrl.replace("https://", "")}
            </a>
          </div>
        </div>
      </section>

      {/* Switcher Ganti Proyek Lain (sesuai feature-map.md) */}
      {otherProjects.length > 0 ? (
        <section
          aria-labelledby="other-projects-heading"
          className="border-t border-neutral-200 pt-10 dark:border-neutral-800"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="other-projects-heading"
              className="font-heading text-[22px] leading-[30px] font-semibold text-neutral-900 dark:text-neutral-100"
            >
              Jelajahi Proyek Lainnya
            </h2>
            <Link
              href="/"
              className="text-sm font-medium text-secondary-500 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-secondary-400"
            >
              Lihat semua
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherProjects.map((other) => (
              <Link
                key={other.id}
                href={`/projects/${other.id}`}
                className="group flex flex-col justify-between rounded-base border border-neutral-200 bg-background p-4 transition-colors hover:border-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
              >
                <div className="space-y-1.5">
                  <h3 className="font-heading text-base font-semibold text-neutral-900 group-hover:text-secondary-500 dark:text-neutral-100 dark:group-hover:text-secondary-400">
                    {other.title}
                  </h3>
                  <p className="line-clamp-2 text-sm text-neutral-500 dark:text-neutral-400">
                    {other.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary-500 dark:text-neutral-200">
                  <span>Buka Demo</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
