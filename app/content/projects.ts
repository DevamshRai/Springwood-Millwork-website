import type { PublishedProject } from "../components/project-gallery";

export type ProjectRecord = Omit<PublishedProject, "href"> & {
  slug: string;
  approved: boolean;
  summary: string;
  description: readonly string[];
  gallery: readonly PublishedProject["image"][];
};

// Add genuine work only after the owner approves the copy, photographs and publication rights.
export const projectRecords: readonly ProjectRecord[] = [];

export function selectApprovedProjects(records: readonly ProjectRecord[]) {
  const projects = records.filter((project) => project.approved);
  const slugs = new Set<string>();
  for (const project of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) {
      throw new Error(`Invalid or duplicate approved project slug: ${project.slug}`);
    }
    slugs.add(project.slug);
    if (!project.title.trim() || !project.summary.trim() || !project.description.length) {
      throw new Error(`Approved project needs a title, summary and description: ${project.slug}`);
    }
    for (const image of [project.image, ...project.gallery]) {
      if (!image.src.startsWith("/") || image.src.startsWith("//") || !image.alt.trim() || image.width <= 0 || image.height <= 0) {
        throw new Error(`Approved project needs local, described, dimensioned images: ${project.slug}`);
      }
    }
  }
  return projects.map((project) => ({ ...project, href: `/projects/${project.slug}` }));
}

export const approvedProjects = selectApprovedProjects(projectRecords);
