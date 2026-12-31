"use client";

import { useRef } from "react";
import { More } from "@/components/ui/More";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { platform } from "@/content/platform";
import s from "./Proof.module.scss";

// 160+ properties (user, 2026-12-11; was more than 500): 82 × 2 small squares, one each.
const COLS = 82;
const ROWS = 2;
const FIELD = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = (i % COLS) * 20 + 2;
  const y = Math.floor(i / COLS) * 20 + 2;
  return `M${x + 4} ${y}h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z`;
}).join("");

/**
 * Proof: a compact band (user, 2026-12-10: it was too big). The number on the left, what it means
 * beside it, the link on the right; under them the properties it was measured on, one small square
 * each. They light from the left as the number counts. The count runs once, by time, from the moment
 * the number comes into view: tied to the scroll it could rest on 59% or 69%, which nobody achieved.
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
        const tl = gsap.timeline({ defaults: { duration: 1.6, ease: "power2.out" }, scrollTrigger: { trigger: num, start: "top 96%", once: true } });
        tl.to(n, { v: c.value, onUpdate: () => (num.textContent = String(Math.round(n.v))) }, 0).fromTo(
          lit,
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)" },
          0,
        );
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
      <div className="container">
        <div className={s.band}>
          <span className={s.glow} aria-hidden="true" />
          <div className={s.row}>
            <p className={s.number}>
              <span className={s.value}>
                <span data-num>{c.value}</span>
                <i>{c.unit}</i>
              </span>
            </p>
            <div className={s.words}>
              <p className={s.label}>
                <span>{c.eyebrow}</span>
                {c.label}
              </p>
              <p className={s.line}>{c.line}</p>
            </div>
            <More href={c.href} location="platform-proof" className={s.link}>
              {c.link}
            </More>
          </div>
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
        </div>
      </div>
    </section>
  );
}
