import Section from "@/components/Section";
import { certifications } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-x-16 gap-y-12 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed">
          <p>
            I&rsquo;m a full stack developer based in Hyderabad. Most of my work is on software a business uses all day:
            product data, stock, orders, billing and the customer records around them.
          </p>
          <p>
            I work across the frontend, APIs, database and deployment, alongside technical leads, QA and business teams.
            I also use AI tools for code generation, debugging, refactoring and review.
          </p>
          <div className="pt-4">
            <h3 className="font-bold">Education</h3>
            <p className="mt-1">B.Tech, Computer Science and Engineering (Artificial Intelligence)</p>
            <p className="text-base text-muted">Parul University, Vadodara, 2021 – 2025</p>
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Certifications</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name} className="flex justify-between gap-6 border-t border-line py-3">
                <span>
                  {c.name}
                  <span className="block text-sm text-muted">{c.org}</span>
                </span>
                <span className="text-sm tabular-nums text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
