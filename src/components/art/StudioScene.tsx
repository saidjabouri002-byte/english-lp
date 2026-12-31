import { LOOKS, Person } from "./Person";

const BOOKS = ["#e9b44c", "#3f8fb0", "#d9d2c5", "#c9513f", "#5c8f6b", "#f0ddb8", "#35607a"];

function Shelf({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 120)`}>
      <rect width="190" height="380" rx="6" fill="#8d5f3f" />
      {[0, 1, 2].map((row) => (
        <g key={row} transform={`translate(12 ${12 + row * 121})`}>
          <rect width="166" height="109" rx="3" fill="#24474c" />
          {BOOKS.map((color, i) => {
            const height = 58 + ((i * 17 + row * 23) % 36);
            return i === (row * 3 + 2) % 7 ? null : (
              <rect key={color} x={10 + i * 21} y={109 - height} width="16" height={height} rx="2" fill={BOOKS[(i + row * 2) % 7]} />
            );
          })}
        </g>
      ))}
      <circle cx="95" cy="-22" r="26" fill="#3f7a55" />
      <circle cx="68" cy="-12" r="18" fill="#4d8f65" />
      <circle cx="122" cy="-10" r="19" fill="#336447" />
    </g>
  );
}

/** Poster shown until a real video poster is supplied. */
export function StudioScene() {
  return (
    <svg viewBox="0 0 988 585" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="wall" cx=".5" cy=".35" r=".75">
          <stop stopColor="#f0705c" />
          <stop offset=".6" stopColor="#d9473f" />
          <stop offset="1" stopColor="#8c2329" />
        </radialGradient>
        <linearGradient id="desk" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#4a2c26" />
          <stop offset="1" stopColor="#1e1110" />
        </linearGradient>
        <radialGradient id="vignette" cx=".5" cy=".45" r=".72">
          <stop offset=".55" stopOpacity="0" />
          <stop offset="1" stopOpacity=".5" />
        </radialGradient>
      </defs>
      <rect width="988" height="585" fill="url(#wall)" />
      <Shelf x={28} />
      <Shelf x={770} />
      {/* Head sits above the centered play button */}
      <rect x="340" y="430" width="308" height="70" fill={LOOKS.presenter.shirt} />
      <g transform="translate(494 256) scale(1.2)">
        <Person look={LOOKS.presenter} />
      </g>
      <rect y="494" width="988" height="91" fill="url(#desk)" />
      <g transform="translate(300 452)">
        <rect width="52" height="50" rx="8" fill="#fbf7f1" />
        <path d="M0 14h-8a10 10 0 0 0 0 22h8" fill="none" stroke="#fbf7f1" strokeWidth="7" />
      </g>
      <g transform="translate(628 462)">
        <rect width="104" height="18" rx="3" fill="#2f6fd6" />
        <rect x="8" y="18" width="104" height="20" rx="3" fill="#f3e3c3" />
      </g>
      <rect width="988" height="585" fill="url(#vignette)" />
    </svg>
  );
}
