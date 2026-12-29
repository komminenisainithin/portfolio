import OrderLanes from "@/components/OrderLanes";
import SystemMap from "@/components/SystemMap";
import Reveal from "@/components/motion/Reveal";
import { profile } from "@/data/profile";

const headline = "I build commerce systems, from storefront to stockroom.";

export default function Hero() {
  return (
    <section className="shell pb-20 pt-12 sm:pt-16">
      <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.4rem,5.3vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
            {headline.split(" ").map((word, i) => (
              <span key={i}>
                <span className="word" style={{ "--i": i } as React.CSSProperties}>
                  <span>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-muted">
            I&rsquo;m Sai Nithin, a Full Stack &amp; AI Developer at {profile.company}. I look after our ERP and{" "}
            <span className="whitespace-nowrap">e-commerce</span> systems end to end: planning the work, reviewing code, and shipping with Laravel, Next.js and TypeScript.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 font-semibold">
            <a href="#work" className="button">
              See the work
            </a>
            <a href={`mailto:${profile.email}`} className="link py-2">
              Email me
            </a>
          </div>
        </div>
        <div className="panel rounded-3xl p-5 sm:p-8">
          <SystemMap />
        </div>
      </div>
      <Reveal>
        <OrderLanes />
      </Reveal>
    </section>
  );
}
