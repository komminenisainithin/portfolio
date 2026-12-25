export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell py-16 sm:py-24">
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
