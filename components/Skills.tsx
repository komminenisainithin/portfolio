import Section from "@/components/Section";
import { skills } from "@/data/profile";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="border-t-2 border-ink">
        {skills.map((group) => (
          <div key={group.title} className="grid gap-x-12 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_2.2fr]">
            <dt className="font-bold">{group.title}</dt>
            <dd className="text-lg leading-relaxed">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
