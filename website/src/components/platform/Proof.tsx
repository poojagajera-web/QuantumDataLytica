"use client";

import { useRef } from "react";
import { More } from "@/components/ui/More";
import { Reveal } from "@/components/ui/Reveal";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { platform } from "@/content/platform";
import s from "./Proof.module.scss";

// More than 500 properties: 90 × 6 small squares, one each.
const COLS = 90;
const ROWS = 6;
const FIELD = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = (i % COLS) * 20 + 2;
  const y = Math.floor(i / COLS) * 20 + 2;
  return `M${x + 4} ${y}h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z`;
}).join("");

/**
 * 09 / Proof: one number, monumental, over the properties it was measured on, one small square
 * each. They light from the left as the number counts, as the section scrolls through.
 * (Hotel Switchboard: approved in the fact sheet, 2026-10-14.)
 */
export function Proof() {
  const root = useRef<HTMLElement>(null);
  const { proof: c } = platform;

  useGSAP(
    () => {
      const el = root.current;
      const num = el?.querySelector<HTMLElement>("[data-num]");
      const lit = el?.querySelector<SVGElement>("[data-lit]");
      if (!el || !num || !lit) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const n = { v: 0 };
        num.textContent = "0";
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 62%", end: "top 12%", scrub: 0.8 } });
        tl.to(n, { v: c.value, duration: 1, ease: "power1.out", onUpdate: () => (num.textContent = String(Math.round(n.v))) }, 0)
          .fromTo(lit, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "none" }, 0);
        return () => {
          num.textContent = String(c.value);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="proof" className={s.section} data-header="dark" aria-label={c.label}>
      <span className={s.glow} aria-hidden="true" />
      <div className={`container ${s.inner}`}>
        <Reveal>
          <p className="kicker">{c.eyebrow}</p>
        </Reveal>
        <p className={s.number}>
          <span className={s.value}>
            <span data-num>{c.value}</span>
            <i>{c.unit}</i>
          </span>
        </p>
        <div className={s.field} aria-hidden="true">
          <svg viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`}>
            <path className={s.base} d={FIELD} />
          </svg>
          <svg viewBox={`0 0 ${COLS * 20} ${ROWS * 20}`} data-lit>
            <defs>
              <linearGradient id="proof-lit" x1="0" x2="1">
                <stop offset="0" stopColor="#eef3ff" />
                <stop offset="0.45" stopColor="#9dbcff" />
                <stop offset="1" stopColor="#3d7eff" />
              </linearGradient>
            </defs>
            <path d={FIELD} fill="url(#proof-lit)" />
          </svg>
        </div>
        <Reveal className={s.foot} y={40} rotateX={0}>
          <p className={s.label}>{c.label}</p>
          <p className={s.line}>{c.line}</p>
          <More href={c.href} location="platform-proof">
            {c.link}
          </More>
        </Reveal>
      </div>
    </section>
  );
}
