"use client";

import { useState } from "react";
import { lanes, type Lane } from "@/data/lanes";

function LaneRow({ lane, start }: { lane: Lane; start: number }) {
  const [active, setActive] = useState(start);
  const progress = ((active + 0.5) / lane.steps.length) * 100;

  return (
    <div className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[10rem_1fr]">
      <h3 className="text-lg font-bold">{lane.name}</h3>
      <div>
        <div className="rope relative bg-line" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 bg-float transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="grid grid-cols-5">
          {lane.steps.map((step, i) => (
            <button
              key={step.label}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`cursor-pointer px-0.5 py-3 text-center text-[0.8125rem] leading-tight transition-colors sm:text-base ${
                i === active ? "font-bold text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-[3.25rem] max-w-[62ch] text-muted">
          {lane.steps[active].detail}
        </p>
      </div>
    </div>
  );
}

export default function OrderLanes() {
  return (
    <div className="mt-16 bg-surface px-5 pb-3 pt-7 sm:px-8">
      <h2 className="text-xl font-bold">How a sale moves through the systems I work on</h2>
      <p className="mt-1 text-muted">Choose any step to see what happens there.</p>
      <div className="mt-2 divide-y divide-line">
        {lanes.map((lane, i) => (
          <LaneRow key={lane.name} lane={lane} start={[2, 1, 3][i] ?? 0} />
        ))}
      </div>
    </div>
  );
}
