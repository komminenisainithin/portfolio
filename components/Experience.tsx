"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import Section from "@/components/Section";
import Reveal from "@/components/motion/Reveal";
import { jobs } from "@/data/profile";

function Stop({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative pl-10 sm:pl-16">
      <motion.span
        aria-hidden="true"
        className="absolute -left-[9px] top-1 h-5 w-5 rounded-full border-4 border-page bg-brand ring-2 ring-brand"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      />
      {children}
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <Section id="experience" title="Experience and growth">
      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-0 top-2 w-0.5 rounded-full bg-line" aria-hidden="true">
          <motion.div className="h-full origin-top bg-brand" style={{ scaleY }} />
        </div>
        <ol className="space-y-20">
          {jobs.map((job) => (
            <Stop key={job.company}>
              <Reveal>
                <p className="text-muted">{job.period}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.01em] sm:text-4xl">{job.growth}</h3>
                <p className="mt-3 text-lg font-semibold">
                  {job.role}, {job.company}
                </p>
                <p className="text-muted">{job.place}</p>
                <p className="mt-5 max-w-[60ch] text-xl leading-relaxed">{job.summary}</p>
              </Reveal>
              <dl className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {job.groups.map((g, i) => (
                  <Reveal key={g.title} delay={(i % 3) * 0.08} className="card h-full p-6">
                    <dt className="font-bold">{g.title}</dt>
                    <dd className="mt-2 leading-relaxed text-muted">{g.text}</dd>
                  </Reveal>
                ))}
              </dl>
            </Stop>
          ))}
          <Stop>
            <Reveal>
              <p className="text-muted">2021 – 2025</p>
              <h3 className="mt-1 text-2xl font-bold tracking-[-0.01em] sm:text-4xl">Learning the foundations</h3>
              <p className="mt-3 text-lg font-semibold">
                B.Tech, Computer Science and Engineering (Artificial Intelligence)
              </p>
              <p className="text-muted">Parul University, Vadodara</p>
            </Reveal>
          </Stop>
        </ol>
      </div>
    </Section>
  );
}
