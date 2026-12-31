"use client";

import { useRef, useState } from "react";
import { lanes } from "@/data/lanes";

export default function SaleFlow() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent) {
    const last = lanes.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section aria-labelledby="flow-title" className="shell pt-28 sm:pt-44">
      <div data-reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <h2 id="flow-title" className="max-w-[16ch]">
          What happens when someone places an order
        </h2>
        <div role="tablist" aria-label="Sales channel" onKeyDown={onKeyDown} className="relative grid grid-cols-3 rounded-full bg-well p-1">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {lanes.map((lane, i) => (
            <button
              key={lane.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`flow-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`flow-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative cursor-pointer whitespace-nowrap rounded-full px-2 py-2 text-[0.8125rem] font-semibold transition-colors min-[360px]:px-3 min-[360px]:text-sm sm:px-5 sm:text-base ${
                i === active ? "text-on-ink" : "text-muted hover:text-ink active:text-ink"
              }`}
            >
              {lane.name}
            </button>
          ))}
        </div>
      </div>
      {lanes.map((lane, i) => (
        <div key={lane.name} role="tabpanel" id={`flow-panel-${i}`} aria-labelledby={`flow-tab-${i}`} hidden={i !== active} tabIndex={0} data-reveal="steps" className="mt-12">
          <ol className="grid gap-x-8 md:grid-cols-5">
            {lane.steps.map((step, n) => (
              <li key={step.label} style={{ "--i": n } as React.CSSProperties} className="step relative grid grid-cols-[2rem_1fr] py-5 md:block md:pb-0">
                <span aria-hidden="true" className="tabular-nums text-muted">
                  {n + 1}
                </span>
                <div className="md:mt-10">
                  <h3>{step.label}</h3>
                  <p className="mt-2 text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
