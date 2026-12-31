import { ColumnClouds } from "./Clouds";
import { LOOKS, Person, type Look } from "./Person";

const ink = "var(--color-ink)";
const muted = "var(--color-ink-muted)";
const accent = "var(--color-accent)";
const svg = "h-full w-full";

const NODES = [[44, 150], [146, 122], [248, 134], [350, 92], [452, 96], [554, 44]] as const;

/** Six months climbing out of the clouds */
export function RoadmapArt() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <ColumnClouds id="roadmap" wide />
      <svg viewBox="0 0 598 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax meet">
        <path
          d="M44 150C84 150 106 122 146 122S208 134 248 134 310 92 350 92 412 96 452 96 514 44 554 44"
          fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 9"
        />
        {NODES.map(([x, y], i) => {
          const last = i === NODES.length - 1;
          return (
            <g key={x} transform={`translate(${x} ${y})`}>
              <circle r={last ? 31 : 25} fill="#fff" opacity=".28" />
              <circle r={last ? 24 : 19} fill="#fff" className="soft" />
              <text y={last ? 7.500 : 6} textAnchor="middle" fontSize={last ? 21 : 17} fontWeight="600" fill="var(--color-accent-ink)">{i + 1}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CallWindow({ label, looks }: { label: string; looks: [Look, string][] }) {
  return (
    <g>
      <rect width="212" height="138" rx="14" fill="#fff" className="soft" />
      <text x="14" y="23" fontSize="12.500" fontWeight="600" fill={ink}>{label}</text>
      <circle cx="194" cy="18.500" r="4" fill="var(--color-spot-coral)" />
      {looks.map(([look, bg], i) => (
        <svg key={bg} x={8 + i * 99} y="34" width="97" height="96" viewBox="0 0 97 96">
          <rect width="97" height="96" rx="9" fill={bg} />
          <g transform="translate(48.500 80) scale(.4)"><Person look={look} /></g>
        </svg>
      ))}
    </g>
  );
}

export function LiveClassesArt() {
  return (
    <svg viewBox="0 0 346 190" className={svg} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g transform="translate(22 14)">
        <CallWindow label="Class 1" looks={[[LOOKS.teacher, "var(--color-portrait-cool-2)"], [LOOKS.presenter, "#a9dcc4"]]} />
      </g>
      <g transform="translate(112 62)">
        <CallWindow label="Class 2" looks={[[LOOKS.second, "var(--color-portrait-warm-2)"], [LOOKS.fourth, "#b9c4f4"]]} />
      </g>
    </svg>
  );
}

export function TimerArt() {
  return (
    <svg viewBox="0 0 280 176" className={svg} aria-hidden="true">
      <circle cx="140" cy="88" r="74" fill="#fff" className="soft" />
      <circle cx="140" cy="88" r="58" fill="none" stroke="var(--color-mist-3)" strokeWidth="12" />
      <path className="draw" pathLength={1} d="M140 30A58 58 0 0 1 198 88" fill="none" stroke={accent} strokeWidth="12" />
      <text x="140" y="95" textAnchor="middle" fontSize="38" fontWeight="600" letterSpacing="-1.500" fill={ink}>15</text>
      <text x="140" y="113" textAnchor="middle" fontSize="13" fill={muted}>min a day</text>
    </svg>
  );
}

export function ConversationArt() {
  return (
    <svg viewBox="0 0 280 176" className={svg} aria-hidden="true">
      <path d="M30 22h176a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H50L34 83V70h-4a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12Z" fill="#fff" className="soft" />
      <text x="34" y="51" fontSize="14" fontWeight="500" fill={ink}>A table for two, please.</text>
      <path d="M92 98h160a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12h-4v13l-16-13H92a12 12 0 0 1-12-12v-24a12 12 0 0 1 12-12Z" fill={accent} className="soft" />
      <text x="99" y="127" fontSize="14" fontWeight="500" fill="#fff">Of course. This way!</text>
    </svg>
  );
}

const WAVE = [10, 18, 34, 24, 42, 30, 48, 36, 22, 40, 28, 16, 30, 20, 12, 24, 14, 8];

export function PronunciationArt() {
  return (
    <svg viewBox="0 0 280 176" className={svg} aria-hidden="true">
      <rect x="26" y="16" width="228" height="144" rx="14" fill="#fff" className="soft" />
      <text x="44" y="48" fontSize="19" fontWeight="600" letterSpacing="-.3" fill={ink}>comfortable</text>
      <text x="44" y="68" fontSize="13" fill={muted}><tspan fontWeight="600" fill="var(--color-accent-ink)">KUMF</tspan>-tuh-bul</text>
      <circle cx="228" cy="48" r="13" fill="var(--color-spot-green)" />
      <path d="m222.500 48.500 4 4 7.500-8" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
      {WAVE.map((h, i) => (
        <rect key={i} x={44 + i * 10.900} y={114 - h / 2} width="5" height={h} rx="2.500" fill={i < 8 ? accent : "#c9dcfb"} />
      ))}
    </svg>
  );
}

export function AssessmentArt() {
  const skills = [["Speaking", 118], ["Vocabulary", 92], ["Pronunciation", 104]] as const;
  return (
    <svg viewBox="0 0 346 184" className={svg} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g transform="rotate(-5 90 150)"><rect x="42" y="34" width="250" height="170" rx="14" fill="#fff" opacity=".75" className="soft" /></g>
      <rect x="44" y="24" width="262" height="180" rx="14" fill="#fff" className="soft" />
      <text x="62" y="54" fontSize="14.500" fontWeight="600" fill={ink}>Monthly check-in</text>
      <rect x="230" y="39" width="60" height="22" rx="11" fill="var(--color-accent-tint)" />
      <text x="260" y="54" textAnchor="middle" fontSize="11.500" fill="var(--color-accent-ink)">Example</text>
      {skills.map(([name, w], i) => (
        <g key={name} transform={`translate(62 ${86 + i * 33})`}>
          <text y="4.500" fontSize="13" fill={muted}>{name}</text>
          <rect x="98" y="-4" width="130" height="8" rx="4" fill="var(--color-mist-3)" />
          <rect x="98" y="-4" width={w} height="8" rx="4" fill={i === 0 ? accent : i === 1 ? "var(--color-spot-violet)" : "var(--color-spot-green)"} />
        </g>
      ))}
    </svg>
  );
}

const MEMBERS: [Look, string, number, number, number][] = [
  [LOOKS.second, "var(--color-portrait-warm-2)", 92, 116, 40],
  [LOOKS.teacher, "var(--color-portrait-cool-2)", 196, 134, 46],
  [LOOKS.presenter, "#a9dcc4", 310, 126, 50],
  [LOOKS.fourth, "#b9c4f4", 424, 134, 44],
  [{ ...LOOKS.second, style: "bob", shirt: "#3aa9e0", collar: "#d7eefb" }, "#f3c3d6", 520, 116, 38],
];

export function CommunityArt() {
  return (
    <svg viewBox="0 0 598 190" className="h-full w-full max-md:-ml-[22%] max-md:w-[144%] max-md:max-w-none" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M92 116 196 134 310 126 424 134 520 116" fill="none" stroke="#c5d8f2" strokeWidth="2" strokeDasharray="4 6" />
      {MEMBERS.map(([look, bg, x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <circle r={r + 5} fill="#fff" className="soft" />
          <svg x={-r} y={-r} width={r * 2} height={r * 2} viewBox="0 0 100 100" style={{ borderRadius: "50%" }}>
            <circle cx="50" cy="50" r="50" fill={bg} />
            <g transform="translate(50 82) scale(.42)"><Person look={look} /></g>
          </svg>
        </g>
      ))}
      <path d="M144 14h166a11 11 0 0 1 11 11v20a11 11 0 0 1-11 11H222l-14 12V56h-64a11 11 0 0 1-11-11V25a11 11 0 0 1 11-11Z" fill="#fff" className="soft" />
      <text x="149" y="40" fontSize="14" fontWeight="500" fill={ink}>Who wants to practice?</text>
      <path d="M398 32h64a11 11 0 0 1 11 11v16a11 11 0 0 1-11 11h-22l-12 11V70h-30a11 11 0 0 1-11-11V43a11 11 0 0 1 11-11Z" fill={accent} className="soft" />
      <text x="430" y="56" textAnchor="middle" fontSize="14" fontWeight="500" fill="#fff">I&apos;m in!</text>
    </svg>
  );
}
