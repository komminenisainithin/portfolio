import Link from "next/link";
import Section from "@/components/Section";
import { projects } from "@/data/projects";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section id="work" title="Work">
      <ul className="border-t-2 border-ink">
        {featured.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/projects/${p.slug}`}
              className="group grid gap-x-10 gap-y-3 py-8 md:grid-cols-[1fr_1.6fr]"
            >
              <div>
                <h3 className="text-2xl font-bold tracking-[-0.01em] transition-colors group-hover:text-float sm:text-3xl">
                  {p.name}
                </h3>
                <p className="mt-1 text-muted">{p.kind}</p>
              </div>
              <div>
                <p className="max-w-[54ch] text-lg leading-relaxed">{p.summary}</p>
                <p className="mt-3 text-sm text-muted">{p.stack.join(", ")}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <h3 className="mb-6 mt-16 text-xl font-bold">Internship and personal projects</h3>
      <ul className="grid gap-5 md:grid-cols-3">
        {others.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group flex h-full flex-col bg-surface p-6">
              <h4 className="text-xl font-bold transition-colors group-hover:text-float">{p.name}</h4>
              <p className="mt-1 text-sm text-muted">{p.context}</p>
              <p className="mt-4 leading-relaxed">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[68ch] leading-relaxed text-muted">
        Earlier practice projects include a user management system in React, Spring Boot and MySQL, and a real-time
        weather app using WeatherAPI.
      </p>
    </Section>
  );
}
