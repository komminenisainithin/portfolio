"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { lanes } from "@/data/lanes";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STEP_MS = 1500;

export default function OrderLanes() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const [{ positions }, setRun] = useState({ positions: [0, 1, 2], next: 0 });
  const playing = choice ?? !reduced;

  // Lanes take turns, so only one thing moves at a time.
  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setInterval(() => {
      setRun((run) => ({
        positions: run.positions.map((p, i) => (i === run.next ? (p + 1) % lanes[i].steps.length : p)),
        next: (run.next + 1) % lanes.length,
      }));
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [playing, inView]);

  function select(lane: number, step: number) {
    setChoice(false);
    setRun((run) => ({ ...run, positions: run.positions.map((p, i) => (i === lane ? step : p)) }));
  }

  return (
    <div ref={ref} className="card mt-16 rounded-3xl px-5 pb-3 pt-7 sm:px-8">
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <div>
          <h2 className="text-xl font-bold">How a sale moves through these systems</h2>
          <p className="mt-1 text-muted">Choose any step to stop and see what happens there.</p>
        </div>
        <button type="button" onClick={() => setChoice(!playing)} className="cursor-pointer rounded-full bg-soft px-5 py-2 font-semibold text-brand">
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="mt-2 divide-y divide-line">
        {lanes.map((lane, laneIndex) => {
          const active = positions[laneIndex];
          return (
            <div key={lane.name} className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[10rem_1fr]">
              <h3 className="text-lg font-bold leading-none">{lane.name}</h3>
              <div>
                <div className="relative grid grid-cols-5">
                  <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[7px] h-0.5 bg-line">
                    <motion.div
                      className="h-full origin-left bg-brand"
                      initial={false}
                      animate={{ scaleX: active / (lane.steps.length - 1) }}
                      transition={{ type: "spring", stiffness: 90, damping: 18 }}
                    />
                  </div>
                  {lane.steps.map((step, i) => (
                    <button
                      key={step.label}
                      type="button"
                      aria-pressed={i === active}
                      onClick={() => select(laneIndex, i)}
                      className={`relative flex cursor-pointer flex-col items-center gap-2.5 px-0.5 pb-3 text-center text-[0.8125rem] leading-tight transition-colors sm:text-base ${
                        i === active ? "font-bold text-brand" : "text-muted hover:text-ink"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 rounded-full border-2 transition-[background-color,border-color,box-shadow] duration-300 ${
                          i === active
                            ? "border-brand bg-brand shadow-[0_0_0_5px_var(--soft)]"
                            : i < active
                              ? "border-brand bg-brand"
                              : "border-line bg-surface"
                        }`}
                      />
                      {step.label}
                    </button>
                  ))}
                </div>
                <div aria-live={playing ? "off" : "polite"} className="mt-1 min-h-[4.5rem] text-muted sm:min-h-[1.75rem]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={active}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.18 }}
                    >
                      {lane.steps[active].detail}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
