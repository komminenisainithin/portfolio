import type { Capability } from "@/data/capabilities";

const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;
const label = "fill-ink text-[16px] font-semibold";

function Box({ x, y, w, text, lit }: { x: number; y: number; w: number; text: string; lit?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="44" rx="10" className="fill-page stroke-line" strokeWidth="1.5" />
      {lit !== undefined && (
        <rect x={x} y={y} width={w} height="44" rx="10" fill="none" strokeWidth="3" className="cycle stroke-brand" style={vars(lit)} data-first={lit === 0 || undefined} />
      )}
      <text x={x + w / 2} y={y + 28} textAnchor="middle" className={label}>
        {text}
      </text>
    </g>
  );
}

function Wire({ d, i, reverse }: { d: string; i: number; reverse?: boolean }) {
  return (
    <g fill="none">
      <path d={d} className="stroke-line" strokeWidth="1.5" />
      <path d={d} pathLength={100} className={`packet ${reverse ? "stroke-sun" : "stroke-brand"}`} strokeWidth="6" style={vars(i)} />
    </g>
  );
}

function Backend() {
  return (
    <svg viewBox="0 0 440 150" className="w-full">
      <Wire d="M96 62 H172" i={0} />
      <Wire d="M172 88 H96" i={2.4} reverse />
      <Wire d="M268 62 C 300 62, 300 38, 334 38" i={0.8} />
      <Wire d="M268 88 C 300 88, 300 112, 334 112" i={1.6} />
      <Box x={2} y={53} w={94} text="Request" lit={0} />
      <Box x={172} y={53} w={96} text="Rules" lit={2} />
      <Box x={334} y={16} w={104} text="Cache" lit={3} />
      <Box x={334} y={90} w={104} text="Database" lit={4} />
    </svg>
  );
}

function Frontend() {
  return (
    <div className="flex h-full items-center">
      <div
        className="h-[8.5rem] w-full overflow-hidden rounded-xl border-[1.5px] border-line bg-page p-3"
        style={{ animation: "fit-screen 8s cubic-bezier(0.65,0,0.35,1) infinite" }}
      >
        <div className="mb-3 flex justify-between">
          <span className="h-2.5 w-10 rounded-full bg-ink" />
          <span className="h-2.5 w-6 rounded-full bg-line" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="flex h-20 min-w-[4.4rem] flex-1 flex-col justify-end gap-1.5 rounded-lg bg-surface p-2">
              <span className="h-1.5 w-4/5 rounded-full bg-line" />
              <span className={`h-2.5 w-1/2 rounded-full ${i === 0 ? "bg-sun" : "bg-brand"}`} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Integrations() {
  return (
    <svg viewBox="0 0 440 150" className="w-full">
      <Wire d="M104 32 C 150 32, 140 66, 172 66" i={0} />
      <Wire d="M172 86 C 140 86, 150 118, 104 118" i={1.2} reverse />
      <Wire d="M336 32 C 290 32, 300 66, 268 66" i={2} />
      <Wire d="M268 86 C 300 86, 290 118, 336 118" i={2.8} reverse />
      <Box x={2} y={10} w={102} text="HDFC" lit={0} />
      <Box x={2} y={96} w={102} text="BlueDart" lit={1} />
      <Box x={336} y={10} w={102} text="Mappls" lit={3} />
      <Box x={336} y={96} w={102} text="OpenAI" lit={4} />
      <rect x="172" y="46" width="96" height="58" rx="12" className="fill-brand" />
      <text x="220" y="81" textAnchor="middle" className="fill-on-brand text-[16px] font-bold">
        ERP
      </text>
    </svg>
  );
}

function Deploy() {
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      {["Review", "Staging", "Production"].map((name, i) => (
        <div key={name} className="grid grid-cols-[6rem_1fr] items-center gap-3 font-semibold">
          <span>{name}</span>
          <span className="block h-2.5 overflow-hidden rounded-full bg-line">
            <span
              className="block h-full origin-left rounded-full bg-brand"
              style={{ animation: `fill 5s cubic-bezier(0.65,0,0.35,1) ${i * 0.7}s infinite backwards` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

const scenes = { backend: Backend, frontend: Frontend, integrations: Integrations, deploy: Deploy };

export default function CapabilityScene({ scene }: { scene: Capability["scene"] }) {
  const Scene = scenes[scene];
  return (
    <div aria-hidden="true" className="flex h-40 flex-col justify-center">
      <Scene />
    </div>
  );
}
