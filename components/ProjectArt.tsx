const vars = (i: number) => ({ "--i": i }) as React.CSSProperties;
const text = "fill-ink text-[21px] font-semibold";

function Admin() {
  const modules = ["Products", "Stock", "Orders", "POS", "Customers", "Shipping"];
  return (
    <>
      <rect width="200" height="375" className="fill-surface" />
      {modules.map((m, i) => (
        <g key={m}>
          <rect x="16" y={22 + i * 56} width="168" height="46" rx="10" className="cycle fill-soft" style={vars(i)} data-first={i === 0 || undefined} />
          <text x="32" y={52 + i * 56} className={text}>{m}</text>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x="228" y={22 + i * 68} width="464" height="54" rx="10" className="fill-surface" />
          <rect x="246" y={42 + i * 68} width={[92, 120, 78, 108, 96][i]} height="14" rx="5" className="fill-line" />
          <rect x="430" y={42 + i * 68} width="240" height="14" rx="5" className="fill-page" />
          <rect x="430" y={42 + i * 68} width="240" height="14" rx="5" className="grow-x fill-brand" style={vars(i)} />
        </g>
      ))}
    </>
  );
}

function Bulk() {
  const sizes = ["S", "M", "L", "XL", "XXL"];
  return (
    <>
      {sizes.map((s, c) => (
        <text key={s} x={222 + c * 104} y="52" textAnchor="middle" className={text}>{s}</text>
      ))}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <circle cx="86" cy={108 + r * 70} r="20" className={["fill-ink", "fill-brand", "fill-sun", "fill-line"][r]} />
          {sizes.map((s, c) => (
            <g key={s}>
              <rect x={176 + c * 104} y={82 + r * 70} width="92" height="52" rx="10" className="fill-surface" />
              <rect x={190 + c * 104} y={102 + r * 70} width="64" height="12" rx="5" className="grow-x fill-brand" style={vars((r * 5 + c * 3) % 7)} />
              {(r * 2 + c) % 4 === 0 && (
                <rect x={176 + c * 104} y={82 + r * 70} width="92" height="52" rx="10" fill="none" strokeWidth="4" className="cycle stroke-brand" style={vars((r + c) % 6)} data-first={r + c === 0 || undefined} />
              )}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Phone({ x, i, children }: { x: number; i: number; children: React.ReactNode }) {
  return (
    <g className="bob" style={vars(i)}>
      <rect x={x} y="36" width="164" height="304" rx="22" className="fill-surface stroke-ink" strokeWidth="4" />
      <rect x={x + 56} y="50" width="52" height="7" className="fill-ink" />
      <g transform={`translate(${x} 0)`}>{children}</g>
    </g>
  );
}

function Phones() {
  return (
    <>
      <Phone x={70} i={0}>
        {[0, 1, 2, 3].map((n) => (
          <g key={n}>
            <rect x={16 + (n % 2) * 70} y={76 + Math.floor(n / 2) * 122} width="62" height="80" rx="10" className="fill-page" />
            <rect x={16 + (n % 2) * 70} y={164 + Math.floor(n / 2) * 122} width="44" height="8" rx="5" className="fill-line" />
          </g>
        ))}
      </Phone>
      <Phone x={278} i={1}>
        <rect x="16" y="76" width="132" height="126" rx="10" className="fill-page" />
        <path d="M36 140 q20 -26 42 0 q4 -8 8 0 q22 -26 42 0 q-18 30 -40 6 q-6 -6 -12 0 q-22 24 -40 -6z" className="fill-brand" />
        <rect x="16" y="216" width="96" height="10" rx="5" className="fill-line" />
        <rect x="16" y="236" width="64" height="10" rx="5" className="fill-line" />
        <rect x="16" y="280" width="132" height="38" rx="10" className="fill-brand" />
      </Phone>
      <Phone x={486} i={2}>
        {[0, 1, 2].map((n) => (
          <g key={n}>
            <rect x="16" y={78 + n * 58} width="42" height="42" rx="10" className="fill-page" />
            <rect x="68" y={86 + n * 58} width="78" height="8" rx="5" className="fill-line" />
            <rect x="68" y={104 + n * 58} width="46" height="8" rx="5" className="fill-brand" />
          </g>
        ))}
        <rect x="16" y="280" width="132" height="38" rx="10" className="fill-ink" />
      </Phone>
    </>
  );
}

function Attendance() {
  return (
    <>
      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, c) => (
        <text key={d} x={262 + c * 96} y="52" textAnchor="middle" className={text}>{d}</text>
      ))}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <circle cx="58" cy={106 + r * 70} r="20" className="fill-line" />
          <rect x="92" y={99 + r * 70} width={[88, 70, 96, 78][r]} height="14" rx="5" className="fill-line" />
          {[0, 1, 2, 3, 4].map((c) => {
            const leave = (r === 1 && c === 3) || (r === 3 && c === 1);
            return (
              <g key={c}>
                <rect x={222 + c * 96} y={82 + r * 70} width="80" height="48" rx="10" className="fill-surface" />
                <rect x={234 + c * 96} y={100 + r * 70} width="56" height="12" rx="5" className={leave ? "fill-sun" : "grow-x fill-brand"} style={vars((r * 3 + c) % 6)} />
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

function Booking() {
  const slots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "2:00", "2:30", "3:00"];
  return (
    <>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="28" y={28 + r * 110} width="256" height="96" rx="10" className="fill-surface" />
          <circle cx="76" cy={76 + r * 110} r="26" className={r === 0 ? "fill-brand" : "fill-line"} />
          <rect x="118" y={60 + r * 110} width="128" height="12" rx="5" className="fill-line" />
          <rect x="118" y={82 + r * 110} width="84" height="12" rx="5" className="fill-line" />
        </g>
      ))}
      {slots.map((s, i) => {
        const x = 318 + (i % 3) * 126;
        const y = 28 + Math.floor(i / 3) * 110;
        return (
          <g key={s}>
            <rect x={x} y={y} width="112" height="96" rx="10" className="fill-surface" />
            {i < 6 && <rect x={x} y={y} width="112" height="96" rx="12" className="cycle fill-soft stroke-brand" strokeWidth="3" style={vars([0, 3, 1, 4, 2, 5][i])} data-first={i === 0 || undefined} />}
            <text x={x + 56} y={y + 56} textAnchor="middle" className={text}>{s}</text>
          </g>
        );
      })}
    </>
  );
}

const art = { admin: Admin, bulk: Bulk, phones: Phones, attendance: Attendance, booking: Booking };

export default function ProjectArt({ name }: { name: keyof typeof art }) {
  const Art = art[name];
  return (
    <svg viewBox="0 0 720 375" aria-hidden="true" className="block w-full bg-page">
      <Art />
    </svg>
  );
}
