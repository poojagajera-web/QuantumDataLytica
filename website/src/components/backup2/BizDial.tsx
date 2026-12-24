import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { home } from "@/content/backup2/home";
import { ChartMark } from "./ChartMark";
import s from "./BizDial.module.scss";

/**
 * The instrument of the bill: a watch-grade dial. A polished steel bezel; a satin chapter ring
 * of sixty engraved ticks and four lume plots, one for each point (red while it is a limit,
 * green once solved); the bill as an arc, a full turn without QuantumDataLytica and as long as
 * its share of that with it; a porcelain face engraved with a guilloché rosette; the mark; and
 * the readings in the middle.
 *
 * Drawn on a 500-unit grid (`--u` is one unit), so the same dial stands full size in the
 * full-screen scene and small in the tile of 02's dashboard (`tile`, sized by its box);
 * the scene's dial closes onto the tile's exactly.
 *
 * Its parts build from custom properties (complete and solved by default): --a (the arc drawing
 * in), --fix (0, without; 1, with) and --lumes (how many points are solved). In the scene,
 * Hero.tsx sets them by scroll; in the tile they follow the panel's own (--in, --fix).
 */

const { bill } = home.connection;

// Where each benefit's lume plot sits (degrees, 0 at three o'clock, clockwise), by benefit: as
// in the dashboard, the first and third on the left, the others on the right.
export const SRC_DEG = [216, -36, 144, 36];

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
      {/* Its shadow on the paper, drawn once; and the light that comes up round it at the end. */}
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
      {/* The arc, from twelve o'clock; its end, a green bead. */}
      <span className={s.track} />
      <span className={s.arc} data-was="" data-bz="arcwas" />
      <span className={s.arc} data-bz="arc" />
      <span className={s.cap} />
      <span className={s.arm} data-bz="arm">
        <i />
      </span>
      {/* The lume plots: red, then green one by one as each point is solved. */}
      <svg className={s.lumes} viewBox="-250 -250 500 500" data-bz="lumes">
        {SRC_DEG.map((d, i) => (
          <g key={d} style={k(i)} transform={`rotate(${d})`}>
            <rect className={s.lumeWas} x="211" y="-3.5" width="18" height="7" rx="3.5" />
            <rect className={s.lume} x="211" y="-3.5" width="18" height="7" rx="3.5" />
          </g>
        ))}
      </svg>
      {/* The mark: it comes up in the middle of the scene's dial, and rises to twelve. */}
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
          <span data-was="">{bill.without}</span>
          <span data-now="">{bill.with}</span>
        </span>
        <span className={s.big}>
          <small>$</small>
          <b {...num}>{bill.after.toLocaleString("en-US")}</b>
        </span>
        <span className={s.chips}>
          <span className={s.chip} data-was="">
            <Icon name="clock" strokeWidth={2} />
            {bill.chip[0]}
          </span>
          <span className={s.chip} data-now="">
            <Icon name="arrowDown" strokeWidth={2.6} />
            {bill.chip[1]}
          </span>
        </span>
        <span className={s.rule} />
        <span className={s.health}>{bill.name}</span>
      </span>
    </div>
  );
}
