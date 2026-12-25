import Section from "@/components/Section";
import { jobs } from "@/data/profile";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-16">
        {jobs.map((job) => (
          <article key={job.company} className="grid gap-x-12 gap-y-6 border-t-2 border-ink pt-6 md:grid-cols-[1fr_2.2fr]">
            <div>
              <h3 className="text-xl font-bold">{job.company}</h3>
              <p className="mt-1">{job.role}</p>
              <p className="mt-3 text-sm text-muted">{job.period}</p>
              <p className="text-sm text-muted">{job.place}</p>
            </div>
            <div>
              <p className="max-w-[60ch] text-xl leading-relaxed">{job.summary}</p>
              <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {job.groups.map((g) => (
                  <div key={g.title}>
                    <dt className="font-bold">{g.title}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{g.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
