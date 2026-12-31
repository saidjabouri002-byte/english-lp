"use client";

import { useEffect } from "react";

/** Reveals [data-reveal] elements once. Only hides those still below the fold. */
export function MotionRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal anything already scrolled past, e.g. after an anchor jump.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.remove("pre");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of targets) {
      el.classList.add("pre");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      targets.forEach((el) => el.classList.remove("pre"));
    };
  }, []);
  return null;
}
