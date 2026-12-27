import type { Metadata } from "next";
import { getProjects, PROJECT_TYPES } from "@/lib/projects";
import { ProjectRow } from "./_components/project-row";

export const metadata: Metadata = {
  title: "Projects - WXME",
  description: "Products, websites, internal tools and personal projects I created.",
  robots: { index: true },
};

export default async function ProjectsPage () {
  const projects = await getProjects();

  return (
    <main className={"pt-32 pb-16 px-4"}>
      <div className={"flex flex-col gap-8 max-w-3xl mx-auto"}>
        {PROJECT_TYPES.map((type) => {
          const items = projects.filter((project) => project.type === type);
          if (items.length === 0) return null;

          return (
            <section key={type} className={"flex flex-col gap-2"}>
              <h2 className={"text-foreground/50 uppercase text-sm"}>{type.replace("_", " ")}</h2>
              <ul className={"flex flex-col border-t"}>
                {items.map((project) => <ProjectRow key={project.slug} project={project} />)}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
