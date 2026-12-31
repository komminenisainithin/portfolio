import { jobs } from "@/data/profile";

function Stop({ period, place, title, company, children }: { period: string; place: string; title: string; company: string; children: React.ReactNode }) {
  return (
    <li className="relative grid gap-x-12 gap-y-4 pb-20 pl-9 last:pb-0 md:grid-cols-[3fr_8fr] md:pl-14">
      <span aria-hidden="true" data-reveal="dot" className="absolute left-0 top-2 h-4 w-4 rounded-full border-2 border-ink bg-page" />
      <div data-reveal className="md:sticky md:top-28 md:self-start">
        <p className="font-semibold">{period}</p>
        <p className="text-muted">{place}</p>
      </div>
      <div>
        <div data-reveal>
          <h3 className="text-[clamp(1.5rem,2.6vw,2.125rem)]">{title}</h3>
          <p className="mt-1 text-lead text-muted">{company}</p>
        </div>
        {children}
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="shell pt-28 sm:pt-36">
      <h2 id="experience-title" data-reveal>
        Experience
      </h2>
      <div className="relative mt-14">
        <div aria-hidden="true" data-timeline className="absolute bottom-0 left-[7px] top-4 w-0.5 bg-line">
          <div className="timeline-fill h-full origin-top bg-ink" />
        </div>
        <ol>
          {jobs.map((job) => (
            <Stop key={job.company} period={job.period} place={job.place} title={job.role} company={job.company}>
              <p data-reveal className="mt-6 max-w-[58ch] text-lead">
                {job.summary}
              </p>
              <div data-reveal className="mt-8 border-b border-line">
                {job.groups.map((g, i) => (
                  <details key={g.title} name={job.company} open={i === 0} className="disclosure group border-t border-line">
                    <summary className="flex cursor-pointer items-center justify-between gap-6 py-4 font-semibold">
                      <span className="transition-transform duration-200 group-hover:translate-x-1.5">{g.title}</span>
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-current transition-transform duration-300 group-open:rotate-45" strokeWidth="1.75" strokeLinecap="round">
                        <path d="M8 2.5v11M2.5 8h11" />
                      </svg>
                    </summary>
                    <p className="max-w-[62ch] pb-5 text-muted">{g.text}</p>
                  </details>
                ))}
              </div>
            </Stop>
          ))}
          <Stop
            period="2021 to 2025"
            place="Vadodara"
            title="B.Tech, Computer Science and Engineering"
            company="Artificial Intelligence, Parul University"
          >
            {null}
          </Stop>
        </ol>
      </div>
    </section>
  );
}
