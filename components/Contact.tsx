import CopyEmail from "@/components/CopyEmail";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-band text-on-band">
      <div className="shell py-24 sm:py-32">
        <h2 id="contact-title" data-reveal>Get in touch</h2>
        <p data-reveal className="mt-5 max-w-[52ch] text-lead text-on-band-muted">
          If you have a job or a project in mind, send me an email. That&rsquo;s the easiest way to reach me.
        </p>
        <a
          href={`mailto:${profile.email}`}
          data-reveal
          className="link mt-10 inline-block text-[clamp(1.25rem,5vw,3.75rem)] font-semibold leading-tight tracking-[-0.03em]"
        >
          {profile.email}
        </a>
        <div data-reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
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
