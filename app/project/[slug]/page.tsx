import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectSlugsWithPage, getProjectWithPage, getRelatedProjects, type TProjectType } from "@/lib/projects";
import { toStaticParams } from "@/lib/collection";
import { getExperience } from "@/data/experience";
import { ExternalLink } from "@/components/external-link";
import { TechnologyIcon } from "@/components/technology-icon";

const TYPE_LABELS: Record<TProjectType, string> = {
  product: "Products",
  website: "Websites",
  internal_tool: "Internal tools",
  personal: "Personal",
};

type Props = {
  params: Promise<{ slug: string }>
};

export const instant = false;

export async function generateStaticParams() {
  return toStaticParams(await getProjectSlugsWithPage());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProjectWithPage(slug);
  if (!result) return {};

  const { project } = result;
  return {
    title: `${project.title} - WXME`,
    description: project.description,
    ...(project.index && { robots: { index: true } }),
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const result = await getProjectWithPage(slug);
  if (!result) notFound();

  const { project, Content } = result;
  const experience = project.experience ? getExperience(project.experience) : null;
  const related = await getRelatedProjects(project);

  return (
    <main className={"@container pt-32 pb-16 px-4"}>
      <article className={"flex flex-col gap-4 max-w-3xl mx-auto"}>
        <header className={"flex flex-col gap-2 border-b pb-4"}>
          <div className={"flex flex-wrap items-baseline gap-x-3 text-4xl font-bold font-pixel"}>
            <nav aria-label={"Breadcrumb"} className={"flex items-baseline gap-x-3 text-foreground/50"}>
              <Link data-sfx href={"/projects"} className={"link hover:text-foreground"}>{TYPE_LABELS[project.type]}</Link>
              <span aria-hidden>/</span>
            </nav>
            <h1>{project.title}</h1>
          </div>
          {!!project.year && <span className={"text-foreground/50 uppercase text-sm"}>{project.year}</span>}
          {!!project.description && <p className={"text-lg"}>{project.description}</p>}
          {!!project.links?.length && (
            <ul className={"flex flex-wrap gap-x-4 gap-y-1"}>
              {project.links.map((href) => <li key={href}><ExternalLink href={href}>{new URL(href).hostname.replace(/^www\./, "")}</ExternalLink></li>)}
            </ul>
          )}
        </header>
        {(experience || related.length > 0) && (
          <dl className={"flex flex-wrap gap-x-6 gap-y-1 text-sm border-b pb-4"}>
            {experience && (
              <>
                <div className={"flex gap-2"}><dt className={"text-foreground/50"}>Role</dt><dd>{experience.role}</dd></div>
                <div className={"flex gap-2"}><dt className={"text-foreground/50"}>Company</dt><dd>{experience.company}</dd></div>
              </>
            )}
            {related.length > 0 && (
              <div className={"flex gap-2"}>
                <dt className={"text-foreground/50"}>Related</dt>
                {related.map(({ slug, title }) => <dd key={slug}><Link data-sfx href={`/project/${slug}`} className={"link"}>{title}</Link></dd>)}
              </div>
            )}
          </dl>
        )}
        {!!project.technologies?.length && (
          <ul aria-label={"Tech stack"} className={"flex flex-wrap gap-3 border-b pb-4"}>
            {project.technologies.map((id) => <TechnologyIcon key={id} id={id} />)}
          </ul>
        )}
        <Content />
      </article>
    </main>
  );
}
