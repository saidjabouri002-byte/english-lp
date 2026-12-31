import type { ReactNode } from "react";

const V = { a: "var(--color-accent)", v: "var(--color-spot-violet)", g: "var(--color-spot-green)", o: "var(--color-spot-orange)", ink: "var(--color-ink)", mute: "#8b919c", line: "#d5d9e0" };

function Panel({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 279 160" className="shift absolute inset-0 h-full w-full" aria-hidden="true">
      {children}
    </svg>
  );
}
const Bar = ({ x, y, w, h = 4, c = "#dfe3ea" }: { x: number; y: number; w: number; h?: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);
const Tick = ({ x, y, r = 11 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 11})`}>
    <circle r="11" fill={V.g} />
    <path d="m-4.500 .3 3 3 6-6.300" fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export function LearnArt() {
  const chips = [["Nice to meet you", V.a, 34], ["Could you help me?", V.v, 80], ["In my opinion", V.g, 126]] as const;
  return (
    <Panel>
      <path d="M52 80H100M100 80V34H112M100 80H112M100 80V126H112" fill="none" stroke={V.line} strokeWidth="1.500" strokeLinejoin="round" />
      <circle cx="46" cy="80" r="18" fill={V.o} />
      <path d="M38 74h16v10H46l-4 4v-4h-4Z" fill="#fff" />
      {chips.map(([label, color, y], i) => (
        <g key={label}>
          <circle cx="116" cy={y} r="9.500" fill={color} />
          <text x="116" y={y + 3.800} textAnchor="middle" fontSize="10.500" fontWeight="600" fill="#fff">{i + 1}</text>
          <g className="soft"><rect x="136" y={y - 12.500} width={label.length * 5.800 + 18} height="25" rx="6" fill="#fff" /></g>
          <text x="145" y={y + 4} fontSize="11" fontWeight="500" fill={V.ink}>{label}</text>
        </g>
      ))}
    </Panel>
  );
}

export function PracticeArt() {
  return (
    <Panel>
      <defs>
        <linearGradient id="split" x1="0" x2="1">
          <stop stopColor={V.a} stopOpacity="0" /><stop offset=".5" stopColor={V.a} stopOpacity=".38" />
          <stop offset=".5" stopColor={V.v} stopOpacity=".34" /><stop offset="1" stopColor={V.v} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="soft"><rect x="82" y="18" width="116" height="124" rx="9" fill="#fff" /></g>
      <rect x="100" y="18" width="80" height="124" fill="url(#split)" />
      <path d="M140 10v140" stroke={V.a} strokeWidth="2.500" strokeLinecap="round" />
      <g className="soft"><rect x="22" y="38" width="92" height="50" rx="9" fill="#fff" /></g>
      <rect x="31" y="47" width="13" height="13" rx="3.500" fill={V.a} />
      <text x="50" y="57.500" fontSize="11" fontWeight="600" fill={V.ink}>You</text>
      <Bar x={31} y={68} w={70} /><Bar x={31} y={77} w={46} />
      <g className="soft"><rect x="165" y="72" width="92" height="50" rx="9" fill="#fff" /></g>
      <rect x="174" y="81" width="13" height="13" rx="3.500" fill={V.v} />
      <text x="193" y="91.500" fontSize="11" fontWeight="600" fill={V.ink}>Partner</text>
      <Bar x={174} y={102} w={70} /><Bar x={174} y={111} w={52} />
    </Panel>
  );
}

export function CorrectArt() {
  const wave = [8, 16, 28, 20, 36, 24, 40, 30, 18, 34, 22, 12, 26, 14, 8];
  return (
    <Panel>
      <g className="soft"><rect x="42" y="44" width="84" height="88" rx="8" fill="#fff" /></g>
      <Bar x={52} y={56} w={48} /><Bar x={52} y={66} w={36} /><rect x="52" y="80" width="52" height="40" rx="5" fill="#eef1f5" />
      <g className="soft"><rect x="96" y="18" width="136" height="118" rx="9" fill="#fff" /></g>
      {["#ee6352", "#f0b64e", "#12a67c"].map((c, i) => <circle key={c} cx={107 + i * 9} cy="28" r="2.800" fill={c} />)}
      <rect x="104" y="38" width="120" height="58" rx="6" fill="#f1f4f8" />
      {wave.map((h, i) => <rect key={i} x={112 + i * 7} y={67 - h / 2} width="3.600" height={h} rx="1.800" fill={i > 5 && i < 10 ? V.o : V.a} />)}
      <Bar x={106} y={106} w={72} /><Bar x={106} y={116} w={50} />
      <Tick x={164} y={136} r={13} />
    </Panel>
  );
}

export function ImproveArt() {
  return (
    <Panel>
      <g transform="rotate(-8 90 92)">
        <g className="soft"><rect x="52" y="52" width="86" height="98" rx="9" fill="#fff" /></g>
        <rect x="60" y="60" width="70" height="26" rx="5" fill="#dbe9fd" />
        <Bar x={62} y={98} w={48} /><Bar x={62} y={108} w={60} /><Bar x={62} y={118} w={36} />
      </g>
      <g transform="rotate(5 176 80)">
        <g className="soft"><rect x="122" y="16" width="106" height="126" rx="10" fill="#fff" /></g>
        <text x="175" y="38" textAnchor="middle" fontSize="11.500" fontWeight="600" fill={V.ink}>Confidence</text>
        {[18, 28, 36, 48, 60].map((h, i) => <rect key={h} x={138 + i * 16} y={112 - h} width="10" height={h} rx="3" fill={i === 4 ? V.a : "#c9dcfb"} />)}
        <Bar x={138} y={124} w={74} h={5} c="#e6ebf3" /><Bar x={138} y={124} w={52} h={5} c="var(--color-spot-green)" />
      </g>
    </Panel>
  );
}

function Booklet({ color, angle, children }: { color: string; angle: number; children: ReactNode }) {
  return (
    <Panel>
      <g transform={`rotate(${-angle} 139 90)`} opacity=".55">
        <g className="soft"><rect x="88" y="30" width="92" height="122" rx="8" fill="#fff" /></g>
      </g>
      <g transform={`rotate(${angle} 139 90)`}>
        <g className="soft"><rect x="93" y="20" width="96" height="128" rx="8" fill="#fff" /></g>
        <path d="M93 28a8 8 0 0 1 8-8h80a8 8 0 0 1 8 8v66H93Z" fill={color} />
        <rect x="93" y="20" width="7" height="128" rx="3" fill="#000" opacity=".08" />
        {children}
        <Bar x={108} y={106} w={62} h={5} /><Bar x={108} y={117} w={44} /><Bar x={108} y={127} w={54} />
      </g>
    </Panel>
  );
}
const big = { textAnchor: "middle" as const, fontWeight: 600, fill: "#fff", x: 144 };

export const BONUS_ART = [
  <Booklet key="phrases" color="var(--color-accent)" angle={4}><text {...big} y="70" fontSize="36" letterSpacing="-1.500">100</text></Booklet>,
  <Booklet key="interview" color="var(--color-spot-violet)" angle={-4}>
    <path d="M121 47h46a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-46a4 4 0 0 1-4-4V51a4 4 0 0 1 4-4Zm14 0v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5M117 61h54" fill="none" stroke="#fff" strokeWidth="3" />
  </Booklet>,
  <Booklet key="travel" color="var(--color-spot-orange)" angle={4}>
    <path d="M144 34c3 0 4 4 4 8v9l21 13v5l-21-6v11l6 5v4l-10-3-10 3v-4l6-5V63l-21 6v-5l21-13v-9c0-4 1-8 4-8Z" fill="#fff" />
  </Booklet>,
  <Booklet key="challenge" color="var(--color-spot-green)" angle={-4}><text {...big} y="66" fontSize="34" letterSpacing="-1">30</text><text {...big} y="82" fontSize="12">days</text></Booklet>,
];
export const STEP_ART = [<LearnArt key="l" />, <PracticeArt key="p" />, <CorrectArt key="c" />, <ImproveArt key="i" />];
