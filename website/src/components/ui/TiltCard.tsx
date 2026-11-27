"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import s from "./TiltCard.module.scss";

type TiltCardProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  tilt?: number;
};

/**
 * Frosted glass card that lifts and tilts toward the pointer in 3D, with a glare
 * and a cobalt border glow that follow the cursor. Pointer devices only.
 */
export function TiltCard({ as: Tag = "div", children, className, tilt = 7 }: TiltCardProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });
      const lift = gsap.quickTo(el, "z", { duration: 0.7, ease: "power3.out" });
      gsap.set(el, { transformPerspective: 1100 });
      const lights = [...el.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c.hasAttribute("data-light"));
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rx((0.5 - py) * tilt);
        ry((px - 0.5) * tilt);
        // On the two light layers only, so the card's content never restyles.
        lights.forEach((l) => {
          l.style.setProperty("--mx", `${px * 100}%`);
          l.style.setProperty("--my", `${py * 100}%`);
        });
      };
      const enter = () => lift(24);
      const leave = () => {
        rx(0);
        ry(0);
        lift(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={[s.card, className].filter(Boolean).join(" ")}>
      <span className={s.pane} aria-hidden="true" />
      <span className={s.spot} data-light aria-hidden="true" />
      <span className={s.edge} data-light aria-hidden="true" />
      {children}
    </Tag>
  );
}
