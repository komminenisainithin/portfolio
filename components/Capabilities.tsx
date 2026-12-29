import CapabilityScene from "@/components/CapabilityScene";
import Section from "@/components/Section";
import Reveal from "@/components/motion/Reveal";
import { capabilities } from "@/data/capabilities";

export default function Capabilities() {
  return (
    <Section
      id="capabilities"
      title="Engineering capabilities"
      intro="I don’t just write code. I solve business problems with reliable, scalable systems."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <Reveal key={c.title} delay={(i % 2) * 0.1} className="h-full">
            <article className="card h-full p-6 sm:p-8">
              <CapabilityScene scene={c.scene} />
              <h3 className="mt-7 text-2xl font-bold tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
              <ul className="mt-5 space-y-2.5">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 fill-none stroke-brand" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 10.5 8.2 14.5 16 6" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
