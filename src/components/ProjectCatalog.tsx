"use client";

import { useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/types/project";

interface ProjectCatalogProps {
  projects: Project[];
  techStacks: string[];
}

export function ProjectCatalog({ projects, techStacks }: ProjectCatalogProps) {
  const [selectedTech, setSelectedTech] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      if (
        selectedTech !== "ALL" &&
        !project.techStack.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase(),
        )
      ) {
        return false;
      }

      if (normalizedQuery.length > 0) {
        const haystack = [
          project.title,
          project.description,
          ...project.techStack,
        ]
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [projects, selectedTech, searchQuery]);

  const hasActiveFilter =
    selectedTech !== "ALL" || searchQuery.trim().length > 0;

  function handleResetFilters() {
    setSelectedTech("ALL");
    setSearchQuery("");
  }

  return (
    <section aria-labelledby="catalog-heading" className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end md:justify-between dark:border-neutral-800">
        <div className="space-y-1">
          <h2
            id="catalog-heading"
            className="font-heading text-[28px] leading-[36px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
          >
            Daftar Proyek Terpilih
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Menampilkan {filteredProjects.length} dari {projects.length} proyek
            beserta studi kasus dan repositori sumbernya.
          </p>
        </div>

        <div className="w-full md:w-72">
          <label
            htmlFor="project-search"
            className="mb-1.5 block text-sm font-medium text-neutral-900 dark:text-neutral-200"
          >
            Cari proyek atau teknologi
          </label>
          <div className="relative">
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-400"
            />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Contoh: TypeScript, API, Cron..."
              className="h-10 w-full rounded-base border border-neutral-300 bg-background pr-9 pl-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus kata kunci pencarian"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-base p-1 text-neutral-400 hover:text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:hover:text-neutral-200"
              >
                <X size={14} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter berdasarkan stack teknologi"
        className="flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedTech("ALL")}
          aria-pressed={selectedTech === "ALL"}
          className={`inline-flex h-8 items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
            selectedTech === "ALL"
              ? "bg-primary-500 text-on-primary dark:bg-neutral-100 dark:text-primary-900"
              : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
          }`}
        >
          Semua
        </button>

        {techStacks.map((tech) => {
          const isSelected = selectedTech === tech;
          return (
            <button
              key={tech}
              type="button"
              onClick={() => setSelectedTech(tech)}
              aria-pressed={isSelected}
              className={`inline-flex h-8 items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                isSelected
                  ? "bg-primary-500 text-on-primary dark:bg-neutral-100 dark:text-primary-900"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div
          role="status"
          className="flex flex-col items-center justify-center gap-4 rounded-base border border-neutral-200 bg-neutral-50 px-6 py-12 text-center dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-background text-neutral-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-400">
            <SearchX size={24} aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-1">
            <h3 className="font-heading text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              Tidak ada proyek yang sesuai
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Coba ubah filter teknologi atau hapus kata kunci pencarian untuk
              melihat seluruh daftar proyek.
            </p>
          </div>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex h-10 items-center rounded-base bg-neutral-100 px-4 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
            >
              Reset Filter
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
