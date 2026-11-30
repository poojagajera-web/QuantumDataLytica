"use client";

import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { orSection } from "@/lib/links";
import { platform } from "@/content/platform";
import s from "./Pillars.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.pillars.cards)[number]["key"];

// ---------- What each pillar does, drawn 320 × 230 ----------

// Build: a block is carried onto the canvas and joins the flow.
const Designer = () => (
  <svg viewBox="0 0 320 230" aria-hidden="true">
    <path className={s.wire} d="M96 70C140 70 134 115 176 115M96 162C140 162 134 115 176 115" />
    <path className={s.wireNew} d="M236 115H262" pathLength={1} />
    <g className={s.node}>
      <rect x="26" y="50" width="70" height="40" rx="12" />
      <path d="M42 66h26M42 75h16" />
    </g>
    <g className={s.node}>
      <rect x="26" y="142" width="70" height="40" rx="12" />
      <path d="M42 158h26M42 167h16" />
    </g>
    <g className={s.nodeHot}>
      <rect x="176" y="92" width="60" height="46" rx="13" />
      <path d="m194 115 8 8 15-16" />
    </g>
    <g className={s.carried}>
      <rect x="262" y="95" width="48" height="40" rx="12" />
      <path d="M276 111h20M276 120h12" />
      <path className={s.cursor} d="m296 124 17 8-7.500 2.400-3.400 7.200z" />
    </g>
  </svg>
);

// Assemble: four blocks slide together until they touch.
const Machines = () => (
  <svg viewBox="0 0 320 230" aria-hidden="true">
    {[
      [84, 40, -1, -1],
      [164, 40, 1, -1],
      [84, 118, -1, 1],
      [164, 118, 1, 1],
    ].map(([x, y, dx, dy], i) => (
      <g key={i} className={s.block} data-hot={i === 3 || undefined} style={vars({ "--dx": dx, "--dy": dy })}>
        <rect x={x} y={y} width="72" height="70" rx="18" />
        {i === 0 && <path d="M106 64v22M120 58v34M134 70v16" />}
        {i === 1 && <path d="M184 66h32M184 76h22M184 86h28" />}
        {i === 2 && <path d="M104 142c16 0 14 11 26 11h10M104 164c16 0 14-11 26-11" />}
        {i === 3 && <path d="M184 168v-12M196 168v-24M208 168v-17M220 168v-32" />}
      </g>
    ))}
    <path className={s.joint} d="M156 75h8M156 153h8M120 110v8M200 110v8" />
  </svg>
);

// Automate: a day's dial, its runs, and a hand that sweeps past them.
const Schedule = () => (
  <svg viewBox="0 0 320 230" aria-hidden="true">
    {Array.from({ length: 48 }, (_, i) => {
      const a = (i * 7.5 * Math.PI) / 180;
      const r = i % 4 === 0 ? 74 : 79;
      const p = (k: number) => `${(160 + Math.sin(a) * k).toFixed(2)} ${(115 - Math.cos(a) * k).toFixed(2)}`;
      return <path key={i} className={i % 4 === 0 ? s.tickL : s.tick} d={`M${p(r)}L${p(86)}`} />;
    })}
    {[30, 105, 195, 285].map((deg, i) => {
      const a = (deg * Math.PI) / 180;
      return <circle key={deg} className={s.runDot} cx={(160 + Math.sin(a) * 60).toFixed(2)} cy={(115 - Math.cos(a) * 60).toFixed(2)} r="6" style={vars({ "--i": i })} />;
    })}
    <g className={s.hand}>
      <path className={s.sweep} d="M160 115V29A86 86 0 0 0 112.700 43z" />
      <path className={s.handLine} d="M160 115V40" />
    </g>
    <circle className={s.hub} cx="160" cy="115" r="5" />
  </svg>
);

// Watch: a day of runs; the scan finds the one that needs attention.
const BARS = [42, 58, 50, 66, 54, 72, 60, 78, 64, 88, 70, 82, 74, 92, 80, 96];
const Monitor = () => (
  <svg viewBox="0 0 320 230" aria-hidden="true">
    <path className={s.base} d="M24 186H296" />
    {BARS.map((h, i) => (
      <rect key={i} className={i === 9 ? s.barWarn : s.bar} x={28 + i * 17} y={186 - h} width="9" height={h} rx="4.500" style={vars({ "--i": i })} />
    ))}
    <g className={s.alert}>
      <path className={s.alertStem} d="M185.500 92V72" />
      <rect x="160" y="40" width="51" height="32" rx="10" />
      <path d="M185.500 48v9M185.500 62.500v.200" />
    </g>
    <path className={s.scan} d="M28 30V186" />
  </svg>
);

const VIS: Record<Key, ReactNode> = { designer: <Designer />, machines: <Machines />, schedule: <Schedule />, monitor: <Monitor /> };

const aim = (e: ReactPointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--fx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  el.style.setProperty("--fy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
};

/**
 * 01 / The platform: four tall cards, one per core feature, rising in from stepped heights.
 * The whole card is the link; on hover it floods to the light theme from the pointer, as the
 * homepage's boxes do. Each drawing plays while its card is in view.
 */
export function Pillars() {
  const root = useRef<HTMLElement>(null);
  const { pillars: c } = platform;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar]", el);
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        el.setAttribute("data-live", "");
        gsap.set(cards, { opacity: 0.004, y: (i) => 90 + (i % 4) * 46 });
        const batch = ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (els) => {
            gsap.to(els, { opacity: 1, y: 0, duration: 1.5, stagger: 0.09, ease: "expo.out", clearProps: "transform,opacity" });
            els.forEach((card, i) => gsap.delayedCall(0.35 + i * 0.09, () => card.setAttribute("data-in", "")));
          },
        });
        return () => {
          batch.forEach((t) => t.kill());
          el.removeAttribute("data-live");
          cards.forEach((card) => card.removeAttribute("data-in"));
          gsap.set(cards, { clearProps: "transform,opacity" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="platform" className={`section ${s.pillars}`} data-header="dark" data-glow>
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">{c.eyebrow}</p>
            </Reveal>
            <SplitHeading>
              {c.title[0]} <br className={s.br} />
              <em data-mid="">{c.title[1]}</em> {c.title[2]}
            </SplitHeading>
          </div>
          <Reveal className={s.lead} delay={0.1}>
            <p>{c.lead}</p>
          </Reveal>
        </div>

        <ul className={s.grid}>
          {c.cards.map((card, i) => (
            <li key={card.key} className={s.item} data-pillar>
              <Link href={orSection(card.href)} className={s.card} onPointerEnter={aim} onPointerLeave={aim} data-cta={card.link} data-cta-location="platform-pillars">
                <span className={s.flood} aria-hidden="true" />
                <span className={s.vis}>{VIS[card.key]}</span>
                <span className={s.kind}>
                  0{i + 1}
                  <i aria-hidden="true" />
                  {card.kind}
                </span>
                <h3 className={s.title}>{card.title}</h3>
                <p className={s.line}>{card.line}</p>
                <span className={s.go}>
                  {card.link}
                  <span className={s.arrow} aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <Reveal className={s.also}>
          <p>{c.alsoTitle}</p>
          <ul>
            {c.also.map((chip) => (
              <li key={chip.label}>
                <Link href={orSection(chip.href)}>{chip.label}</Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
