const channels = ["Arena", "SportsDrive", "B2B", "Point of sale"];
const operations = ["Orders", "Stock", "Payments", "Shipping"];
const y = (i: number) => 14 + i * 96;

function Node({ x, top, label }: { x: number; top: number; label: string }) {
  return (
    <g>
      <rect x={x} y={top} width="122" height="56" rx="12" className="fill-white/12 stroke-white/30" strokeWidth="1.5" />
      <text x={x + 61} y={top + 34} textAnchor="middle" className="fill-white text-[17px] font-semibold">
        {label}
      </text>
    </g>
  );
}

/** Sales arrive from four channels, pass through the admin system, and reach operations. */
export default function SystemMap() {
  return (
    <svg
      viewBox="0 0 460 372"
      role="img"
      aria-label="Arena, SportsDrive, B2B and point of sale all send sales into the ERP and admin system, which handles orders, stock, payments and shipping."
      className="w-full"
    >
      {channels.map((label, i) => {
        const into = `M123 ${y(i) + 28} C 160 ${y(i) + 28}, 140 186, 175 186`;
        const out = `M285 186 C 320 186, 300 ${y(i) + 28}, 337 ${y(i) + 28}`;
        return (
          <g key={label} fill="none" strokeWidth="1.5">
            <path d={into} className="stroke-white/30" />
            <path d={out} className="stroke-white/30" />
            <path d={into} pathLength={100} className="packet stroke-sun" strokeWidth="6" style={{ "--i": i * 0.9 } as React.CSSProperties} />
            <path d={out} pathLength={100} className="packet stroke-white" strokeWidth="6" style={{ "--i": ((i * 3) % 4) * 0.9 + 0.5 } as React.CSSProperties} />
          </g>
        );
      })}
      {channels.map((label, i) => (
        <Node key={label} x={1} top={y(i)} label={label} />
      ))}
      {operations.map((label, i) => (
        <Node key={label} x={337} top={y(i)} label={label} />
      ))}
      <rect x="175" y="126" width="110" height="120" rx="18" className="fill-sun" />
      <text x="230" y="182" textAnchor="middle" className="fill-[#0e1330] text-[20px] font-bold">
        ERP and
      </text>
      <text x="230" y="206" textAnchor="middle" className="fill-[#0e1330] text-[20px] font-bold">
        admin
      </text>
    </svg>
  );
}
