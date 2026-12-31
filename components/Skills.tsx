import { icons } from "@/data/icons";
import { connected, skills } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="shell pt-20 sm:pt-28">
      <div className="rounded-3xl bg-well p-6 sm:p-10 lg:p-14">
        <h2 id="skills-title" data-reveal>Skills</h2>
        <p data-reveal className="mt-5 text-lead text-muted">What I use at work and in my own projects.</p>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((layer, i) => (
            <div key={layer.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <h3>{layer.title}</h3>
              <ul className="mt-5 space-y-3">
                {layer.tools.map((name) => (
                  <li key={name} className="group flex items-center gap-3 font-medium">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125">
                      <path d={icons[name]} />
                    </svg>
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">Also {layer.also}.</p>
            </div>
          ))}
        </div>
        <dl className="mt-14 grid gap-x-10 gap-y-7 border-t border-line pt-8 md:grid-cols-2">
          {connected.map((group) => (
            <div key={group.title}>
              <dt className="font-semibold">{group.title}</dt>
              <dd className="mt-1 text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
