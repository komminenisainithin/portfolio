import OrderLanes from "@/components/OrderLanes";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="shell pb-24 pt-14 sm:pt-20">
      <h1 className="max-w-[17ch] text-[clamp(2.4rem,6.4vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
        I build commerce systems, from storefront to stockroom.
      </h1>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <p className="max-w-[56ch] text-lg leading-relaxed text-muted">
          I&rsquo;m Sai Nithin, a {profile.role.replace("Developer", "developer")} at {profile.company} in Hyderabad. I
          work on two online stores, a B2B ordering platform, and the admin system that connects them.
        </p>
        <div className="flex flex-wrap items-center gap-6 font-semibold">
          <a href="#work" className="bg-ink px-6 py-3.5 text-water transition-colors hover:bg-deep">
            See the work
          </a>
          <a href={`mailto:${profile.email}`} className="link py-2">
            Email me
          </a>
        </div>
      </div>
      <OrderLanes />
    </section>
  );
}
