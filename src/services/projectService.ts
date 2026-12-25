import { NotFoundError, ValidationError } from "@/lib/errors";
import {
  formatZodFieldErrors,
  projectIdSchema,
  projectListQuerySchema,
} from "@/lib/validation";
import {
  filterProjects,
  getAllProjects,
  getAllTechStacks,
} from "@/repositories/projectRepository";
import type { Project, ProjectDetailResult } from "@/types/project";

export interface ListProjectsResult {
  projects: Project[];
  techStacks: string[];
  total: number;
  activeFilter: {
    tech: string | null;
    q: string | null;
  };
}

export function listProjects(rawQuery?: {
  tech?: unknown;
  q?: unknown;
}): ListProjectsResult {
  const parsed = projectListQuerySchema.safeParse({
    tech: rawQuery?.tech,
    q: rawQuery?.q,
  });

  if (!parsed.success) {
    throw new ValidationError(
      "Parameter pencarian proyek tidak valid.",
      formatZodFieldErrors(parsed.error),
    );
  }

  const { tech, q } = parsed.data;
  const projects = filterProjects({ tech, q });
  const techStacks = getAllTechStacks();

  return {
    projects,
    techStacks,
    total: projects.length,
    activeFilter: {
      tech: tech ?? null,
      q: q ?? null,
    },
  };
}

export function getProjectDetail(rawId: string): ProjectDetailResult {
  const parsedId = projectIdSchema.safeParse(rawId);
  if (!parsedId.success) {
    throw new ValidationError(
      "ID proyek tidak valid.",
      formatZodFieldErrors(parsedId.error),
    );
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex(
    (item) => item.id === parsedId.data,
  );

  if (currentIndex === -1) {
    throw new NotFoundError("Proyek tidak ditemukan.");
  }

  const project = allProjects[currentIndex];
  const previous =
    allProjects.length > 1
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const next =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;
  const otherProjects = allProjects.filter((item) => item.id !== project.id);

  return {
    project,
    adjacentProjects: {
      previous,
      next,
    },
    otherProjects,
  };
}

