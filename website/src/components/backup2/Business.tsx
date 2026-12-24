import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/backup2/home";
import { BizDial, SRC_DEG } from "./BizDial";
import s from "./Business.module.scss";

/**
 * The bill, full screen: the end of the hero's story, where the dark story turns into light.
 * One instrument in the middle, a watch-grade dial; round it the four points, two a side, each
 * joined to its own lume plot on the dial by a fine thread. Above, the title; below, the result
 * in words.
 *
 * Live (Hero.tsx sets data-live on the story), the central tile of 02's dashboard opens to fill
 * the screen, its dial growing into this one with the bill on it as it is, and the scene builds
 * by scroll: the four limits come in, in red; the figure gives way to the mark, which builds in
 * the middle of the dial and rises to twelve as the bill runs down; then a thread runs out to
 * each point and solves it, and it ends on the result. Scrolling on, it all gathers and closes
 * back into the tile. Without JS (or with reduced motion) it simply follows 02, solved.
 */

type Point = { icon: ReactNode; was: string[]; now: string[] };

const { bill } = home.connection;

const r2 = (n: number) => Math.round(n * 100) / 100;

// Each benefit's plaque (its centre, from the dial's centre, px): two a side, as in the
// dashboard (first and third on the left).
export const BIZ_SLOTS: [number, number][] = [
  [-552, -152],
  [552, -152],
  [-552, 152],
  [552, 152],
];
const PLAQUE_W = 352;
// Where each thread meets the dial: just outside the bezel, at its lume plot.
const NODE_R = 262;
const THREADS = BIZ_SLOTS.map(([x, y], i) => {
  const side = Math.sign(x);
  const x0 = x - (side * PLAQUE_W) / 2;
  const a = (SRC_DEG[i] * Math.PI) / 180;
  const nx = Math.cos(a) * NODE_R;
  const ny = Math.sin(a) * NODE_R;
  const len = Math.hypot(x0 - nx, y - ny);
  const d = `M${r2(x0)} ${y} C${r2(x0 - side * len * 0.45)} ${y} ${r2(nx + Math.cos(a) * len * 0.26)} ${r2(ny + Math.sin(a) * len * 0.26)} ${r2(nx)} ${r2(ny)}`;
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

export function Business({ points }: { points: Point[] }) {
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
              {/* Whose bill it is (user, 2026-12-04). */}
              <img src={bill.client.logo} alt={bill.client.name} width={352} height={54} />
              <span aria-hidden="true">·</span>
              {bill.name}
            </p>
            <h2 id="biz-title" className={s.title}>
              {bill.title[0]} <em>{bill.title[1]}</em>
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

            <ul className={s.plaques} aria-label="Key benefits">
              {points.map(({ icon, was, now }, i) => {
                const [x, y] = BIZ_SLOTS[i];
                return (
                  <li
                    key={now[0]}
                    className={s.plaque}
                    data-bzs
                    data-side={x < 0 ? "l" : "r"}
                    // Pinned at the edge its thread leaves from.
                    style={{ left: x - (Math.sign(x) * PLAQUE_W) / 2, top: y } as CSSProperties}
                  >
                    <i className={s.pIcon} aria-hidden="true">
                      {icon}
                    </i>
                    <span className={s.pText}>
                      <span data-was="" aria-hidden="true">
                        <b>{was[0]}</b>
                        <em>{was[1]}</em>
                      </span>
                      <span data-now="">
                        <b>{now[0]}</b>
                        <em>{now[1]}</em>
                      </span>
                    </span>
                    <span className={s.pCheck} aria-hidden="true">
                      <Icon name="x" strokeWidth={3} />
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

          <div className={s.decision} data-bz="dec">
            <span className={s.decShadow} aria-hidden="true" />
            <span className={s.decLabel}>
              <i aria-hidden="true" />
              The result
            </span>
            <p className={s.decText}>{bill.result}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
