"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Runs looping CSS animations only near the viewport. Every running loop keeps its
 * element on its own GPU layer and can pull overlapping content onto layers too: with
 * every section's loops running at once the homepage held ~500 layers, and on an
 * integrated GPU Chrome ran out of tile memory and drew parts of cards as black
 * squares. Once a block of the page is more than a screen away, its looping elements
 * get `data-parked`, which drops their animation in CSS (see _base.scss); the loops
 * start again from the top before the block scrolls back into view. One-off
 * animations are left alone.
 */
export function MotionBudget() {
  const pathname = usePathname();

  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>("#main > :not(script, style), body footer");
    const parked = new Map<Element, Element[]>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) {
            parked.get(target)?.forEach((el) => el.removeAttribute("data-parked"));
            parked.delete(target);
          } else if (!parked.has(target)) {
            const loops = new Set<Element>();
            for (const animation of target.getAnimations({ subtree: true })) {
              const effect = animation.effect as KeyframeEffect | null;
              if (effect?.target && effect.getComputedTiming().iterations === Infinity) loops.add(effect.target);
            }
            loops.forEach((el) => el.setAttribute("data-parked", ""));
            parked.set(target, [...loops]);
          }
        }
      },
      { rootMargin: "100% 0px" },
    );

    blocks.forEach((block) => io.observe(block));
    return () => {
      io.disconnect();
      parked.forEach((loops) => loops.forEach((el) => el.removeAttribute("data-parked")));
    };
  }, [pathname]);

  return null;
}
