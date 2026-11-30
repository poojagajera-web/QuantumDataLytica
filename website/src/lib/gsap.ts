"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
  if (process.env.NODE_ENV !== "production") {
    (window as unknown as Record<string, unknown>).__ST = ScrollTrigger;
  }
}

export const MQ = {
  desktop: "(min-width: 992px)",
  mobile: "(max-width: 991px)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(MQ.reduce).matches;

/**
 * Lets CSS keep `translate`, `scale` and `rotate` on elements GSAP also moves. The first time
 * GSAP touches an element it folds those three into its own transform and sets them to
 * "none" inline, so a CSS `translate: -100%` is lost as soon as x is set, and a hover or
 * screen-fit rule stops working. (The dev server hides it: its second, Strict Mode run finds
 * the element already known and leaves CSS alone. A production build runs once.) Call this
 * before making any setter or tween for them.
 */
export const keepCssTransforms = (els: (HTMLElement | null)[]) => {
  for (const el of els) {
    if (!el) continue;
    gsap.getProperty(el, "x"); // GSAP reads the element now, and folds.
    for (const p of ["translate", "scale", "rotate"]) el.style.removeProperty(p);
    gsap.set(el, { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, rotation: 0 });
  }
};

export { gsap, ScrollTrigger, SplitText, useGSAP };
