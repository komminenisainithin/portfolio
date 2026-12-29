import Reveal from "@/components/motion/Reveal";

export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell py-16 sm:py-24">
      <Reveal className="mb-12">
        <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-[-0.02em] sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-[52ch] text-xl leading-relaxed text-muted">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
