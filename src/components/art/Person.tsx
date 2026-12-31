export type Look = {
  skin: string;
  shade: string;
  hair: string;
  shirt: string;
  collar: string;
  style: "short" | "bob" | "curly" | "bun";
  glasses?: boolean;
};

/** Fallback people until real photos are added in the content file. */
export const LOOKS = {
  presenter: { skin: "#f0bd99", shade: "#dda27c", hair: "#3b2a24", shirt: "#c9d6ec", collar: "#eef3fb", style: "short" },
  teacher: { skin: "#d99f78", shade: "#c2865f", hair: "#1e1a1d", shirt: "#26324a", collar: "#f4f6fa", style: "bob", glasses: true },
  second: { skin: "#a86f4e", shade: "#8f5b3e", hair: "#1c1514", shirt: "#f4f3f1", collar: "#ffffff", style: "curly" },
  fourth: { skin: "#f3c9a8", shade: "#e0ae88", hair: "#8a4b2c", shirt: "#e07a5f", collar: "#f6d9cf", style: "bun" },
} satisfies Record<string, Look>;

function BackHair({ look }: { look: Look }) {
  if (look.style === "bob")
    return <path d="M-55-150C-66-70-64-22-50 0H50C64-22 66-70 55-150 45-196-45-196-55-150Z" fill={look.hair} />;
  if (look.style === "bun") return <circle cy="-190" r="25" fill={look.hair} />;
  return null;
}

function FrontHair({ look }: { look: Look }) {
  switch (look.style) {
    case "bob":
      return <path d="M-51-98C-60-150-40-184 2-184S60-150 51-98C46-122 36-138 18-147-4-128-34-122-51-98Z" fill={look.hair} />;
    case "curly":
      return (
        <g fill={look.hair}>
          {[[-44, -128, 19], [-38, -153, 21], [-16, -169, 23], [11, -171, 23], [35, -156, 22], [45, -130, 18], [0, -150, 28]].map(
            ([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} />,
          )}
        </g>
      );
    case "bun":
      return <path d="M-50-102C-58-150-38-180 0-180S58-150 50-102C44-130 26-146 0-146S-44-130-50-102Z" fill={look.hair} />;
    default:
      return <path d="M-50-100C-62-134-52-160-34-166-24-188 24-192 42-168 58-156 58-124 50-100 48-116 44-128 36-136 14-128-14-130-32-140-42-130-48-116-50-100Z" fill={look.hair} />;
  }
}

/** Drawn around (0,0) at the base of the neck. Shoulders reach about 125 either side. */
export function Person({ look }: { look: Look }) {
  return (
    <g>
      <g transform="translate(0 24)"><BackHair look={look} /></g>
      <path d="M-128 150C-128 62-104 34-44 14L0 22 44 14C104 34 128 62 128 150Z" fill={look.shirt} />
      <path d="M-25-52H25V14C25 34-25 34-25 14Z" fill={look.shade} />
      <path d="M-44 14C-34 44 34 44 44 14L27 5C22 28-22 28-27 5Z" fill={look.collar} />
      <g transform="translate(0 24)">
      <ellipse cx="-50" cy="-92" rx="9" ry="13" fill={look.shade} />
      <ellipse cx="50" cy="-92" rx="9" ry="13" fill={look.shade} />
      <path d="M-49-112C-49-150-28-166 0-166S49-150 49-112C49-66 28-34 0-34S-49-66-49-112Z" fill={look.skin} />
      <FrontHair look={look} />
      <g fill="none" stroke="#2a1d1a" strokeLinecap="round">
        <path d="M-29-112Q-20-118-11-114M11-114Q20-118 29-112" strokeWidth="3" stroke={look.hair} />
        <path d="M-15-64Q0-46 15-64Z" fill="#fff" stroke="none" />
        <path d="M1-92Q6-80-2-78" strokeWidth="2.4" stroke={look.shade} />
      </g>
      <circle cx="-20" cy="-97" r="3.8" fill="#2a1d1a" />
      <circle cx="20" cy="-97" r="3.8" fill="#2a1d1a" />
      {look.glasses && (
        <g fill="rgb(255 255 255 / .16)" stroke="#33405c" strokeWidth="2.6">
          <circle cx="-20" cy="-97" r="15.5" />
          <circle cx="20" cy="-97" r="15.5" />
          <path d="M-4.500-98Q0-101 4.500-98" fill="none" />
        </g>
      )}
      </g>
    </g>
  );
}
