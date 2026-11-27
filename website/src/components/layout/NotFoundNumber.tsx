"use client";

import { useRef } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import s from "./NotFoundNumber.module.scss";

const LAYERS = 10;

/** Extruded "404" that turns toward the pointer. */
export function NotFoundNumber() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stack = root.current?.querySelector<HTMLElement>("[data-stack]");
      if (!stack) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(stack, { rotationY: -70, rotationX: 30, autoAlpha: 0, duration: 1.8, ease: "expo.out" });
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const rx = gsap.quickTo(stack, "rotationX", { duration: 1.2, ease: "power3.out" });
        const ry = gsap.quickTo(stack, "rotationY", { duration: 1.2, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          rx((e.clientY / window.innerHeight - 0.5) * -24);
          ry((e.clientX / window.innerWidth - 0.5) * 40);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.wrap} aria-hidden="true">
      <div className={s.stack} data-stack>
        {Array.from({ length: LAYERS }, (_, i) => (
          <span key={i} className={s.layer} style={{ "--i": i } as React.CSSProperties}>
            404
          </span>
        ))}
      </div>
    </div>
  );
}
