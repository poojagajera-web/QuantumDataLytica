"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ScrubText } from "@/components/ui/ScrubText";
import { Reveal } from "@/components/ui/Reveal";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Automation.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.automation.cards)[number]["key"];

// Twenty-four hours round a dial; three runs on it.
const TICKS = Array.from({ length: 96 }, (_, i) => {
  const a = (i * 3.75 * Math.PI) / 180;
  const r0 = i % 4 === 0 ? 108 : 114;
  return `M${(150 + Math.sin(a) * r0).toFixed(2)} ${(150 - Math.cos(a) * r0).toFixed(2)}L${(150 + Math.sin(a) * 122).toFixed(2)} ${(150 - Math.cos(a) * 122).toFixed(2)}`;
}).join("");
const RUNS = [30, 90, 255];
// Twenty-four records round the loop.
const RECORDS = Array.from({ length: 24 }, (_, i) => i * 15);

const VIS: Record<Key, ReactNode> = {
  schedule: (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <circle className={s.face} cx="150" cy="150" r="132" />
      <path className={s.ticks} d={TICKS} />
      {RUNS.map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        return <circle key={deg} className={s.runDot} cx={(150 + Math.sin(a) * 90).toFixed(2)} cy={(150 - Math.cos(a) * 90).toFixed(2)} r="9" style={vars({ "--i": i })} />;
      })}
      <g className={s.hand}>
        <path className={s.sweep} d="M150 150V28A122 122 0 0 0 89 44.300z" />
        <path className={s.handLine} d="M150 150V46" />
      </g>
      <circle className={s.hub} cx="150" cy="150" r="7" />
    </svg>
  ),
  loop: (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <circle className={s.track} cx="150" cy="150" r="112" />
      <g className={s.records}>
        {RECORDS.map((deg) => {
          const a = (deg * Math.PI) / 180;
          return <rect key={deg} className={s.record} x="-9" y="-6" width="18" height="12" rx="4" transform={`translate(${(150 + Math.sin(a) * 112).toFixed(2)} ${(150 - Math.cos(a) * 112).toFixed(2)}) rotate(${deg})`} />;
        })}
      </g>
      <path className={s.done} d="M150 38A112 112 0 1 1 149.900 38" pathLength={1} />
      <rect className={s.gate} x="112" y="4" width="76" height="68" rx="20" />
      <path className={s.gateInk} d="M133 34a18 18 0 0 1 32-6m1-9v10h-10M167 42a18 18 0 0 1-32 6m-1 9V47h10" />
    </svg>
  ),
  nested: (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className={s.nest} style={vars({ "--i": i })}>
          <rect x="20" y="20" width="260" height="260" rx="44" />
          <circle cx="58" cy="58" r="9" />
          <path d="M76 58h48" />
          <circle cx="242" cy="242" r="9" />
          <path d="M176 242h48" />
        </g>
      ))}
    </svg>
  ),
};

/**
 * 05 / Automation: three ways to take routine work off the team's plate, each with a drawing
 * that keeps running: a day's dial, a loop of records through one step, and workflows inside
 * workflows. The whole card is the link. Then the claim, lit word by word.
 */
export function Automation() {
  const root = useRef<HTMLElement>(null);
  const { automation: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="automation" className={s.section} data-header="dark">
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">{c.eyebrow}</p>
            </Reveal>
            <SplitHeading>
              {c.title[0]} <br />
              <em>{c.title[1]}</em>
            </SplitHeading>
          </div>
          <Reveal className={s.lead} delay={0.1}>
            <p>{c.lead}</p>
          </Reveal>
        </div>

        <ul className={s.grid}>
          {c.cards.map((card, i) => (
            <li key={card.key} className={s.item} data-io="top 82%" style={vars({ "--i": i })}>
              <Link href={card.href} className={s.card} data-key={card.key} data-cta={card.kind} data-cta-location="platform-automation">
                <span className={s.vis}>{VIS[card.key]}</span>
                <span className={s.kind}>
                  0{i + 1}
                  <i aria-hidden="true" />
                  {card.kind}
                </span>
                <h3 className={s.title}>{card.title}</h3>
                <p className={s.line}>{card.line}</p>
                <span className={s.arrow} aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <ScrubText className={`statement ${s.statement}`}>
          {c.statement[0]} <em>{c.statement[1]}</em>
        </ScrubText>
      </div>
    </section>
  );
}
