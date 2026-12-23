import { PROJECTS_DATA } from "@/data/projects";
import type { Project, ProjectFilter } from "@/types/project";

function cloneProject(project: Project): Project {
  return {
    ...project,
    techStack: [...project.techStack],
  };
}

export function getAllProjects(): Project[] {
  return PROJECTS_DATA.map(cloneProject);
}

export function getProjectById(id: string): Project | null {
  const found = PROJECTS_DATA.find((project) => project.id === id);
  return found ? cloneProject(found) : null;
}

export function filterProjects(filter: ProjectFilter): Project[] {
  const normalizedTech = filter.tech?.trim().toLowerCase();
  const normalizedQuery = filter.q?.trim().toLowerCase();

  return PROJECTS_DATA.filter((project) => {
    if (normalizedTech) {
      const hasTech = project.techStack.some(
        (tech) => tech.toLowerCase() === normalizedTech,
      );
      if (!hasTech) {
        return false;
      }
    }

    if (normalizedQuery) {
      const haystack = [
        project.title,
        project.description,
        project.technicalHighlight,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  }).map(cloneProject);
}

export function getAllTechStacks(): string[] {
  const unique = new Set<string>();
  for (const project of PROJECTS_DATA) {
    for (const tech of project.techStack) {
      unique.add(tech);
    }
  }
  return Array.from(unique);
}
