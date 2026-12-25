export type ProjectCategory = "Systems & OS" | "AI & Game Dev" | "Web & Full-Stack";

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  /** URL situs live yang benar-benar bisa diakses online (khusus proyek web yang sudah deploy). */
  liveUrl?: string;
  sourceRepoUrl: string;
  thumbnailPath: string | null;
  statusBadge?: string;
  technicalHighlight: string;
  category: ProjectCategory;
  challenge: string;
  solution: string;
}

export interface ProjectFilter {
  tech?: string;
  q?: string;
}

export interface ProjectDetailResult {
  project: Project;
  adjacentProjects: {
    previous: Project | null;
    next: Project | null;
  };
  otherProjects: Project[];
}

