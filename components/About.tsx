import { certifications, profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-28 sm:py-36">
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[7fr_4fr]">
        <div>
          <h2 id="about-title" data-reveal>About</h2>
          <p data-reveal className="mt-8 max-w-[40ch] text-[clamp(1.375rem,2.3vw,1.875rem)] font-medium leading-snug tracking-[-0.015em]">
            I&rsquo;m a Full Stack &amp; AI Developer based in Hyderabad, India. I work at {profile.company}, on the
            company&rsquo;s ERP and e-commerce systems.
          </p>
          <p data-reveal className="mt-6 max-w-[60ch] text-lead text-muted">
            I do the frontend, APIs, database and deployment, and I work with our technical leads, QA and business teams.
            Before this I interned at Hertzworkz, where I worked on an HR system and a doctor appointment app.
          </p>
          <p data-reveal className="mt-4 max-w-[60ch] text-lead text-muted">
            I studied Computer Science and Engineering, specialising in Artificial Intelligence, at Parul University. In
            my own time I built Tiffin Books, an app that helps small food businesses keep their accounts.
          </p>
        </div>
        <div data-reveal>
          <h3>Certifications</h3>
          <ul className="mt-5 border-b border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex justify-between gap-6 border-t border-line py-3">
                <span>
                  {c.name}
                  <span className="block text-sm text-muted">{c.org}</span>
                </span>
                <span className="tabular-nums text-muted">{c.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
