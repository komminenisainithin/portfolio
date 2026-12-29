import Image from "next/image";
import { ViewTransition } from "react";
import ProjectArt from "@/components/ProjectArt";
import type { Project } from "@/data/projects";

/** A browser window showing the live site, or an illustration when the product isn't public. */
export default function ProjectWindow({ project, preload = false }: { project: Project; preload?: boolean }) {
  const { visual } = project;
  return (
    <ViewTransition name={`work-${project.slug}`} share="morph" default="none">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_50px_-28px_rgb(14_19_48/0.45)]">
        <div className="flex h-10 items-center gap-1.5 px-4 text-sm text-muted">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span aria-hidden="true" className="mr-2 h-2.5 w-2.5 rounded-full bg-sun" />
          {project.url && "image" in visual ? project.url.replace("https://", "") : "Illustration"}
        </div>
        {"image" in visual ? (
          <Image
            src={visual.image}
            alt={`${project.name} website`}
            width={1440}
            height={750}
            sizes="(min-width: 768px) 60vw, 100vw"
            preload={preload}
            className="block h-auto w-full"
          />
        ) : (
          <ProjectArt name={visual.art} />
        )}
      </div>
    </ViewTransition>
  );
}
