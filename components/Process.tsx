import { processSteps } from "@/data/capabilities";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-band text-on-band">
      <div className="shell py-24 sm:py-32">
        <div className="grid items-end gap-x-16 gap-y-5 md:grid-cols-2">
          <h2 id="process-title" data-reveal>How I Think</h2>
          <p data-reveal className="max-w-[40ch] text-lead text-on-band-muted">New feature or production bug, I go about it roughly the same way.</p>
        </div>
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--i": i % 3 } as React.CSSProperties} className="border-t border-band-line pt-5">
              <h3 className="flex gap-3">
                <span className="tabular-nums">{i + 1}.</span>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-on-band-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
