import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { ChartMark } from "./ChartMark";
import s from "./BizDial.module.scss";

/**
 * The instrument of "Your business": a watch-grade dial for the whole business. A polished
 * steel bezel; a satin chapter ring of sixty engraved ticks and eight lume plots, one for
 * each source (lit green once it is connected); the business's health as an arc, silver to
 * green; a porcelain face engraved with a guilloché rosette; the mark at twelve; and the
 * readings in the middle.
 *
 * Drawn on a 500-unit grid (`--u` is one unit), so the same dial stands full size in the
 * full-screen scene and small in the tile of 02's dashboard (`tile`, sized by its box);
 * the scene's dial closes onto the tile's exactly.
 *
 * Its parts build from custom properties (1, complete, by default): --a (the health arc,
 * 0 → 1 for 0 → 94) and --lumes (how many sources are lit). In the scene, Hero.tsx sets
 * them by scroll; in the tile they follow the panel's own draw-in (--in).
 */

// Where each source's lume plot sits (degrees, 0 at three o'clock, clockwise), by source:
// as in the hero's oval, the left-hand sources on the left, the right-hand on the right.
export const SRC_DEG = [192, 216, -36, -12, 168, 144, 36, 12];

const r2 = (n: number) => Math.round(n * 100) / 100;
const rad = (d: number) => (d * Math.PI) / 180;
const LUME_STEPS = new Set(SRC_DEG.map((d) => (((d % 360) + 360) % 360) / 6));
// Sixty engraved ticks (every fifth longer and heavier), leaving room for the lume plots.
const tick = (i: number, r0: number) => {
  const a = rad(i * 6);
  return `M${r2(Math.cos(a) * r0)} ${r2(Math.sin(a) * r0)}L${r2(Math.cos(a) * 228)} ${r2(Math.sin(a) * 228)}`;
};
const STEPS = Array.from({ length: 60 }, (_, i) => i).filter((i) => !LUME_STEPS.has(i));
const MINOR = STEPS.filter((i) => i % 5 !== 0).map((i) => tick(i, 221)).join("");
const MAJOR = STEPS.filter((i) => i % 5 === 0).map((i) => tick(i, 212)).join("");

const k = (n: number) => ({ "--k": n }) as CSSProperties;

export function BizDial({ tile = false }: { tile?: boolean }) {
  const num = tile ? { "data-pnum": "" } : { "data-bz-num": "" };
  return (
    <div className={s.dial} {...(tile ? { "data-tile": "", "data-tdial": "" } : { "data-bz": "dial" })} aria-hidden="true">
      {/* Its shadow on the paper, drawn once; and the light that comes up round it at 8 of 8. */}
      <span className={s.shadow} />
      <span className={s.halo} data-bz="halo" />
      {/* The bezel: polished steel, and the one sweep of light across it. */}
      <span className={s.bezel} />
      <span className={s.sweep} data-bz="sweep" />
      <span className={s.chapter} />
      <span className={s.face} />
      <span className={s.gui} data-bz="gui">
        <img src="/brand/guilloche.svg" alt="" width={372} height={372} decoding="async" />
      </span>
      <svg className={s.marks} viewBox="-250 -250 500 500">
        <path className={s.minor} d={MINOR} />
        <path className={s.major} d={MAJOR} />
        {SRC_DEG.map((d) => (
          <rect key={d} className={s.plot} x="211" y="-3.5" width="18" height="7" rx="3.5" transform={`rotate(${d})`} />
        ))}
      </svg>
      {/* The health arc, from twelve o'clock; its end, a green bead. */}
      <span className={s.track} />
      <span className={s.arc} data-bz="arc" />
      <span className={s.cap} />
      <span className={s.arm} data-bz="arm">
        <i />
      </span>
      {/* The lume plots, lit one by one as each source connects. */}
      <svg className={s.lumes} viewBox="-250 -250 500 500" data-bz="lumes">
        {SRC_DEG.map((d, i) => (
          <rect key={d} className={s.lume} style={k(i)} x="211" y="-3.5" width="18" height="7" rx="3.5" transform={`rotate(${d})`} />
        ))}
      </svg>
      {/* The mark at twelve. (In the tile it is where the core's own mark lands, in the
          merge into 02's dashboard.) */}
      <span className={s.logo} {...(tile ? { "data-pmark": "" } : { "data-bz": "logo" })}>
        <ChartMark tone="light" />
        {!tile && (
          <span className={s.shine}>
            <i data-bz="shine" />
          </span>
        )}
      </span>
      <span className={s.read} data-bz="read">
        <span className={s.label} data-bz="label">
          This month <i>·</i> Every branch
        </span>
        <span className={s.big}>
          <small>$</small>
          <b {...num} data-to="1.28" data-dec="2">
            1.28
          </b>
          <small>M</small>
        </span>
        <span className={s.chip} data-bz="chip">
          <Icon name="arrowDown" strokeWidth={2.6} />
          8.4% <em>vs last month</em>
        </span>
        <span className={s.rule} />
        <span className={s.health}>
          <b data-bz="score">94</b>
          <span>/ 100</span>
          <em data-bz="healthy">Healthy</em>
        </span>
      </span>
    </div>
  );
}
