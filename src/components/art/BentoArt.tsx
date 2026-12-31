import { LOOKS, Person, type Look } from "./Person";

export function Portrait({ look }: { look: Look }) {
  return (
    <svg viewBox="0 0 290 350" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g transform="translate(145 236) scale(1.2)">
        <Person look={look} />
      </g>
    </svg>
  );
}

/** A small live class on a video call */
export function ClassCall() {
  const seats = [
    [LOOKS.teacher, "var(--color-portrait-cool-2)"],
    [LOOKS.fourth, "var(--color-portrait-warm-2)"],
    [LOOKS.second, "#b9c4f4"],
    [LOOKS.presenter, "#a9dcc4"],
  ] as const;
  return (
    <div className="grid h-full grid-cols-2 grid-rows-2 gap-0.5" aria-hidden="true">
      {seats.map(([look, bg]) => (
        <svg key={bg} viewBox="0 0 144 111" className="h-full w-full" preserveAspectRatio="xMidYMid slice" style={{ background: bg }}>
          <g transform="translate(72 91) scale(.46)">
            <Person look={look} />
          </g>
        </svg>
      ))}
    </div>
  );
}

export function ProgressWindow({ title, note }: { title: string; note: string }) {
  return (
    <div aria-hidden="true" className="absolute top-[84px] right-0 bottom-9 left-[38px] rounded-l-[18px] bg-white/70 py-2 pl-2 shadow-raised">
      <div className="relative h-full overflow-hidden rounded-l-[12px] bg-surface pt-4 pl-5">
        <p className="flex items-center gap-2 text-[14px] font-medium text-ink">
          {title}
          <span className="rounded-full bg-accent-tint px-2 py-0.5 text-[12px] text-accent-ink">{note}</span>
        </p>
        <svg viewBox="0 0 330 160" className="absolute inset-x-5 bottom-2 h-[calc(100%-56px)] w-[calc(100%-20px)]" preserveAspectRatio="none">
          {[18, 66, 114].map((y) => (
            <path key={y} d={`M0 ${y}H330`} stroke="var(--color-line)" vectorEffect="non-scaling-stroke" />
          ))}
          <path
            className="draw"
            pathLength={1}
            d="M0 112C34 108 42 98 68 99S112 86 134 78 172 76 198 60 246 50 270 38 310 28 330 20"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
          />
        </svg>
        <div className="absolute right-3 bottom-3 left-5 flex justify-between text-[12px] text-ink-muted">
          {["M1", "M2", "M3", "M4", "M5", "M6"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

const SCHEDULE = [
  ["Mon", "New phrases", "15 min"],
  ["Tue", "Speaking drill", "15 min"],
  ["Wed", "Listening", "15 min"],
  ["Thu", "Pronunciation", "15 min"],
  ["Fri", "Role-play", "15 min"],
  ["Sat", "Review", "15 min"],
];

export function PracticeSchedule() {
  return (
    <div aria-hidden="true" className="relative mt-6 ml-0 mr-6 rounded-r-[8px] bg-surface py-1 shadow-card">
      {SCHEDULE.map(([day, task, time]) => (
        <div key={day} className="flex items-center border-b border-line px-4 py-[7px] text-[12px] leading-4 text-ink-muted last:border-0">
          <span className="w-10 font-semibold text-ink">{day}</span>
          <span className="flex-1">{task}</span>
          <span>{time}</span>
        </div>
      ))}
      <div className="absolute -right-3 -bottom-5 grid size-[104px] place-items-center rounded-full border-2 border-spot-ring bg-surface/95 text-center shadow-raised">
        <span className="text-[21px] font-semibold tracking-[-0.03em] text-ink">15 min</span>
      </div>
    </div>
  );
}

/** Six workbooks, one per month */
export function MonthBooks() {
  const books = [
    ["#8d7be8", 118, 14], ["#ee7a63", 138, 0], ["#3aa9e0", 152, -6], ["#f0b64e", 130, 6], ["#4db58c", 146, -2], ["#e58bb4", 124, 10],
  ] as const;
  return (
    <svg viewBox="0 0 394 196" className="h-full w-full bg-linear-to-br from-[#c9d4f4] to-[#dccff0]" aria-hidden="true">
      {books.map(([color, height, y], i) => (
        <g key={color} transform={`translate(${21 + i * 60} ${172 - height + y})`}>
          <ellipse cx="27" cy={height} rx="34" ry="7" fill="#5a5f9a" opacity=".22" />
          <rect width="52" height={height} rx="6" fill={color} />
          <rect width="8" height={height} rx="4" fill="#000" opacity=".14" />
          <rect x="44" y="4" width="4" height={height - 8} rx="2" fill="#fff" opacity=".45" />
          <rect x="14" y="16" width="26" height="4" rx="2" fill="#fff" opacity=".75" />
          <text x="27" y={height / 2 + 12} textAnchor="middle" fontSize="28" fontWeight="600" fill="#fff">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
