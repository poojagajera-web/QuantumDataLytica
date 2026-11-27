import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { BizDial, SRC_DEG } from "./BizDial";
import s from "./Business.module.scss";

/**
 * "Your business", full screen: the end of the hero's story, where the dark story turns
 * into light. One instrument in the middle, a watch-grade dial for the whole business;
 * round it, calm now, the same eight sources the hero ringed in an oval, each joined to
 * its own lume plot on the dial by a fine thread. Above, the title; below, one clear
 * decision.
 *
 * Live (Hero.tsx sets data-live on the story), the central tile of 02's dashboard opens to
 * fill the screen, its dial growing into this one, and the scene builds by scroll: the mark
 * builds in at twelve, light crosses the steel, then the sources connect one by one (each
 * thread drawn, its plot lit, the health arc and the figure rising with every piece), and
 * at eight of eight the dial lights up and it ends on one clear decision. Scrolling on, it
 * all gathers and closes back into the tile. Without JS (or with reduced motion) it simply
 * follows 02, complete. All figures are mock figures in a UI.
 */

type Source = { icon: ReactNode; name: string; sub: string };

const r2 = (n: number) => Math.round(n * 100) / 100;

// Each source's plaque (its centre, from the dial's centre, px), by source: four a side,
// in a pair of parentheses round the dial, as in the hero's oval.
export const BIZ_SLOTS: [number, number][] = [
  [-598, -70],
  [-478, -204],
  [478, -204],
  [598, -70],
  [-598, 70],
  [-478, 204],
  [478, 204],
  [598, 70],
];
const PLAQUE_W = 256;
// Where each thread meets the dial: just outside the bezel, at its lume plot.
const NODE_R = 262;
const THREADS = BIZ_SLOTS.map(([x, y], i) => {
  const side = Math.sign(x);
  const x0 = x - (side * PLAQUE_W) / 2;
  const a = (SRC_DEG[i] * Math.PI) / 180;
  const nx = Math.cos(a) * NODE_R;
  const ny = Math.sin(a) * NODE_R;
  const len = Math.hypot(x0 - nx, y - ny);
  const d = `M${r2(x0)} ${y} C${r2(x0 - side * len * 0.45)} ${y} ${r2(nx + Math.cos(a) * len * 0.4)} ${r2(ny + Math.sin(a) * len * 0.4)} ${r2(nx)} ${r2(ny)}`;
  return { d, x0, y, nx: r2(nx), ny: r2(ny) };
});
// A fine scale engraved in the paper round the dial, like the outer ring of a watch.
const SCALE = Array.from({ length: 120 }, (_, i) => {
  const a = (i * 3 * Math.PI) / 180;
  const r1 = i % 5 === 0 ? 310 : 306;
  return `M${r2(Math.cos(a) * 300)} ${r2(Math.sin(a) * 300)}L${r2(Math.cos(a) * r1)} ${r2(Math.sin(a) * r1)}`;
}).join("");
// (The threads' box, round the dial's centre.)
const TW = 1440;
const TH = 620;

const STATS: [string, string][] = [
  ["7", "branches"],
  ["8", "sources"],
  ["0", "open issues"],
];

export function Business({ sources }: { sources: Source[] }) {
  return (
    <section className={s.biz} data-biz data-header="light" aria-labelledby="biz-title">
      {/* Live: the dark story dims behind the scene as it opens. */}
      <span className={s.scrim} data-biz-scrim aria-hidden="true" />
      <div className={s.clip} data-biz-clip>
        <div className={s.scene}>
          {/* The paper: cool porcelain, a faint white light from above, a faint green
              bloom behind the dial, and fine grain. */}
          <span className={s.paper} aria-hidden="true" />

          <header className={s.top} data-bz="title">
            <p className={s.eyebrow}>
              <i aria-hidden="true" />
              Live <span aria-hidden="true">·</span> All branches
            </p>
            <h2 id="biz-title" className={s.title}>
              Your business, <em>finally clear.</em>
            </h2>
          </header>

          {/* Everything round the dial is placed from its centre. */}
          <div className={s.orbit} data-bz-orbit>
            <svg
              className={s.threads}
              data-bz="threads"
              viewBox={`${-TW / 2} ${-TH / 2} ${TW} ${TH}`}
              width={TW}
              height={TH}
              aria-hidden="true"
            >
              <defs>
                {THREADS.map((t, i) => (
                  <linearGradient key={i} id={`biz-th-${i}`} gradientUnits="userSpaceOnUse" x1={t.x0} y1={t.y} x2={t.nx} y2={t.ny}>
                    <stop offset="0" stopColor="#9aa0aa" />
                    <stop offset="1" stopColor="#17a865" />
                  </linearGradient>
                ))}
              </defs>
              <circle className={s.ring} r="300" />
              <path className={s.scale} d={SCALE} />
              {THREADS.map((t, i) => (
                <g key={i} className={s.thread} data-bzt style={{ "--k": i } as CSSProperties}>
                  <path className={s.guide} d={t.d} />
                  <path className={s.silk} d={t.d} pathLength={1} stroke={`url(#biz-th-${i})`} />
                  <circle className={s.foot} cx={t.x0} cy={t.y} r="3" />
                  <circle className={s.node} cx={t.nx} cy={t.ny} r="4.5" />
                  <circle className={s.nodeOn} cx={t.nx} cy={t.ny} r="4.5" />
                </g>
              ))}
            </svg>

            <ul className={s.plaques} aria-label="Sources, all connected">
              {sources.map(({ icon, name, sub }, i) => {
                const [x, y] = BIZ_SLOTS[i];
                return (
                  <li
                    key={name}
                    className={s.plaque}
                    data-bzs
                    data-side={x < 0 ? "l" : "r"}
                    // Pinned at the edge its thread leaves from; it hugs its words.
                    style={{ left: x - (Math.sign(x) * PLAQUE_W) / 2, top: y } as CSSProperties}
                  >
                    <i className={s.pIcon} aria-hidden="true">
                      {icon}
                    </i>
                    <span className={s.pText}>
                      <b>{name}</b>
                      <em>{sub}</em>
                    </span>
                    <span className={s.pCheck} aria-hidden="true">
                      <Icon name="check" strokeWidth={3} />
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className={s.dialBox}>
              <BizDial />
            </div>
          </div>

          <p className={s.meta} data-bz="meta">
            {STATS.map(([n, label]) => (
              <span key={label}>
                <b>{n}</b> {label}
              </span>
            ))}
            <span className={s.updated}>
              <i aria-hidden="true" />
              Updated just now
            </span>
          </p>

          <div className={s.decision} data-bz="dec">
            <span className={s.decShadow} aria-hidden="true" />
            <span className={s.decLabel}>
              <i aria-hidden="true" />
              Clear decision
            </span>
            <p className={s.decText}>Restock 3 low items at Branch 2 before Friday.</p>
            <span className={s.review}>
              Review
              <Icon name="arrowDown" strokeWidth={2.2} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
