import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/data/projects";

/** The project's desktop screen. It morphs between the home page and the project page. */
export default function ProjectScreen({ project, sizes, preload = false }: { project: Project; sizes: string; preload?: boolean }) {
  if (!project.screen) return null;
  const { src, alt } = project.screen;
  return (
    <ViewTransition name={`work-${project.slug}`} share="morph" default="none">
      <Image src={src} alt={alt} width={1920} height={1080} sizes={sizes} preload={preload} className="shot" />
    </ViewTransition>
  );
}
