"use client";

import type { RefObject } from "react";
import { MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/**
 * CSS-driven scenes: everything is finished by default (no JS, reduced motion). With motion
 * the root gets `data-live`, and each `[data-io]` inside it gets `data-in` once it scrolls
 * into view (its value is the ScrollTrigger start, "top 80%" if empty).
 */
export function useLive(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-io]", el);
        el.setAttribute("data-live", "");
        const triggers = items.map((item) =>
          ScrollTrigger.create({
            trigger: item,
            start: item.dataset.io || "top 80%",
            once: true,
            onEnter: () => item.setAttribute("data-in", ""),
          }),
        );
        return () => {
          triggers.forEach((t) => t.kill());
          el.removeAttribute("data-live");
          items.forEach((item) => item.removeAttribute("data-in"));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );
}
