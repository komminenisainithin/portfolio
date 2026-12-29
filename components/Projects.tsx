import Link from "next/link";
import ProjectWindow from "@/components/ProjectWindow";
import Section from "@/components/Section";
import Reveal from "@/components/motion/Reveal";
import Tilt from "@/components/motion/Tilt";
import { projects } from "@/data/projects";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const internship = projects.filter((p) => !p.featured);

  return (
    <Section
      id="work"
      title="Work"
      intro="Stores, wholesale ordering and internal systems at Sportiff, a product of my own, and two internship builds."
    >
      <ul className="space-y-20 sm:space-y-28">
        {featured.map((p, i) => (
          <li key={p.slug} className="grid items-center gap-x-14 gap-y-7 md:grid-cols-12">
            <Reveal className={`md:col-span-7 ${i % 2 ? "md:order-last" : ""}`}>
              <Tilt>
                <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <ProjectWindow project={p} />
                </Link>
              </Tilt>
            </Reveal>
            <Reveal delay={0.12} className="md:col-span-5">
              <h3 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{p.name}</h3>
              <p className="mt-3 font-semibold">{p.kind}</p>
              <p className="text-muted">{p.context}</p>
              <p className="mt-5 text-lg leading-relaxed">{p.summary}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">Built with {p.stack.join(", ")}</p>
              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-semibold">
                <Link href={`/projects/${p.slug}`} className="link py-2">
                  What I built<span className="sr-only"> on {p.name}</span>
                </Link>
                {p.url && (
                  <a href={p.url} className="link py-2">
                    Live site<span className="sr-only"> for {p.name}</span>
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <h3 className="mb-7 mt-28 text-2xl font-bold">Internship projects, built on the MERN stack</h3>
      </Reveal>
      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {internship.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={i * 0.1}>
              <Tilt>
                <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <ProjectWindow project={p} />
                </Link>
              </Tilt>
              <h4 className="mt-6 text-2xl font-bold">
                <Link href={`/projects/${p.slug}`} className="link">
                  {p.name}
                </Link>
              </h4>
              <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{p.summary}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
