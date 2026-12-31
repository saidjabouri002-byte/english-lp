"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export function NavPill() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Marks the end of the hero copy */}
      <div ref={sentinel} aria-hidden="true" className="absolute top-[620px] h-px w-px" />
      <header
        className={`left-1/2 z-50 flex h-14 w-[calc(100%-32px)] max-w-[446px] -translate-x-1/2 items-center justify-between rounded-full pr-1.5 pl-6 md:h-[66px] md:pr-2 md:pl-7 ${
          stuck
            ? "fixed top-4 animate-[drop_400ms_var(--ease-soft)] bg-white/82 text-ink shadow-raised backdrop-blur-md"
            : "on-sky absolute top-4 bg-white/28 text-white backdrop-blur-sm md:top-[29px]"
        }`}
      >
        <a href="#top" className="flex min-h-11 flex-col justify-center text-[15px] leading-[1.08] font-bold tracking-[-0.03em] md:text-[17px]">
          {site.brand.logoLines.map((line) => (
            <span key={line} className={site.brand.logoLines.length === 1 ? "text-[22px] md:text-[26px]" : undefined}>
              {line}{" "}
            </span>
          ))}
        </a>
        <a
          href={site.bookingHref}
          {...site.bookingTarget}
          className={`inline-flex h-11 items-center rounded-full px-5 text-[16px] font-medium transition-transform duration-200 ease-soft hover:-translate-y-px md:h-[50px] md:px-7 md:text-[17px] ${
            stuck ? "bg-accent-small text-white" : "bg-linear-to-b from-white to-[#eceff2] text-ink"
          }`}
        >
          {site.nav.cta}
        </a>
      </header>
    </>
  );
}
