import CopyEmail from "@/components/CopyEmail";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-12 bg-surface">
      <div className="shell py-20 sm:py-28">
        <h2 id="contact-title" className="text-3xl font-extrabold tracking-[-0.02em] sm:text-5xl">
          Get in touch
        </h2>
        <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-muted">
          Have a role or a project to discuss? Email is the best way to reach me.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="link mt-8 inline-block text-[clamp(1.2rem,4.4vw,2.75rem)] font-bold tracking-[-0.02em]"
        >
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          <CopyEmail email={profile.email} />
          <a href={profile.linkedin} className="link py-2">
            LinkedIn
          </a>
          <a href={profile.github} className="link py-2">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
