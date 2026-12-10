"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/SiteLink";
import { ArrowIcon } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { orSection } from "@/lib/links";
import { platform } from "@/content/platform";
import { useLive } from "./useLive";
import s from "./Teams.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;
type Key = (typeof platform.teams.cards)[number]["key"];

// ---------- One drawing a card, 620 × 400 ----------
const VIS: Record<Key, ReactNode> = {
  // Leaders: every branch, in one clear picture.
  leaders: (
    <svg viewBox="0 0 620 400" aria-hidden="true">
      <rect className={s.sheet} x="60" y="30" width="500" height="340" rx="34" />
      <path className={s.hair} d="M100 292H520" />
      {[70, 104, 88, 132, 118, 160, 190].map((h, i) => (
        <rect key={i} className={i === 6 ? s.colHot : s.col} x={108 + i * 59} y={292 - h} width="36" height={h} rx="12" style={vars({ "--i": i })} />
      ))}
      <rect className={s.word} x="100" y="66" width="150" height="16" rx="8" />
      <rect className={s.wordSoft} x="100" y="94" width="92" height="12" rx="6" />
      <rect className={s.okPill} x="424" y="62" width="96" height="36" rx="18" />
      <path className={s.okTick} d="m458 80 8 8 15-16" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} className={i === 6 ? s.dotHot : s.dot} cx={126 + i * 59} cy="328" r="7" />
      ))}
    </svg>
  ),
  // Data & ops: a pipeline, built and running.
  ops: (
    <svg viewBox="0 0 620 400" aria-hidden="true">
      {["M150 110C240 110 220 200 310 200", "M150 290C240 290 220 200 310 200", "M410 200C470 200 440 110 500 110", "M410 200C470 200 440 290 500 290"].map((d, i) => (
        <g key={d}>
          <path className={s.wire} d={d} />
          <path className={s.run} d={d} pathLength={100} style={vars({ "--i": i < 2 ? 0 : 1 })} />
        </g>
      ))}
      {[
        [50, 66],
        [50, 246],
        [500, 66],
        [500, 246],
      ].map(([x, y]) => (
        <g key={`${x}${y}`} className={s.box}>
          <rect x={x} y={y} width="100" height="88" rx="26" />
          <path d={`M${x + 26} ${y + 34}h48M${x + 26} ${y + 52}h30`} />
        </g>
      ))}
      <rect className={s.core} x="296" y="136" width="128" height="128" rx="38" />
      <path className={s.coreInk} d="m330 200 22 22 40-44" />
    </svg>
  ),
  // Developers: a machine, in code.
  devs: (
    <svg viewBox="0 0 620 400" aria-hidden="true">
      <rect className={s.term} x="50" y="26" width="520" height="348" rx="34" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className={s.termDot} cx={90 + i * 24} cy="66" r="7" />
      ))}
      <path className={s.termLine} d="M50 98H570" />
      {[
        [90, 130, 84, 1],
        [186, 130, 150, 0],
        [124, 166, 190, 0],
        [326, 166, 70, 2],
        [124, 202, 96, 1],
        [232, 202, 172, 0],
        [158, 238, 220, 0],
        [158, 274, 120, 2],
        [290, 274, 88, 0],
        [90, 310, 68, 1],
      ].map(([x, y, w, t], i) => (
        <rect key={i} className={t === 1 ? s.codeA : t === 2 ? s.codeB : s.code} x={x} y={y} width={w} height="14" rx="7" style={vars({ "--i": i })} />
      ))}
      <rect className={s.caret} x="172" y="306" width="4" height="22" rx="2" />
    </svg>
  ),
};

/**
 * Built for: three cards side by side, one per kind of team, each in its own material (white,
 * graphite, cobalt). A drawing in a window at the top, the words below; the whole card is the
 * link. They rise in one after another. (Three stacked full-width cards until 2026-12-10: too
 * much empty space, user.)
 */
export function Teams() {
  const root = useRef<HTMLElement>(null);
  const { teams: c } = platform;
  useLive(root);

  return (
    <section ref={root} id="teams" className={s.section} data-header="dark">
      <div className="container">
        <div className={s.head}>
          <Reveal>
            <p className="kicker">{c.eyebrow}</p>
          </Reveal>
          <SplitHeading>
            {c.title[0]} <em>{c.title[1]}</em>
          </SplitHeading>
        </div>

        <ul className={s.grid}>
          {c.cards.map((card, i) => (
            <li key={card.key} className={s.item} data-io="top 88%" style={vars({ "--i": i })}>
              <Link href={orSection(card.href)} className={s.card} data-key={card.key} data-cta={card.link} data-cta-location="platform-teams">
                <span className={s.window}>
                  <span className={s.vis}>{VIS[card.key]}</span>
                </span>
                <span className={s.body}>
                  <span className={s.kind}>{card.kind}</span>
                  <h3 className={s.title}>{card.title}</h3>
                  <span className={s.line}>{card.line}</span>
                  <span className={s.go}>
                    {card.link}
                    <span className={s.arrow} aria-hidden="true">
                      <ArrowIcon />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
