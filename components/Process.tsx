"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { processSteps } from "@/data/capabilities";

const R = 130;
const LENGTH = 2 * Math.PI * R;
const slice = LENGTH / processSteps.length;

/** The loop fills one arc per step as the list scrolls past it. */
export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" aria-labelledby="process-title" className="panel">
      <div className="shell grid gap-x-16 py-20 sm:py-28 md:grid-cols-[1fr_1.15fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <h2 id="process-title" className="text-3xl font-extrabold tracking-[-0.02em] sm:text-5xl">
            How I work
          </h2>
          <p className="mt-5 max-w-[40ch] text-xl leading-relaxed opacity-80">
            The same six steps, whether it&rsquo;s a new module or a bug in production.
          </p>
          <div className="relative mt-10 hidden aspect-square max-w-[20rem] md:block" aria-hidden="true">
            <svg viewBox="0 0 300 300" className="-rotate-90">
              {processSteps.map((s, i) => (
                <circle
                  key={s.short}
                  cx="150"
                  cy="150"
                  r={R}
                  fill="none"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={`${slice - 26} ${LENGTH - slice + 26}`}
                  strokeDashoffset={-i * slice - 13}
                  className={`transition-[stroke,opacity] duration-500 ${i <= active ? "stroke-sun" : "stroke-white opacity-25"}`}
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.18 }}
                >
                  {processSteps[active].short}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <ol className="mt-10 md:mt-0">
          {processSteps.map((s, i) => (
            <motion.li
              key={s.title}
              onViewportEnter={() => setActive(i)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
              className="border-t border-current/25 py-8 md:py-14"
            >
              <h3 className="flex gap-5 text-2xl font-bold sm:text-3xl">
                <span className="tabular-nums text-sun">{i + 1}</span>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-lg leading-relaxed opacity-80">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
