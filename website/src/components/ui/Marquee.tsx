"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import s from "./Marquee.module.scss";

type MarqueeProps = {
  items: ReactNode[];
  /** Seconds for one full loop at rest. */
  speed?: number;
  tone?: "light" | "dark" | "blue" | "dim";
  className?: string;
};

/**
 * One line set editorially: a light lead-in, an italic link word, and the payoff in a
 * silver italic with a cobalt full stop ("From scattered information / to / meaningful
 * action."). Pass it as a Marquee item.
 */
export function MarqueePhrase({ lead, link, payoff }: { lead: string; link: string; payoff: string }) {
  const stop = payoff.endsWith(".");
  return (
    <>
      <span className={s.lead}>{lead}</span>
      <span className={s.link}>{link}</span>
      <span className={s.payoff}>
        {stop ? payoff.slice(0, -1) : payoff}
        {stop && <span className={s.stop}>.</span>}
      </span>
    </>
  );
}

/** Infinite ticker that speeds up and reverses with scroll velocity. */
export function Marquee({ items, speed = 40, tone = "light", className }: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const loop = gsap.to(track.current, { xPercent: -50, duration: speed, ease: "none", repeat: -1 });
        let direction = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
          onUpdate: (self) => {
            direction = self.direction;
            const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
            gsap.to(loop, { timeScale: direction * (1 + boost), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: direction, duration: 1.4, delay: 0.25, ease: "power2.out" });
          },
        });
        return () => {
          st.kill();
          loop.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const sequence = (hidden: boolean) =>
    items.map((item, i) => (
      <span key={`${hidden}-${i}`} className={s.item} aria-hidden={hidden || undefined}>
        {item}
        {/* A four-point star, cut crisp: the pause between one line and the next. */}
        <svg className={s.star} viewBox="-10 -10 20 20" aria-hidden="true">
          <path d="M0 -10 C0.9 -2.6 2.6 -0.9 10 0 C2.6 0.9 0.9 2.6 0 10 C-0.9 2.6 -2.6 0.9 -10 0 C-2.6 -0.9 -0.9 -2.6 0 -10 Z" />
        </svg>
      </span>
    ));

  return (
    <div ref={root} className={[s.marquee, s[tone], className].filter(Boolean).join(" ")}>
      <div ref={track} className={s.track}>
        <div className={s.group}>{sequence(false)}</div>
        <div className={s.group} aria-hidden="true">
          {sequence(true)}
        </div>
      </div>
    </div>
  );
}
