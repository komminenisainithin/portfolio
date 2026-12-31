import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectScreen from "@/components/ProjectScreen";
import { projects } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="shell pb-28 pt-10">
      <Link href="/#work" className="link inline-block py-2">
        All work
      </Link>
      <div className="mt-10 grid items-end gap-x-16 gap-y-6 lg:grid-cols-[5fr_6fr]">
        <h1>{project.name}</h1>
        <div>
          <p className="max-w-[58ch] text-lead text-muted">{project.overview}</p>
          {project.url && (
            <a href={project.url} className="button mt-6">
              Visit {project.url.replace("https://", "")}
            </a>
          )}
        </div>
      </div>

      {project.screen && (
        <div className="mt-14">
          <ProjectScreen project={project} sizes="(min-width: 1312px) 1184px, 92vw" preload />
        </div>
      )}

      <div className="mt-20 grid gap-x-16 gap-y-14 lg:grid-cols-[8fr_3fr]">
        <div>
          <h2>What I worked on</h2>
          <dl className="mt-10 border-b border-line">
            {project.work.map((w) => (
              <div key={w.title} className="grid gap-x-8 gap-y-1 border-t border-line py-6 sm:grid-cols-[1fr_2fr]">
                <dt className="font-semibold">{w.title}</dt>
                <dd className="text-muted">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl className="space-y-6 lg:pt-4">
          <div>
            <dt className="font-semibold">Type</dt>
            <dd className="text-muted">{project.kind}</dd>
          </div>
          <div>
            <dt className="font-semibold">Where</dt>
            <dd className="text-muted">{project.context}</dd>
          </div>
          <div>
            <dt className="font-semibold">Built with</dt>
            <dd className="text-muted">{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>

      <p className="mt-24 text-muted">Next project</p>
      <Link href={`/projects/${next.slug}`} className="link text-section font-semibold leading-tight tracking-[-0.03em]">
        {next.name}
      </Link>
    </article>
  );
}
