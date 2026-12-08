"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";
import { watchLineSweep } from "@/lib/lineSweep";

type ScrubTextProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** ScrollTrigger range for the reveal. */
  start?: string;
  end?: string;
};

/**
 * Words light up from dim gray to white, one by one, as the text scrolls
 * through the viewport. Accent words (<em>) light up in their gradient.
 */
export function ScrubText({ as: Tag = "p", children, className, start = "top 80%", end = "bottom 45%" }: ScrubTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start, end, scrub: true } },
        );
        // The accent words share one gradient per line (lib/lineSweep).
        const stop = watchLineSweep(el, () => (split.words as HTMLElement[]).filter((w) => w.closest("em")));
        return () => {
          stop();
          split.revert();
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
