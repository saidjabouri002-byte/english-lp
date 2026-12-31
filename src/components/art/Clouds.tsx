type Puff = readonly [cx: number, cy: number, r: number, tone: "light" | "shade"];

const LEFT: Puff[] = [
  [40, 118, 82, "light"], [190, 92, 70, "light"], [330, 124, 84, "light"],
  [465, 98, 76, "light"], [553, 92, 48, "light"], [638, 92, 88, "light"], [740, 110, 80, "light"],
  [270, 150, 60, "shade"], [430, 158, 62, "shade"], [566, 122, 56, "shade"], [624, 156, 50, "shade"], [710, 158, 66, "shade"],
];
const RIGHT: Puff[] = [
  [752, 112, 84, "light"], [622, 100, 82, "light"], [524, 92, 46, "light"],
  [424, 94, 90, "light"], [292, 122, 74, "light"], [160, 94, 84, "light"], [30, 120, 80, "light"],
  [690, 160, 58, "shade"], [500, 120, 52, "shade"], [452, 160, 56, "shade"], [330, 152, 62, "shade"], [200, 158, 66, "shade"],
];

/** Original round-puff clouds. The lower part dissolves into the page. */
function CloudBank({ id, puffs, solid, width = 800 }: { id: string; puffs: Puff[]; solid?: boolean; width?: number }) {
  return (
    <svg viewBox={`0 0 ${width} 215`} className="block h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-cloud-light)" />
          <stop offset=".55" stopColor="var(--color-cloud-mid)" />
          <stop offset="1" stopColor="var(--color-cloud-light)" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-cloud-shade)" />
          <stop offset=".6" stopColor="var(--color-cloud-mid)" />
          <stop offset="1" stopColor="var(--color-cloud-light)" />
        </linearGradient>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-page)" stopOpacity="0" />
          <stop offset={solid ? 0.4 : 0.62} stopColor="var(--color-page)" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".5" stopColor="#fff" />
          <stop offset=".97" stopColor="#fff" stopOpacity={solid ? 1 : 0} />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width={width} height="215" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        {puffs.map(([cx, cy, r, tone]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={`url(#${id}-${tone})`} />
        ))}
        <rect y="95" width={width} height="120" fill={`url(#${id}-base)`} />
      </g>
    </svg>
  );
}

/** Two banks anchored to the edges of the video card, so they meet it at every width. */
export function HeroClouds() {
  return (
    <>
      <div className="cloud-bank cloud-left drift absolute bottom-0">
        <CloudBank id="hl" puffs={LEFT} />
      </div>
      <div className="cloud-bank cloud-right drift drift-back absolute bottom-0">
        <CloudBank id="hr" puffs={RIGHT} />
      </div>
    </>
  );
}

const PANEL: Puff[] = [...LEFT, ...RIGHT.map(([cx, cy, r, tone]): Puff => [cx + 730, cy, r, tone])].sort(
  (a, b) => Number(a[3] === "shade") - Number(b[3] === "shade"),
);

export function PanelClouds() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-16 flex justify-center">
      <div className="drift h-[215px] w-[1560px] shrink-0">
        <CloudBank id="panel" puffs={PANEL} width={1560} solid />
      </div>
    </div>
  );
}

/** Low clouds along the foot of a small sky panel */
export function ColumnClouds({ id, wide }: { id: string; wide?: boolean }) {
  return (
    <div className={`absolute -bottom-9 left-1/2 h-[98px] -translate-x-1/2 ${wide ? "w-[711px]" : "w-[420px]"}`}>
      {wide ? <CloudBank id={id} puffs={PANEL} width={1560} solid /> : <CloudBank id={id} puffs={LEFT} solid />}
    </div>
  );
}
