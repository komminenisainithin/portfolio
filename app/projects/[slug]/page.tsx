import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectWindow from "@/components/ProjectWindow";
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
    <article className="shell pb-24 pt-10">
      <Link href="/#work" className="link inline-block py-2">
        All work
      </Link>
      <h1 className="mt-8 text-[clamp(2.4rem,6.4vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
        {project.name}
      </h1>
      <p className="mt-6 max-w-[58ch] text-xl leading-relaxed text-muted">{project.overview}</p>
      {project.url && (
        <a
          href={project.url}
          className="button mt-8"
        >
          Visit {project.url.replace("https://", "")}
        </a>
      )}

      <div className="mt-14">
        <ProjectWindow project={project} preload />
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-12 border-t border-line pt-8 md:grid-cols-[2.2fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold">What I worked on</h2>
          <dl className="mt-4">
            {project.work.map((w) => (
              <div key={w.title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[1fr_2fr]">
                <dt className="font-bold">{w.title}</dt>
                <dd className="leading-relaxed text-muted">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl className="space-y-6">
          <div>
            <dt className="font-bold">Type</dt>
            <dd className="mt-1 text-muted">{project.kind}</dd>
          </div>
          <div>
            <dt className="font-bold">Where</dt>
            <dd className="mt-1 text-muted">{project.context}</dd>
          </div>
          {project.stack.length > 0 && (
            <div>
              <dt className="font-bold">Built with</dt>
              <dd className="mt-1 leading-relaxed text-muted">{project.stack.join(", ")}</dd>
            </div>
          )}
        </dl>
      </div>

      <p className="mt-20 text-muted">Next project</p>
      <Link href={`/projects/${next.slug}`} className="link text-3xl font-bold tracking-[-0.01em]">
        {next.name}
      </Link>
    </article>
  );
}
