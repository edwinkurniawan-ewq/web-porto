export type ProjectCategory = "Systems & OS" | "AI & Game Dev" | "Mobile & Web";

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  /** URL situs live yang benar-benar bisa diakses online (khusus proyek web yang sudah deploy). */
  liveUrl?: string;
  sourceRepoUrl: string;
  /** Path lokal ke gambar pratinjau di /public (mis. /thumbnails/mini-os.png). */
  thumbnailUrl: string;
  /** true untuk screenshot HP 9:16 yang ditampilkan utuh di tengah frame 16:9. */
  isMobileScreenshot?: boolean;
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

