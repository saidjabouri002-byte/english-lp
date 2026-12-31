import Image from "next/image";
import type { CSSProperties } from "react";
import { site, type TrustIcon, type TrustItem } from "@/content/site";

const PATHS: Record<TrustIcon, string> = {
  sun: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19",
  case: "M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM8.500 8V5.500A1.500 1.500 0 0 1 10 4h4a1.500 1.500 0 0 1 1.500 1.500V8M3 13h18",
  plane: "M12 2.500c1 0 1.500 1.300 1.500 2.800V9l7 4.500v2l-7-2V18l2 1.500V21L12 20l-3.500 1v-1.500l2-1.500v-4.500l-7 2v-2L10.500 9V5.300c0-1.500.500-2.800 1.500-2.800Z",
  badge: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM12 8a2.300 2.300 0 1 1 0 4.600A2.300 2.300 0 0 1 12 8ZM8 17.500c.500-2 2-2.800 4-2.800s3.500.800 4 2.800",
  people: "M9 5a3.300 3.300 0 1 1 0 6.600A3.300 3.300 0 0 1 9 5ZM2.500 19c.500-3.300 3-5 6.500-5s6 1.700 6.500 5M15.500 5.300a3.300 3.300 0 0 1 0 6M18 14.400c2 .700 3.200 2.300 3.500 4.600",
  wave: "M3 10v4M7 6.500v11M11 3v18M15 7.500v9M19 5.500v13",
  ticket: "M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3ZM14 7v2M14 11v2M14 15v2",
  bed: "M3 5v14M3 16h18M21 19v-6a3 3 0 0 0-3-3h-7v6M7 9.500a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600Z",
  fork: "M7 3v18M4 3v4.500A3 3 0 0 0 7 10.500a3 3 0 0 0 3-3V3M17 21v-7M17 14c-2 0-3-1.500-3-5s1.200-6 3-6Z",
  screen: "M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM8 21h8M12 17v4M10 8v5l4.500-2.500Z",
  check: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM8 12.300l2.700 2.700 5.300-5.700",
  clock: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM12 7v5l3.500 2",
  chat: "M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4.500V16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM8 8.500h8M8 12h5",
  bulb: "M9 17c0-2-3-3.500-3-7a6 6 0 0 1 12 0c0 3.500-3 5-3 7ZM9.500 21h5",
};

function Face({ item, className = "", hidden }: { item: TrustItem; className?: string; hidden?: boolean }) {
  return (
    <span aria-hidden={hidden || undefined} className={`absolute inset-0 flex items-center justify-center gap-2 px-3 ${className}`}>
      {item.logo ? (
        <Image src={item.logo} alt={item.name} width={130} height={32} unoptimized className="h-8 w-auto max-w-[80%] object-contain opacity-70 brightness-0 invert" />
      ) : (
        <>
          {item.icon && (
            <svg viewBox="0 0 24 24" className="size-[22px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={PATHS[item.icon]} />
            </svg>
          )}
          <span className="text-[15px] leading-[1.15] font-semibold tracking-[-0.02em] lg:text-[16px]">{item.name}</span>
        </>
      )}
    </span>
  );
}

const VISIBLE = 12;
/** Spread the changing tiles around the grid instead of bunching them */
const SWAP_AT = [9, 2, 6, 11, 0, 4, 7, 1, 10, 3, 8, 5];

export function TrustStrip() {
  const { label, items } = site.trust;
  const all: TrustItem[] = items;
  const extras = all.slice(VISIBLE);
  return (
    <section className="wrap pt-10 lg:pt-14" aria-labelledby="trust-label">
      <div data-reveal className="col-cards rounded-card bg-night px-4 pt-9 pb-4 md:rounded-panel md:px-8 md:pt-12 md:pb-8 lg:px-12 lg:pt-[52px] lg:pb-14">
        <p id="trust-label" className="text-center text-[18px] leading-6 font-medium tracking-[-0.01em] text-night-text md:text-[21px]">{label}</p>
        <ul className="mt-7 grid grid-cols-2 gap-2.5 md:mt-9 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {all.slice(0, VISIBLE).map((item, i) => {
            const turn = SWAP_AT.indexOf(i);
            const next = extras[turn];
            return (
              <li
                key={item.name}
                style={{ "--i": turn } as CSSProperties}
                className="swap-group relative h-[76px] rounded-tile border border-night-edge bg-night-tile text-night-text md:h-[92px] md:rounded-[18px]"
              >
                <Face item={item} className={next ? "swap-a" : ""} />
                {next && <Face item={next} className="swap-b" hidden />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
