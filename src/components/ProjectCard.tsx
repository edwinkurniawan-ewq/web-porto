import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-base border border-neutral-200 bg-background p-5 transition-colors hover:border-neutral-300 md:p-6 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700">
      <div className="space-y-4">
        <ProjectThumbnail
          src={project.thumbnailPath}
          alt={`Pratinjau antarmuka ${project.title}`}
          title={project.title}
        />

        <div className="space-y-2">
          <h2 className="font-heading text-[22px] leading-[30px] font-semibold text-neutral-900 dark:text-neutral-100">
            {project.title}
          </h2>
          <p className="text-sm leading-5 text-neutral-600 dark:text-neutral-400">
            {project.description}
          </p>
        </div>

        <ul
          aria-label={`Stack teknologi ${project.title}`}
          className="flex flex-wrap gap-2"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-base bg-primary-500 px-4 text-sm font-medium text-on-primary transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 md:h-10 dark:bg-neutral-100 dark:text-primary-900 dark:hover:bg-neutral-200"
        >
          <span>Lihat Studi Kasus</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <a
          href={project.sourceRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center rounded-base px-3 text-sm font-medium text-secondary-500 transition-colors hover:bg-secondary-50 hover:text-secondary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 md:h-10 dark:text-secondary-400 dark:hover:bg-neutral-800"
        >
          Repo
        </a>
      </div>
    </article>
  );
}
