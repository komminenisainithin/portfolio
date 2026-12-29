import Section from "@/components/Section";
import Reveal from "@/components/motion/Reveal";
import { icons } from "@/data/icons";
import { connected, skills } from "@/data/profile";

/** Fills with colour from the bottom on hover. */
function Tool({ name }: { name: string }) {
  return (
    <div className="group relative flex h-full flex-col items-center justify-center gap-3 card overflow-hidden px-1 py-5 text-center sm:gap-4 sm:py-8">
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
      />
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="relative h-7 w-7 fill-brand transition-[fill,translate] duration-300 group-hover:-translate-y-1 group-hover:fill-on-brand sm:h-11 sm:w-11"
      >
        <path d={icons[name]} />
      </svg>
      <span className="relative text-xs font-semibold leading-tight transition-colors duration-300 group-hover:text-on-brand sm:text-base">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="The stack I build with, from the screen down to the server.">
      <div className="space-y-14">
        {skills.map((layer) => (
          <div key={layer.title} className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2.4fr]">
            <Reveal>
              <h3 className="text-2xl font-bold tracking-[-0.01em]">{layer.title}</h3>
              <p className="mt-2 max-w-[44ch] leading-relaxed text-muted">Also {layer.also}.</p>
            </Reveal>
            <ul className="grid grid-cols-4 gap-2 sm:gap-3">
              {layer.tools.map((name, i) => (
                <li key={name}>
                  <Reveal delay={(i % 4) * 0.07} className="h-full">
                    <Tool name={name} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-x-12 gap-y-10 border-t border-line pt-8 md:grid-cols-[1.5fr_1fr]">
        {connected.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.1}>
            <h3 className="font-bold">{group.title}</h3>
            <p className="mt-3 text-xl leading-relaxed text-muted sm:text-2xl sm:leading-relaxed">{group.items.join(", ")}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
