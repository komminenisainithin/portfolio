import Link from "next/link";
import ProjectScreen from "@/components/ProjectScreen";
import { projects, type Project } from "@/data/projects";

function Links({ project: p }: { project: Project }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-7 font-semibold">
      <Link href={`/projects/${p.slug}`} className="link py-2">
        What I built<span className="sr-only"> on {p.name}</span>
      </Link>
      {p.url && (
        <a href={p.url} className="link py-2">
          Live site<span className="sr-only"> for {p.name}</span>
        </a>
      )}
    </div>
  );
}

const meta = (p: Project) => `${p.kind}, ${p.context}`;

/** Projects with public screens are shown. Private systems are listed, because there is nothing to show. */
export default function Projects() {
  const [lead, ...shown] = projects.filter((p) => p.screen);
  const listed = projects.filter((p) => !p.screen);

  return (
    <section id="work" aria-labelledby="work-title" className="shell pt-28 sm:pt-36">
      <h2 id="work-title" data-reveal>Work</h2>
      <p data-reveal className="mt-5 max-w-[52ch] text-lead text-muted">
        Most of this is from my job at Sportiff. Tiffin Books is my own, and the last two are from my internship.
      </p>

      <article data-reveal className="mt-14 grid items-center gap-x-12 gap-y-6 md:grid-cols-[7fr_5fr]">
        <Link href={`/projects/${lead.slug}`} tabIndex={-1} aria-hidden="true" className="zoom min-w-0">
          <ProjectScreen project={lead} sizes="(min-width: 768px) 55vw, 92vw" />
        </Link>
        <div>
          <h3>{lead.name}</h3>
          <p className="mt-1 text-muted">{meta(lead)}</p>
          <p className="mt-3 max-w-[44ch]">{lead.summary}</p>
          <Links project={lead} />
        </div>
      </article>

      <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.slug} data-reveal style={{ "--i": i } as React.CSSProperties} className="min-w-0">
            <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="zoom">
              <ProjectScreen project={p} sizes="(min-width: 768px) 45vw, 92vw" />
            </Link>
            <h3 className="mt-6">{p.name}</h3>
            <p className="mt-1 text-muted">{meta(p)}</p>
            <p className="mt-3 max-w-[52ch]">{p.summary}</p>
            <Links project={p} />
          </li>
        ))}
      </ul>

      <ul className="mt-20 border-b border-line">
        {listed.map((p) => (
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
