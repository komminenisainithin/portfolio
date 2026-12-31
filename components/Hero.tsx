import { profile } from "@/data/profile";

const headline = "I build online stores and the systems that run them.";

export default function Hero() {
  return (
    <section className="shell pt-16 sm:pt-28">
      <h1 className="max-w-[18ch]">
        {headline.split(" ").map((word, i) => (
          <span key={i}>
            <span className="word" style={{ "--i": i } as React.CSSProperties}>
              <span>{word}</span>
            </span>{" "}
          </span>
        ))}
      </h1>
      <div className="hero-rest mt-7 flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
        <p className="max-w-[46ch] text-lead text-muted">
          I&rsquo;m Sai Nithin, a {profile.role} at {profile.company}. I work on our shopping sites and the ERP behind them.
        </p>
        <div className="flex items-center gap-6 font-semibold">
          <a href="#work" className="button">
            See the work
          </a>
          <a href={`mailto:${profile.email}`} className="link py-2">
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
