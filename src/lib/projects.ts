import type { Project, ProjectFilter } from "../data/projects.ts";

const KARYA_HASH_PREFIX = "#karya/";

export function filterProjects(
  projects: ReadonlyArray<Project>,
  filter: ProjectFilter,
): Array<Project> {
  if (filter === "all") {
    return [...projects];
  }
  return projects.filter((project) => project.categories.includes(filter));
}

export function parseProjectHash(hash: string): string | null {
  if (!hash.startsWith(KARYA_HASH_PREFIX)) {
    return null;
  }
  const slug = hash.slice(KARYA_HASH_PREFIX.length);
  if (slug.length === 0 || slug.includes("/")) {
    return null;
  }
  return slug;
}

export function toProjectHash(slug: string): string {
  return `${KARYA_HASH_PREFIX}${slug}`;
}

export function findAdjacentProjects(
  projects: ReadonlyArray<Project>,
  slug: string,
): { prev: Project; next: Project } | null {
  if (projects.length === 0) {
    return null;
  }

  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return null;
  }

  const prevIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;
  const prev = projects[prevIndex];
  const next = projects[nextIndex];

  if (!prev || !next) {
    return null;
  }

  return { prev, next };
}
