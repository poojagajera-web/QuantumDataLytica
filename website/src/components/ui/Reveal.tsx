"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Animate each direct child in turn instead of the wrapper as one block. */
  stagger?: number;
  y?: number;
  rotateX?: number;
  start?: string;
  delay?: number;
};

/** Children rise out of depth (translateY + rotateX) as they enter the viewport. */
export function Reveal({ as: Tag = "div", children, className, stagger, y = 70, rotateX = -28, start = "top 88%", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger !== undefined ? Array.from(el.children) : [el];
      const mm = gsap.matchMedia();
      mm.add(MQ.reduce, () => {
        gsap.set(targets, { autoAlpha: 1 });
      });
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y, rotationX: rotateX, transformPerspective: 1000, transformOrigin: "50% 100%" },
          {
            autoAlpha: 1,
            y: 0,
            rotationX: 0,
            duration: 1.3,
            delay,
            stagger: stagger ?? 0,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start, once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal={stagger !== undefined ? "children" : "self"}>
      {children}
    </Tag>
  );
}
