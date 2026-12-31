import Link from "next/link";
import { projects, type Project } from "@/data/projects";

const meta = (p: Project) => `${p.kind}, ${p.context}`;

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="shell py-28 sm:py-36">
      <h2 id="work-title" data-reveal>Work</h2>
      <p data-reveal className="mt-5 max-w-[52ch] text-lead text-muted">
        Some projects from my job, my internship and my own time.
      </p>

      <ul className="mt-14 border-b border-line">
        {projects.map((p) => (
          <li key={p.slug} data-reveal className="border-t border-line">
            <Link href={`/projects/${p.slug}`} className="group grid gap-x-8 gap-y-1 py-7 md:grid-cols-[4fr_3fr_5fr] md:items-baseline">
              <h3 className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">{p.name}</h3>
              <p className="text-muted">{meta(p)}</p>
              <p className="max-md:mt-2">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
