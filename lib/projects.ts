import type { ComponentType } from "react";
import type { TECHNOLOGIES } from "@/data/technologies";
import { byOrder, getSlugs } from "@/lib/collection";

const COLLECTION = "projects";

export const PROJECT_TYPES = ["product", "website", "internal_tool", "personal"] as const;

export type TProjectType = (typeof PROJECT_TYPES)[number];

type TProjectMetadata = {
  order?: number
  type: TProjectType
  title: string
  description?: string
  experience?: number
  technologies?: (keyof typeof TECHNOLOGIES)[]
  links?: string[]
  image?: string
  year?: number
  highlights?: { value: string, label: string }[]
  hasPage?: boolean
  index?: boolean
  related?: string[]
}

export type TProject = TProjectMetadata & {
  slug: string
}

async function loadProject(slug: string) {
  const mod: { default: ComponentType; metadata: TProjectMetadata } = await import(`@/content/projects/${slug}.mdx`);
  const project: TProject = { ...mod.metadata, slug };
  return { project, Content: mod.default };
}

export async function getProjects(type?: TProjectType) {
  const projects = await Promise.all(getSlugs(COLLECTION).map(async (slug) => (await loadProject(slug)).project));
  return projects.filter((project) => !type || project.type === type).sort(byOrder);
}

export async function getRelatedProjects({ slug, related = [] }: TProject) {
  const projects = await getProjects();
  const unknown = related.find((id) => !projects.some((project) => project.slug === id));
  if (unknown) throw new Error(`Unknown related project: ${unknown}`);

  return projects.filter((project) => project.hasPage && project.slug !== slug && (related.includes(project.slug) || project.related?.includes(slug)));
}

export async function getProjectSlugsWithPage() {
  return (await getProjects()).filter((project) => project.hasPage).map((project) => project.slug);
}

export async function getProjectWithPage(slug: string) {
  if (!getSlugs(COLLECTION).includes(slug)) return null;

  const result = await loadProject(slug);
  return result.project.hasPage ? result : null;
}
