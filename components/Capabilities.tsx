import { capabilities } from "@/data/capabilities";

export default function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="shell py-28 sm:py-36">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[4fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="capabilities-title" data-reveal>What I do</h2>
          <p data-reveal className="mt-5 max-w-[34ch] text-lead text-muted">I work on all parts of a project, so I can usually follow a problem wherever it goes.</p>
        </div>
        <div>
          {capabilities.map((c) => (
            <article key={c.title} data-reveal className="border-t border-line py-9 first:border-t-0 first:pt-0 last:pb-0 lg:first:pt-2">
              <h3>{c.title}</h3>
              <div className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                <p>{c.text}</p>
                <ul className="space-y-2 text-muted">
                  {c.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
