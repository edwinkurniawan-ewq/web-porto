import { NotFoundError, ValidationError } from "@/lib/errors";
import {
  formatZodFieldErrors,
  isExternalDemoUrl,
  projectIdSchema,
  projectListQuerySchema,
} from "@/lib/validation";
import {
  filterProjects,
  getAllProjects,
  getAllTechStacks,
  getProjectById,
} from "@/repositories/projectRepository";
import type {
  DemoAvailabilityResult,
  Project,
  ProjectDetailResult,
} from "@/types/project";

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

function isBlockedByFrameHeaders(
  xFrameOptions: string | null,
  cspHeader: string | null,
): string | null {
  if (xFrameOptions) {
    const normalized = xFrameOptions.trim().toUpperCase();
    if (normalized === "DENY" || normalized === "SAMEORIGIN") {
      return `Server demo mengirim header X-Frame-Options: ${normalized} yang menolak embed lintas domain.`;
    }
  }

  if (cspHeader) {
    const lowerCsp = cspHeader.toLowerCase();
    const match = lowerCsp.match(/frame-ancestors\s+([^;]+)/);
    if (match) {
      const directive = match[1].trim();
      if (directive === "'none'" || directive === "'self'") {
        return "Kebijakan Content-Security-Policy (frame-ancestors) pada situs demo membatasi tampilan di dalam iframe.";
      }
    }
  }

  return null;
}

export async function checkDemoAvailability(
  rawId: string,
): Promise<DemoAvailabilityResult> {
  const parsedId = projectIdSchema.safeParse(rawId);
  if (!parsedId.success) {
    throw new ValidationError(
      "ID proyek tidak valid.",
      formatZodFieldErrors(parsedId.error),
    );
  }

  const project = getProjectById(parsedId.data);
  if (!project) {
    throw new NotFoundError("Proyek tidak ditemukan.");
  }

  if (project.demoUrl === null) {
    return {
      projectId: project.id,
      demoUrl: null,
      originType: "local",
      embeddable: false,
      statusCode: null,
      reason: "Proyek ini tidak memiliki demo interaktif (repo-only).",
    };
  }

  if (!isExternalDemoUrl(project.demoUrl)) {
    return {
      projectId: project.id,
      demoUrl: project.demoUrl,
      originType: "local",
      embeddable: true,
      statusCode: 200,
      reason: null,
    };
  }

  try {
    const response = await fetch(project.demoUrl, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(4000),
    });

    const headerBlockReason = isBlockedByFrameHeaders(
      response.headers.get("x-frame-options"),
      response.headers.get("content-security-policy"),
    );

    if (!response.ok) {
      return {
        projectId: project.id,
        demoUrl: project.demoUrl,
        originType: "external",
        embeddable: false,
        statusCode: response.status,
        reason: `Layanan demo merespons status HTTP ${response.status}.`,
      };
    }

    if (headerBlockReason) {
      return {
        projectId: project.id,
        demoUrl: project.demoUrl,
        originType: "external",
        embeddable: false,
        statusCode: response.status,
        reason: headerBlockReason,
      };
    }

    return {
      projectId: project.id,
      demoUrl: project.demoUrl,
      originType: "external",
      embeddable: true,
      statusCode: response.status,
      reason: null,
    };
  } catch {
    return {
      projectId: project.id,
      demoUrl: project.demoUrl,
      originType: "external",
      embeddable: false,
      statusCode: null,
      reason:
        "URL demo eksternal tidak dapat dijangkau atau melewati batas waktu koneksi.",
    };
  }
}
