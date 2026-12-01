"use client";

import { Fragment, useId, useRef, type CSSProperties } from "react";
import { gsap, keepCssTransforms, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { home } from "@/content/backup";
import { HeroClock } from "./HeroClock";
import { Solution } from "./Solution";
import { Business, BIZ_SLOTS } from "./Business";
import s from "./Hero.module.scss";

// Spaces sit between the word spans: a trailing space inside an inline-block collapses.
// Each word animates on its own, so a gradient can't span the line; with `sweep`, each
// word gets where it starts and ends along the line (`--g0`/`--g1`, by characters), and
// its own gradient picks up exactly that stretch of one gradient across the whole line.
const words = (text: string, offset: number, className: string, data?: boolean, sweep?: boolean) => {
  let at = 0;
  return text.split(" ").map((word, i, all) => {
    const style: Record<string, string | number> = { "--i": offset + i };
    if (sweep) {
      style["--g0"] = `${Math.round((at / text.length) * 100)}%`;
      style["--g1"] = `${Math.round(((at + word.length) / text.length) * 100)}%`;
    }
    at += word.length + 1;
    return (
      <Fragment key={i}>
        <span className={className} style={style as CSSProperties} data-rw={data || undefined}>
          {word}
        </span>
        {i < all.length - 1 ? " " : null}
      </Fragment>
    );
  });
};

const { hero, problem } = home;

// How each pill tilts in the plain heap (no JS, or reduced motion). Same order as
// problem.cards.
const PILE: [number, number, number][] = [
  [33, 27, -3], // Branch reports
  [44.6, 28.5, 2], // Spreadsheets
  [44.6, 63.5, -2], // Documents
  [56.2, 62.5, 3], // Handover notes
  [33, 64, 2], // Customer records
  [67.8, 27.5, 3], // Finance
  [56.2, 26.5, -2], // Feedback
  [67.8, 63.5, -3], // Inventory
];

// Two glyphs the shared icon set doesn't have.
const STAR = "M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z";
const BOX = "M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5 12 12l8.5-4.5M12 12v9";

type Kind = "bars" | "line" | "sheet" | "reviews" | "rows" | "stock" | "docs" | "note";

// Rounded so the server and the browser agree to the last digit (hydration).
const r4 = (n: number) => Math.round(n * 1e4) / 1e4;

// A card's headline figure: counted up as the card forms (render() rewrites the number;
// the server renders the final value, so it reads without JS). `bad`/`good` is the small
// note beside it, before and after the piece is connected; `fix` is the figure once it
// is (rolled in, like an odometer), and `unitOk` its unit then. All mock figures in a UI.
type Kpi = {
  to: number;
  dec?: number;
  pre?: string;
  suf?: string;
  unit: string;
  unitOk?: string;
  fix?: number;
  bad: string;
  good: string;
};

const fmt = (n: number, dec = 0) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

// Each piece of a chart draws in on its own beat: --k orders it, and the card's --in
// (0 → 1, from the scroll) sets how far along the whole card is.
const k = (n: number) => ({ "--k": n }) as CSSProperties;

// The mess. While a card's problem stands, the pieces of its chart are knocked out of
// place: shifted (x, y px), turned (r deg), some of them ghosted or doubled. Once it is
// solved they move back into line as the scroll solves the card (CSS, from the card's
// --hero-fix; `st` holds a piece back a little, 0 → 0.4, so they land one by one).
const mx = (x: number, y: number, r = 0, st?: number) =>
  ({ "--x": `${x}px`, "--y": `${y}px`, "--r": `${r}deg`, ...(st ? { "--st": st } : {}) }) as CSSProperties;

/** A small red "?" left where something doesn't add up (gone once it's solved). */
const Q = ({ at }: { at: CSSProperties }) => (
  <i className={s.zQ} style={at}>
    ?
  </i>
);

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const BARS = [0.58, 0.74, 0.66, 0.96, 0.7, 0.82, 0.62];
// Branch reports, in a mess: bars shifted, floating off the baseline, leaning, the wrong
// heights (x, y, r, height off by); the day labels shuffled (moved by whole slots), out
// of line. Sunday's gap stays where it is.
const BAR_MESS: [number, number, number, number][] = [
  [1, 0, 0, 0.2],
  [-1.5, -7, 0, -0.32],
  [2, 0, -10, 0.14],
  [-1, -3, 5, -0.4],
  [2.5, 0, 0, 0.3],
  [-2, -9, -5, -0.45],
  [1, 0, 6, 0],
];
const DAY_MESS: [number, number, number][] = [
  [3, -2, -10],
  [4, 1.5, 8],
  [-2, -1, -4],
  [1, 2, -6],
  [-3, 0.5, 12],
  [-3, -1.5, -5],
  [0, 0, 0],
];
// One bar and the gap after it (172px card, 13px padding, seven bars 5px apart).
const SLOT = (146 + 5) / 7;

// Spreadsheets: the same sheet saved four times, piled askew (name, size, x, y, r).
const FILES: [string, string, number, number, number][] = [
  ["Sales_final.xlsx", "2.4 MB", -3, -9, -2.5],
  ["Sales_final (1).xlsx", "2.4 MB", 6, 1, 2],
  ["sales_FINAL_v2.xlsx", "2.3 MB", -5, 11, -3.5],
  ["Copy of Sales.xlsx", "2.1 MB", 4, 21, 1.5],
];

// Feedback: who wrote in, jostled; stars uneven (y, r, size); messages piled up.
const PEOPLE: [string, number, number, number][] = [
  ["AK", 0, -3, -8],
  ["MR", -3, 2, 6],
  ["JL", 2, -1.5, -4],
  ["SP", -1, 3, 10],
];
const STARS: [number, number, number, number][] = [
  [1, -1.5, -16, 1.22],
  [1, 1, 12, 0.78],
  [1, -0.5, -24, 1.06],
  [1, 2, 18, 0.84],
  [0, -1, -9, 1.16],
];

// Finance: the month so far (viewBox 0 0 146 46). Solved, one smooth line through the
// points; in a mess, a jagged one, the points knocked off it and two strays.
const FIN_PTS: [number, number][] = [
  [4, 36],
  [26, 30],
  [48, 33],
  [70, 22],
  [92, 25],
  [112, 13],
];
const FIN_OPEN: [number, number] = [142, 8];
const FIN_SMOOTH = "M4 36 C12 34.5 18 30.5 26 30 S40 33.5 48 33 S62 23.5 70 22 S84 26.5 92 25 S104 15 112 13";
const FIN_JAG = "M4 33 L10 24 L15 37 L21 27 L27 39 L33 21 L39 35 L45 18 L51 33 L57 26 L63 39 L69 17 L75 31 L81 22 L87 36 L93 14 L99 29 L105 19 L112 13";
const FIN_AREA = `${FIN_SMOOTH} L112 46 L4 46 Z`;
const FIN_MESS: [number, number][] = [
  [2, -9],
  [-3, 8],
  [4, -10],
  [-2, 9],
  [3, -8],
];
const FIN_STRAY: [number, number][] = [
  [37, 6],
  [84, 42],
];

// Customer records: three customers from three systems. In a mess their links cross to
// the wrong system and one is broken; solved, each runs straight to its own (the link
// column is 88 × 46, rows centred at 7.5, 23 and 38.5).
const ROWS: { who: string; from: string; av: [number, number]; tag: [number, number, number]; dup?: [number, number] }[] = [
  { who: "AK", from: "CRM", av: [2, -1.5], tag: [-2, 1, -5], dup: [8, 3] },
  { who: "MR", from: "POS", av: [-2, 1.5], tag: [3, -1.5, 4] },
  { who: "JL", from: "Web", av: [3, -1], tag: [-1, 1.5, -3], dup: [9, 2.5] },
];
const LINKS: [string, string][] = [
  ["M0 7.5 C30 7.5 52 38.5 88 38.5", "M0 7.5 C30 7.5 52 7.5 88 7.5"],
  ["M0 23 C34 23 50 7.5 88 7.5", "M0 23 C34 23 50 23 88 23"],
  ["M0 38.5 C28 38.5 58 23 88 23", "M0 38.5 C28 38.5 58 38.5 88 38.5"],
];

// Documents: folders flung about (x, y, r); solved, a tidy grid in one library.
const FOLDERS: [string, number, number, number][] = [
  ["Ops", 2, -2, -11],
  ["Sales", 7, 11, 8],
  ["HR", 12, -4, -7],
  ["Finance", -4, 3, 8],
  ["Misc", 16, 2, -13],
];

// Handover notes: notes askew at odd heights, nodes off the line (x, y, r, node y,
// label y, label r).
const SHIFT_MESS: [number, number, number, number, number, number][] = [
  [-2, -5, -8, -3, 1, -6],
  [2, 3, 7, 2.5, -1, 5],
  [0, -2, 4, 3.5, 1.5, -4],
  [3, -1, -6, -2.5, -0.5, 7],
];

// Inventory: a half gauge (viewBox 0 0 92 50), centre 46 46, radius 38.
const G = { cx: 46, cy: 46, r: 38 };
const arc = (from: number, to: number) => {
  const p = (t: number): [number, number] => {
    const a = Math.PI * (1 - t);
    return [r4(G.cx + G.r * Math.cos(a)), r4(G.cy - G.r * Math.sin(a))];
  };
  const [x0, y0] = p(from);
  const [x1, y1] = p(to);
  return `M${x0} ${y0} A${G.r} ${G.r} 0 0 1 ${x1} ${y1}`;
};
const GAUGE_TICKS = Array.from({ length: 25 }, (_, i) => {
  const a = Math.PI * (1 - i / 24);
  const r0 = i % 6 === 0 ? 29 : 31;
  return `M${r4(G.cx + r0 * Math.cos(a))} ${r4(G.cy - r0 * Math.sin(a))}L${r4(G.cx + 33.5 * Math.cos(a))} ${r4(G.cy - 33.5 * Math.sin(a))}`;
}).join("");

/** The picture under a card's figure: a small chart that shows its problem. */
function Chart({ kind }: { kind: Kind }) {
  // (A card can be on the page twice, live and still: its gradient needs its own id.)
  const gid = `zfin${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  switch (kind) {
    // Branch reports: one bar a day; Sunday's report hasn't come in. In a mess the bars
    // float and lean and the days are shuffled; solved, all on one line, in order.
    case "bars":
      return (
        <span data-viz className={`${s.vz} ${s.zBars}`}>
          {BARS.map((h, i) => {
            const [x, y, r, hm] = BAR_MESS[i];
            const [slots, ly, lr] = DAY_MESS[i];
            return (
              <span key={i} className={s.zBar} style={{ "--h": h, ...k(i) } as CSSProperties} data-miss={i === 6 || undefined} data-top={i === 3 || undefined}>
                <i className={s.mx} style={{ ...mx(x, y, r, i * 0.03), "--hm": hm } as CSSProperties} />
                <em className={s.mx} style={mx(r4(slots * SLOT), ly, lr, 0.12 + i * 0.03)}>
                  {DAYS[i]}
                </em>
              </span>
            );
          })}
          <Q at={{ right: "3px", top: "-7px" }} />
        </span>
      );
    // Finance: the month so far; the last stretch isn't closed yet. In a mess the line is
    // jagged and the points are scattered off it; solved, one smooth line through them.
    case "line":
      return (
        <span data-viz className={`${s.vz} ${s.zLine}`}>
          <svg viewBox="0 0 146 46" preserveAspectRatio="none">
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#e6e8ec" stopOpacity="0.14" />
                <stop offset="1" stopColor="#e6e8ec" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className={s.zGridLines} d="M0 12.5 H146 M0 24.5 H146 M0 36.5 H146" />
            <rect className={s.zBand} x="104" y="0" width="16" height="46" rx="3" />
            <path className={s.zArea} d={FIN_AREA} fill={`url(#${gid})`} />
            <path className={s.zJag} d={FIN_JAG} pathLength={1} />
            <path className={s.zStroke} d={FIN_SMOOTH} pathLength={1} />
            <path className={s.zOpen} d={`M112 13 L${FIN_OPEN[0]} ${FIN_OPEN[1]}`} />
            {FIN_PTS.slice(0, -1).map(([x, y], i) => (
              <circle
                key={i}
                className={`${s.zPt} ${s.mx}`}
                cx={x}
                cy={y}
                r="1.6"
                style={{ ...k(i), ...mx(FIN_MESS[i][0], FIN_MESS[i][1], 0, 0.05 + i * 0.05) }}
              />
            ))}
            {FIN_STRAY.map(([x, y], i) => (
              <circle key={i} className={s.zStray} cx={x} cy={y} r="1.5" />
            ))}
          </svg>
          {/* The current point, in HTML so it stays round in the stretched chart. */}
          <i className={`${s.zNow} ${s.mx}`} style={{ left: `${(112 / 146) * 100}%`, top: `${(13 / 46) * 100}%`, ...mx(-4, 9, 0, 0.25) }} />
          <i className={s.zEnd} style={{ left: `${(FIN_OPEN[0] / 146) * 100}%`, top: `${(FIN_OPEN[1] / 46) * 100}%` }} />
          <Q at={{ left: "84%", top: "21px" }} />
        </span>
      );
    // Spreadsheets: the same sheet four times over, piled askew; solved, the copies fold
    // into the one source.
    case "sheet":
      return (
        <span data-viz className={`${s.vz} ${s.zFiles}`}>
          {FILES.map(([name, size, x, y, r], i) => (
            <span key={name} className={`${s.zFile} ${s.mx}`} style={{ ...k(i), ...mx(x, y, r, i * 0.06) }} data-dup={i > 0 || undefined}>
              <i className={s.zXls}>
                <b />
                <b />
                <b />
              </i>
              <b className={s.zFname}>{name}</b>
              <em>{size}</em>
              <span className={s.zMark} />
            </span>
          ))}
          <span className={s.zMerged}>
            <Icon name="check" strokeWidth={3} />
            {FILES.length - 1} copies merged
          </span>
        </span>
      );
    // Feedback: who wrote in, and their messages piled up unread, the stars all askew;
    // solved, one tidy row and the newest message answered.
    case "reviews":
      return (
        <span data-viz className={`${s.vz} ${s.zReviews}`}>
          <span className={s.zPeople}>
            {PEOPLE.map(([who, x, y, r], i) => (
              <i key={who} className={s.mx} style={{ ...k(i), ...mx(x, y, r, i * 0.04) }}>
                {who}
              </i>
            ))}
            <b className={s.mx} style={mx(3, -2.5, 7, 0.16)}>
              +18
            </b>
            <span className={s.zStars}>
              {STARS.map(([on, y, r, sc], i) => (
                <svg
                  key={i}
                  viewBox="0 0 24 24"
                  className={s.mx}
                  style={{ ...mx(0, y, r, 0.1 + i * 0.05), "--sc": sc } as CSSProperties}
                  data-on={on || undefined}
                >
                  <path d={STAR} />
                </svg>
              ))}
            </span>
          </span>
          <span className={s.zThread}>
            {/* Two older messages, still unread, under the newest (gone once answered). */}
            <span className={`${s.zMsg} ${s.zGhost} ${s.mx}`} style={mx(-7, -6, -3.5)}>
              <i style={{ "--w": "70%" } as CSSProperties} />
              <i style={{ "--w": "44%" } as CSSProperties} />
              <b className={s.zBadge}>9</b>
            </span>
            <span className={`${s.zMsg} ${s.zGhost} ${s.mx}`} style={mx(9, -3.5, 3, 0.06)}>
              <i style={{ "--w": "62%" } as CSSProperties} />
              <i style={{ "--w": "50%" } as CSSProperties} />
              <b className={s.zBadge}>6</b>
            </span>
            <span className={`${s.zMsg} ${s.mx}`} style={{ ...k(4), ...mx(3, 2, 1.5, 0.12) }}>
              <i style={{ "--w": "78%" } as CSSProperties} />
              <i style={{ "--w": "52%" } as CSSProperties} />
              <em>
                <span data-b>Unread</span>
                <span data-g>Replied</span>
              </em>
              <b className={s.zBadge}>3</b>
            </span>
          </span>
        </span>
      );
    // Customer records: three customers, each from a different system. In a mess the
    // links cross to the wrong systems, one is broken and two customers are on file
    // twice; solved, each runs straight to its own.
    case "rows":
      return (
        <span data-viz className={`${s.vz} ${s.zRows}`}>
          <svg className={s.zLinks} viewBox="0 0 88 46" preserveAspectRatio="none">
            {LINKS.map(([mess, ok], i) => (
              <Fragment key={i}>
                <path className={s.zTangle} d={mess} style={k(i)} data-broken={i === 2 || undefined} />
                <path className={s.zStraight} d={ok} style={k(i)} />
              </Fragment>
            ))}
          </svg>
          {ROWS.map(({ who, from, av, tag, dup }, i) => (
            <span key={who} className={s.zRow} style={k(i)} data-off={i === 2 || undefined}>
              <i className={`${s.zAv} ${s.mx}`} style={mx(av[0], av[1], 0, i * 0.05)}>
                {who}
                {dup && (
                  <b className={s.mx} style={mx(dup[0], dup[1], 0, 0.1)}>
                    {who}
                  </b>
                )}
              </i>
              <span />
              <em className={s.mx} style={mx(tag[0], tag[1], tag[2], 0.15 + i * 0.05)}>
                {from}
              </em>
              <i className={s.zDot} />
            </span>
          ))}
          <Q at={{ left: "56%", top: "26px" }} />
        </span>
      );
    // Documents: folders flung about, one doubled, a file loose among them; solved, a
    // tidy grid in one library, the loose file filed.
    case "docs":
      return (
        <span data-viz className={`${s.vz} ${s.zDocs}`}>
          <i className={s.zLib} aria-hidden="true">
            <em>Library</em>
          </i>
          {FOLDERS.map(([name, x, y, r], i) => (
            <span
              key={name}
              className={`${s.zChip} ${s.mx}`}
              style={{ ...k(i), ...mx(x, y, r, i * 0.05) }}
              data-odd={i === 4 || undefined}
              data-twin={i === 1 ? name : undefined}
            >
              <i />
              {name}
            </span>
          ))}
          <span className={s.zLoose}>
            <i />
            Q3 report.pdf
          </span>
          <Q at={{ left: "73%", top: "-7px" }} />
        </span>
      );
    // Handover notes: four shifts on a line; the night shift's note is missing. In a mess
    // the notes sit askew and the nodes off the line; solved, all square.
    case "note":
      return (
        <span data-viz className={`${s.vz} ${s.zShifts}`}>
          <i className={s.zTrack} />
          {["06:00", "14:00", "22:00", "06:00"].map((t, i) => {
            const [x, y, r, ny, ty, tr] = SHIFT_MESS[i];
            return (
              <span key={i} className={s.zShift} style={k(i)} data-miss={i === 2 || undefined}>
                <span className={`${s.zNote} ${s.mx}`} style={mx(x, y, r, i * 0.06)}>
                  <i />
                  <i />
                  {i === 2 && <b>?</b>}
                </span>
                <i className={`${s.zNode} ${s.mx}`} style={mx(0, ny, 0, 0.12 + i * 0.05)} />
                <em className={s.mx} style={mx(0, ty, tr, 0.2 + i * 0.04)}>
                  {t}
                </em>
              </span>
            );
          })}
        </span>
      );
    // Inventory: a gauge of stock on hand. In a mess two needles disagree, the fill runs
    // low and red, and two counts contradict each other; solved, one reading, today.
    case "stock":
      return (
        <span data-viz className={`${s.vz} ${s.zStock}`}>
          <svg className={s.zGauge} viewBox="0 0 92 50">
            <path className={s.zTicks} d={GAUGE_TICKS} />
            <path className={s.zTrackArc} d={arc(0, 1)} />
            <path className={s.zLow} d={arc(0, 0.18)} pathLength={1} />
            <path className={s.zFill} d={arc(0.2, 0.62)} pathLength={1} />
            <path className={s.zNeedleB} d="M46 46 L46 15" />
            <path className={s.zNeedle} d="M46 46 L46 15" />
            <circle className={s.zHub} cx="46" cy="46" r="2.2" />
          </svg>
          <span className={s.zCount}>
            <em>Last count</em>
            <b>
              <span data-b className={s.mx} style={mx(-1, 1, -4, 0.1)}>
                3 days ago
              </span>
              <span data-g>Today</span>
              <span className={`${s.zClash} ${s.mx}`} style={mx(7, -27, -5)}>
                Last week
                <svg viewBox="0 0 40 8" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M1 5 L6 2 L10 6 L15 2 L19 6 L24 2 L28 6 L33 2 L39 5" />
                </svg>
              </span>
            </b>
          </span>
          <Q at={{ right: "2px", top: "8px" }} />
        </span>
      );
  }
}

// The eight kinds of information in "The reality" (`to` is its card there), in their
// order round the hero's ring. Each circles the ring as a name, and on scroll becomes
// its glass widget, which is carried into the heap.
type Spec = {
  to: number;
  icon: IconName | { d: string };
  sub: string;
  kind: Kind;
  kpi: Kpi;
};

const WIDGETS: Spec[] = [
  { to: 0, icon: "building", sub: "Weekly summary", kind: "bars", kpi: { to: 6, fix: 7, unit: "of 7 reports in", bad: "1 late", good: "All in" } },
  { to: 1, icon: "sheet", sub: "Sales sheet", kind: "sheet", kpi: { to: 2481, unit: "rows", bad: "3 copies", good: "1 source" } },
  { to: 6, icon: { d: STAR }, sub: "Guest reviews", kind: "reviews", kpi: { to: 4.6, dec: 1, unit: "avg rating", bad: "18 unread", good: "All read" } },
  {
    to: 5,
    icon: "coin",
    sub: "This month",
    kind: "line",
    kpi: { to: 48.2, dec: 1, pre: "$", suf: "K", unit: "so far", unitOk: "booked", bad: "Not closed", good: "Closed" },
  },
  { to: 4, icon: "users", sub: "Customer list", kind: "rows", kpi: { to: 1284, unit: "customers", bad: "1 unlinked", good: "All linked" } },
  { to: 2, icon: "doc", sub: "Shared folders", kind: "docs", kpi: { to: 342, unit: "files", bad: "9 folders", good: "1 library" } },
  { to: 3, icon: "note", sub: "Shift handover", kind: "note", kpi: { to: 3, fix: 4, unit: "of 4 shifts logged", bad: "1 missing", good: "All logged" } },
  { to: 7, icon: { d: BOX }, sub: "Stock levels", kind: "stock", kpi: { to: 62, suf: "%", unit: "in stock", bad: "3 items low", good: "Up to date" } },
];

// How each card's note sits while the problem stands: slapped on askew, like a sticker.
const NOTE_TILT = [-5, 4, -3, 5, -4, 3, -6, 4];

// ---------- The ring ----------
// A ring seen in perspective under the call to action (an ellipse: rx is a share of the
// frame's width, ry a share of rx). Its centre sits `lift` px above the frame's foot.
// Angles are measured with y pointing down: 90° is the front of the ring (nearest,
// largest, brightest), 270° the back. The names turn slowly, the front moving left to
// right; none starts dead centre at the back, right under the buttons.
const ORBIT = { rx: 0.4, ry: 0.14, lift: 178, period: 84, start: 22.5 };
const TAU = Math.PI * 2;
const START = WIDGETS.map((_, i) => ((ORBIT.start + i * 45) * Math.PI) / 180);
// How near a point on the ring is (0 at the back, 1 at the front), and what that does.
const nearness = (a: number) => (Math.sin(a) + 1) / 2;
const scaleAt = (f: number) => 0.8 + 0.2 * f;
const alphaAt = (f: number) => 0.3 + 0.7 * f;

// The ring and its dial are drawn on a circle of radius U that the SVG stretches into the
// ellipse, so the ticks foreshorten like a real dial seen at an angle. (Radius U, not 1:
// Chrome sizes a non-scaling stroke's bounds in user units, so at radius 1 a 1px line
// swells the ring's layer to twice the frame's width.)
const U = 1000;
const TICKS = Array.from({ length: 120 }, (_, k) => {
  const a = (k * 3 * Math.PI) / 180;
  const r0 = k % 10 === 0 ? 0.9 : 0.935;
  return `M${r4(Math.cos(a) * r0 * U)} ${r4(Math.sin(a) * r0 * U)}L${r4(Math.cos(a) * 0.96 * U)} ${r4(Math.sin(a) * 0.96 * U)}`;
}).join("");

/**
 * A name on the ring: a dot on the line and the name beside it. Placed by CSS from its
 * start angle (so it reads without JS); JS then turns the ring. Three nested layers:
 * the ring's motion, the scroll morph, and the CSS entrance, so none overrides another.
 */
function RingName({ spec, i }: { spec: Spec; i: number }) {
  const a = START[i];
  const f = nearness(a);
  const vars = { "--c": r4(Math.cos(a)), "--s": r4(Math.sin(a)), "--k": r4(scaleAt(f)), "--o": r4(alphaAt(f)) };
  return (
    <span className={s.o} data-o style={vars as CSSProperties}>
      <span className={s.oIn} data-oin>
        <span className={s.oFx} data-ofx style={{ "--i": i } as CSSProperties}>
          <MiniHead spec={spec} />
        </span>
      </span>
    </span>
  );
}

/** The ring line and its dial; the gradient keeps the back faint and lights the front. */
function RingArt() {
  return (
    <svg className={s.ring} viewBox={`${-U} ${-U} ${2 * U} ${2 * U}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="hero-ring" x1="0" y1={-U} x2="0" y2={U} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#e2e5ea" stopOpacity="0.42" />
        </linearGradient>
      </defs>
      <ellipse className={s.ringLine} cx="0" cy="0" rx={U} ry={U} stroke="url(#hero-ring)" />
      <path className={s.ringTicks} d={TICKS} stroke="url(#hero-ring)" />
    </svg>
  );
}

/** The glyph of a kind of information: a shared icon, or one of the two drawn here. */
function WidgetIcon({ spec }: { spec: Spec }) {
  return typeof spec.icon === "string" ? (
    <Icon name={spec.icon} />
  ) : (
    <svg viewBox="0 0 24 24" fill="none">
      <path d={spec.icon.d} stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A glass widget, a small dashboard of its own: header, a headline figure, a chart that
 * shows its problem, and its status. The card is drawn at its full-screen size (CSS
 * zoom, so it stays crisp) and only ever scaled down. `still` is the solved card shown
 * in 02 without JS (or with reduced motion); the live one is wrapped by Widget.
 */
function Card({ spec, order, still }: { spec: Spec; order: number; still?: boolean }) {
  const card = problem.cards[spec.to];
  const { kpi } = spec;
  return (
    <div
      className={s.w}
      data-card={still ? undefined : ""}
      data-state={still ? "ok" : undefined}
      style={{ "--d": `${order * -0.85}s`, "--nt": `${NOTE_TILT[order]}deg` } as CSSProperties}
      aria-hidden={still ? undefined : true}
    >
      {/* The beam: a turning light seen only through a hairline ring at the edge. */}
      <span className={s.wBeam} aria-hidden="true">
        <i />
      </span>
      {/* One soft green scan over the card as it snaps into order (live only). */}
      {!still && (
        <span className={s.wScan} aria-hidden="true">
          <i />
        </span>
      )}
      <div className={s.wHead} data-whead={still ? undefined : ""}>
        <span className={s.wIcon} data-wicon={still ? undefined : ""} aria-hidden="true">
          <WidgetIcon spec={spec} />
        </span>
        <span>
          <span className={s.wTitle} data-wtitle={still ? undefined : ""}>
            {card.title}
          </span>
          <span className={s.wSub}>{spec.sub}</span>
        </span>
      </div>
      <span className={s.wMenu} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className={s.wKpi}>
        <span className={s.wNum}>
          {kpi.pre && <small>{kpi.pre}</small>}
          {kpi.fix !== undefined && !still ? (
            // Solved, the figure rolls on to its new value, like an odometer.
            <span className={s.wRoll}>
              <b data-num={kpi.to} data-dec={kpi.dec ?? 0}>
                {fmt(kpi.to, kpi.dec)}
              </b>
              <b className={s.wRollTo}>{fmt(kpi.fix, kpi.dec)}</b>
            </span>
          ) : (
            <b data-num={still ? undefined : kpi.to} data-dec={still ? undefined : (kpi.dec ?? 0)}>
              {fmt(still ? (kpi.fix ?? kpi.to) : kpi.to, kpi.dec)}
            </b>
          )}
          {kpi.suf && <small>{kpi.suf}</small>}
        </span>
        <span className={s.wUnit}>
          {kpi.unitOk ? (
            <>
              <span data-b>{kpi.unit}</span>
              <span data-g>{kpi.unitOk}</span>
            </>
          ) : (
            kpi.unit
          )}
        </span>
        <span className={s.wNote}>
          <span data-b>{kpi.bad}</span>
          <span data-g>{kpi.good}</span>
        </span>
      </span>
      <Chart kind={spec.kind} />
      {/* Its status, under the picture: the problem in red until the piece is
          connected, then "Connected" in green (data-state="ok" on the card). */}
      <span className={s.wStat}>
        <span className={s.wBad}>
          <i />
          {card.tag}
        </span>
        <span className={s.wOk}>
          <Icon name="check" strokeWidth={3} />
          {home.connection.connected}
        </span>
      </span>
    </div>
  );
}

/**
 * A live widget. Hidden in the hero: on scroll its name flies in from the ring to its
 * title and the card forms round it (its figure counts up and its chart draws in), then
 * all eight fill the screen, gather into a ring round "The reality", connect to the core,
 * and fly into their places in the dashboard of 02. A thin beam of light circles its
 * border in its state colour while it stands.
 */
function Widget({ spec, order }: { spec: Spec; order: number }) {
  return (
    <div className={s.m} data-m data-order={order} aria-hidden="true">
      {/* Its green glow once solved: drawn once, behind the card, and only faded (live
          only; not there at all until the card is solved). */}
      <span className={s.mGlow} data-mglow />
      {/* A soft pool of light under it while it is lifted to be solved (live only). */}
      <span className={s.mPool} data-mpool />
      <div className={s.mIn} data-min>
        <Card spec={spec} order={order} />
      </div>
    </div>
  );
}

/** A name in flight from the ring to its widget's title (live only). */
function FlyName({ spec }: { spec: Spec }) {
  return (
    <span className={s.ft} data-ft aria-hidden="true">
      <span className={s.ftIn}>
        <MiniHead spec={spec} />
      </span>
    </span>
  );
}

/**
 * A card's header in miniature: its icon tile, its name and what it holds, in the card
 * header's own proportions (em of its font size), so one uniform scale carries it
 * exactly onto the card. On the hero's ring, and in flight from there to its card.
 */
function MiniHead({ spec }: { spec: Spec }) {
  return (
    <span className={s.hd}>
      <span className={s.hdIcon} data-hdicon>
        <WidgetIcon spec={spec} />
      </span>
      <span className={s.hdText}>
        <span className={s.hdTitle}>{problem.cards[spec.to].title}</span>
        <span className={s.hdSub}>{spec.sub}</span>
      </span>
    </span>
  );
}

// The eight cards, solved, for 02 without JS (live, the hero's own cards fly in).
const STILL_CARDS = WIDGETS.map((spec, i) => <Card key={spec.to} spec={spec} order={i} still />);
// Their glyphs, names and subtitles, for the sources round "Your business", full screen.
const SOURCE_ITEMS = WIDGETS.map((spec) => ({ icon: <WidgetIcon spec={spec} />, name: problem.cards[spec.to].title, sub: spec.sub }));

/**
 * Hero and "The reality" share one sticky stage. The hero is a near-black frame with a
 * hint of cobalt, fine grain and column lines; under the buttons, the eight kinds of
 * business information circle a ring by name. Scrolling stops the ring, and slowly each
 * name lifts off and flies into the title of its own glass widget as the card forms
 * round it, until the eight fill the screen. Scrolling on, the cards gather into a ring
 * round "Your business isn't short on data. It's short on clarity.", each stamped with
 * its verdict, and the takeaway replaces them. The hero renders on first paint with pure
 * CSS; GSAP only turns the ring and adds the scroll story.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const line1 = hero.titleLine1.split(" ");

  useGSAP(
    () => {
      const story = root.current;
      const stage = story?.querySelector<HTMLElement>("[data-stage]");
      const frame = story?.querySelector<HTMLElement>("[data-frame]");
      if (!story || !stage || !frame) return;
      const q = <T extends Element = HTMLElement>(sel: string) => story.querySelector<T & HTMLElement>(sel);
      const items = gsap.utils.toArray<HTMLElement>("[data-m]", story);
      const mm = gsap.matchMedia();

      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        // Switch to the sticky stage. Above the fold nothing moves: the hero looks the
        // same in both layouts, so this never flashes.
        story.setAttribute("data-live", "");
        const anchor = q("[data-anchor]");
        const hub = q("[data-hub]");
        const par = q("[data-orbit]");
        const morph = q("[data-morph]");
        const bead = q("[data-bead]");
        const names = gsap.utils.toArray<HTMLElement>("[data-o]", story);
        const ins = names.map((n) => n.querySelector<HTMLElement>("[data-oin]")!);
        const fxs = names.map((n) => n.querySelector<HTMLElement>("[data-ofx]")!);
        const flys = gsap.utils.toArray<HTMLElement>("[data-ft]", story);
        const grows = items.map((m) => m.querySelector<HTMLElement>("[data-min]")!);
        // Each card's header (icon, title, sub): shown once its flying header has landed.
        const heads = items.map((m) => m.querySelector<HTMLElement>("[data-whead]")!);
        // 02 / Bring it together: the core, its connectors, and the ledger.
        const sol = q("[data-solution]");
        const core = q("[data-core]");
        const panel = q("[data-panel]");
        const wframe = q("[data-wframe]");
        const wbar = q("[data-wbar]");
        const wave = q("[data-wave]");
        const litEl = q("[data-core-lit]");
        // The glint that sweeps the logo once all eight are solved.
        const shineBand = q("[data-shine-band]");
        const glows = items.map((m) => m.querySelector<HTMLElement>("[data-mglow]")!);
        const pools = items.map((m) => m.querySelector<HTMLElement>("[data-mpool]")!);
        // The core's chart mark (it builds in), its glow and counter (they fade as the mark
        // flies into the dashboard), and the emblem of 02's central panel, where it lands.
        const coreSvg = core?.querySelector<SVGSVGElement>("[data-core-mark] svg") ?? null;
        const coreGlow = (core?.firstElementChild as HTMLElement | null) ?? null;
        const pmark = q("[data-pmark]");
        const pmarkSvg = pmark?.querySelector<SVGSVGElement>("svg") ?? null;
        const countEl = q("[data-count]");
        const countPill = countEl?.parentElement ?? null;
        const links = gsap.utils.toArray<HTMLElement>("[data-link]", story);
        const lines = links.map((l) => l.querySelector<HTMLElement>("[data-link-line]")!);
        const pulses = links.map((l) => gsap.utils.toArray<HTMLElement>("[data-pulse]", l));
        const nodes = links.map((l) => l.querySelector<HTMLElement>("[data-node]")!);
        const ends = links.map((l) => l.querySelector<HTMLElement>("[data-end]")!);
        // The cells of the dashboard the cards fly into, and its central panel's figure.
        const cells = gsap.utils.toArray<HTMLElement>("[data-cell]", story);
        const pnum = q("[data-pnum]");
        // "Your business", full screen: the scene, its clip, the scrim behind it, and the
        // parts that build by scroll; and the dial of 02's central tile, which the scene's
        // own dial grows out of as it opens and closes back onto at the end.
        const biz = q("[data-biz]");
        const bizClip = q("[data-biz-clip]");
        const bizScrim = q("[data-biz-scrim]");
        const bzPart = (n: string) => biz?.querySelector<HTMLElement>(`[data-bz="${n}"]`) ?? null;
        const bzNum = biz?.querySelector<HTMLElement>("[data-bz-num]") ?? null;
        const bzDial = bzPart("dial");
        const bzOrbit = biz?.querySelector<HTMLElement>("[data-bz-orbit]") ?? null;
        const tDial = q("[data-tdial]");
        const bzSrcs = biz ? Array.from(biz.querySelectorAll<HTMLElement>("[data-bzs]")) : [];
        const bzThreads = biz ? Array.from(biz.querySelectorAll<SVGGElement>("[data-bzt]")) : [];
        if (!hub || !par || !morph || !items.length || !sol || !core || !panel || !wave || !litEl || cells.length < items.length) return;
        // Placed by CSS translate (centred, or pinned by an edge) and moved by GSAP as well.
        keepCssTransforms([...bzSrcs, bzPart("dec"), wave, litEl, ...glows]);
        sol.setAttribute("data-live", "");

        // ---- The cards' own geometry ----
        // Measured once, with every card at rest on its anchor (the stage's top left):
        // its size, where its title starts (left edge, middle) from its centre, and how much
        // larger the title is than a name on the ring.
        const mr = morph.getBoundingClientRect();
        const cr = items[0].querySelector<HTMLElement>("[data-card]")!.getBoundingClientRect();
        const ir = items[0].querySelector<HTMLElement>("[data-wicon]")!.getBoundingClientRect();
        const fr0 = flys[0].querySelector<HTMLElement>("[data-hdicon]")!.getBoundingClientRect();
        const cw = cr.width;
        const ch = cr.height;
        // Where the card's icon tile starts (left edge, middle) from the card's centre, and
        // how much larger it is than the icon of a header on the ring (the whole header
        // flies as one, in the same proportions).
        const headDX = ir.left - mr.left;
        const headDY = ir.top + ir.height / 2 - mr.top;
        const headScale = ir.height / (fr0.height || 1);
        const ringIcon = fr0.width;
        // Each card's glow sits just round its bezel (the halo is its shadow, outside it).
        glows.forEach((g, gi) => {
          g.style.width = `${cw + 18}px`;
          pools[gi].style.width = `${cw * 1.15}px`;
          pools[gi].style.height = `${ch * 0.55}px`;
          g.style.height = `${ch + 18}px`;
        });

        // Where an element sits in the stage, by layout (transforms don't count, so this
        // holds mid-animation): its centre.
        const centreIn = (el: HTMLElement): [number, number] => {
          let x = el.offsetWidth / 2;
          let y = el.offsetHeight / 2;
          for (let n: HTMLElement | null = el; n && n !== stage; n = n.offsetParent as HTMLElement | null) {
            x += n.offsetLeft;
            y += n.offsetTop;
          }
          return [x, y];
        };
        // Each cell's centre and the scale its card stands at there (as large as fits), and
        // the central panel's centre, where the core goes.
        let cellAt: [number, number][] = [];
        let cellFit: number[] = [];
        // Where the core's mark lands: the panel's emblem, and the scale it lands at.
        let emblemAt: [number, number] = [0, 0];
        // The central panel's box in the stage (x, y, w, h): where "Your business" opens from.
        let panelBox: [number, number, number, number] = [0, 0, 0, 0];
        // The scene's dial (its centre) and the tile's (its centre, and its size against the
        // scene's).
        let dialAt: [number, number] = [0, 0];
        let miniAt: [number, number] = [0, 0];
        let miniK = 0.66;
        // On smaller screens CSS scales the scene's dial and sources round the dial's centre
        // (the orbit); the dial's own moves happen inside that scale, so they are divided by it.
        let bzS = 1;
        let emblemK = 0.2;

        // ---- The ring of names ----
        // Its size follows the frame; its centre (the hub) is measured in the stage.
        let rx = 0;
        let ry = 0;
        let hubX = 0;
        let hubY = 0;
        let W = 0;
        let H = 0;
        // The copy's boxes round the hub (px). A name that would touch the copy (the back
        // of the ring passes close under the buttons) fades out until it is clear.
        let zones: [number, number, number, number][] = [];
        const measureCopy = () => {
          const h = hub.getBoundingClientRect();
          const pad = 14;
          zones = [
            q(`.${s.kicker}`),
            q(`.${s.title} > .${s.line}`),
            q(`.${s.sel}`),
            q(`.${s.body}`),
            q(`.${s.actions}`),
          ]
            .filter((el): el is HTMLElement => !!el)
            .map((el) => {
              const r = el.getBoundingClientRect();
              return [r.left - h.left - pad, r.top - h.top - pad, r.right - h.left + pad, r.bottom - h.top + pad];
            });
        };
        const measure = () => {
          rx = frame.clientWidth * ORBIT.rx;
          ry = rx * ORBIT.ry;
          const h = hub.getBoundingClientRect();
          const m = morph.getBoundingClientRect();
          hubX = h.left - m.left;
          hubY = h.top - m.top;
          W = morph.clientWidth;
          H = morph.clientHeight;
          cellAt = cells.map(centreIn);
          {
            const [pcx, pcy] = centreIn(panel);
            panelBox = [pcx - panel.offsetWidth / 2, pcy - panel.offsetHeight / 2, panel.offsetWidth, panel.offsetHeight];
          }
          cellFit = cells.map((c) => Math.min(c.offsetWidth / cw, c.offsetHeight / ch));
          if (bzDial && tDial) {
            dialAt = centreIn(bzDial);
            miniAt = centreIn(tDial);
            miniK = tDial.offsetWidth / (bzDial.offsetWidth || 500);
            bzS = (bzOrbit && parseFloat(getComputedStyle(bzOrbit).scale)) || 1;
          }
          if (pmark && pmarkSvg && coreSvg) {
            emblemAt = centreIn(pmark);
            emblemK = pmarkSvg.getBoundingClientRect().width / (coreSvg.getBoundingClientRect().width || 240);
          }
          measureCopy();
        };

        const moving = [
          ...names,
          ...items,
          ...flys,
          ...(bead ? [bead] : []),
          core,
          ...links,
          ...lines,
          ...pulses.flat(),
          ...glows,
          wave,
          litEl,
          ...(shineBand ? [shineBand] : []),
        ];
        gsap.set(moving, { force3D: true });
        // The ring fades as one layer when the story starts: keep it one (a 2D transform
        // after the pointer settles would demote it, and the fade would repaint it).
        gsap.set(par, { force3D: true });
        // A setter that writes only when its value changes: render() runs every frame and
        // sets some two hundred values, most of them still at any moment, and every write
        // makes the browser restyle its element.
        const setter = (el: HTMLElement, prop: string, unit?: string) => {
          const set = gsap.quickSetter(el, prop, unit) as (v: number) => void;
          let last = NaN;
          return (v: number) => {
            if (v === last) return;
            last = v;
            set(v);
          };
        };
        // quickSetter has no "scale" shorthand: set both axes.
        const scaler = (el: HTMLElement) => {
          const sx = setter(el, "scaleX");
          const sy = setter(el, "scaleY");
          return (v: number) => {
            sx(v);
            sy(v);
          };
        };
        const nx = names.map((n) => setter(n, "x", "px"));
        const ny = names.map((n) => setter(n, "y", "px"));
        const nk = names.map((n) => scaler(n));
        const na = names.map((n) => setter(n, "opacity"));
        const bx = bead && setter(bead, "x", "px");
        const by = bead && setter(bead, "y", "px");
        const ba = bead && setter(bead, "opacity");
        const widths = fxs.map((fx) => fx.offsetWidth);
        const heights = fxs.map((fx) => fx.offsetHeight);

        // A point on the ring, relative to the hub.
        const at = (a: number): [number, number] => [rx * Math.cos(a), ry * Math.sin(a)];
        // Does a name at (x, y), at scale k, overlap the copy? (The pointer drift moves
        // the ring, so it counts too.)
        // (A header on the ring is centred on its icon, which sits on the line.)
        const behind = (x: number, y: number, k: number, w: number, h: number) => {
          const px = Number(gsap.getProperty(par, "x")) || 0;
          const py = Number(gsap.getProperty(par, "y")) || 0;
          const l = px + x - (ringIcon / 2) * k;
          const r = l + w * k;
          const t = py + y - (h / 2) * k;
          const b = py + y + (h / 2) * k;
          return zones.some(([zl, zt, zr, zb]) => l < zr && r > zl && t < zb && b > zt);
        };

        // How far the ring has turned (radians); it turns only while the hero rests.
        let spin = 0;
        let turning = true;
        // How hidden each name is (0 shown, 1 behind the copy), eased so it fades.
        const hidden = names.map(() => 0);
        const place = (dt = 1000) => {
          const ease = Math.min(1, dt / 260);
          names.forEach((_, i) => {
            const a = START[i] - spin;
            const f = nearness(a);
            const k = scaleAt(f);
            const [x, y] = at(a);
            hidden[i] += ((behind(x, y, k, widths[i], heights[i]) ? 1 : 0) - hidden[i]) * ease;
            nx[i](x);
            ny[i](y);
            nk[i](k);
            na[i](alphaAt(f) * (1 - hidden[i]));
          });
          // A single bead of light runs the ring three times as fast.
          if (bx && by && ba) {
            const a = 3.5 - spin * 3.2;
            const f = nearness(a);
            const [x, y] = at(a);
            bx(x);
            by(y);
            ba(0.12 + 0.6 * f * f);
          }
        };
        const tick = (_time: number, dt: number) => {
          if (!turning) return;
          spin += (Math.min(dt, 100) / 1000) * (TAU / ORBIT.period);
          place(dt);
        };

        // ---- The widgets ----
        // Full screen: a 4 × 2 grid of full-size cards (scaled down only if the window is
        // too small for it). Then an even oval round the headline (and later the core),
        // every card at half size: symmetric about both axes, two cards on each side, two
        // on top and two below; the top row of the grid opens to the upper half, the bottom
        // row to the lower. (In the dashboard of 02 they grow again, to fill their cells.)
        const GAP = 40;
        const RING_SCALE = 0.5;
        // The ring's centre, as a share of the stage height (the headline and the core sit
        // here too: keep `.rhead { top }` in Hero.module.scss in step).
        const RING_CY = 0.535;
        // Each card's place on the oval (degrees, y pointing down: 0 is the right end, 90
        // the bottom). The side pairs sit a little further from the middle than an even
        // 45° spacing would put them, so the two cards on a side keep clear of each other.
        const SIDE = 26;
        const TOPS = 64;
        const SLOT_DEG = [180 + SIDE, 180 + TOPS, 360 - TOPS, 360 - SIDE, 180 - SIDE, 180 - TOPS, TOPS, SIDE];
        const gridAt = (i: number): [number, number, number] => {
          const gs = Math.min(1, (W - 80) / (4 * cw + 3 * GAP), (H - 150) / (2 * ch + GAP));
          const w = cw * gs;
          const h = ch * gs;
          const gap = GAP * gs;
          const top = 100;
          const x0 = (W - (4 * w + 3 * gap)) / 2 + w / 2;
          const y0 = top + (H - 40 - top - (2 * h + gap)) / 2 + h / 2;
          return [x0 + (i % 4) * (w + gap), y0 + Math.floor(i / 4) * (h + gap), gs];
        };
        const ringAt = (i: number): [number, number] => {
          const a = (SLOT_DEG[i] * Math.PI) / 180;
          return [W / 2 + W * 0.4 * Math.cos(a), H * RING_CY + H * 0.315 * Math.sin(a)];
        };

        // Each widget's story, 0 → 1 per stage (tweened by the scroll timeline):
        // fly = its name in flight, box = the card forming, draw = its figure counting up
        // and its chart drawing in, swap = the name handing over to the card's own title,
        // ring = from the grid to the ring, link = its connector reaching out from the core
        // to it, lift = it rising forward (larger, beside the core) to be solved, fix = the
        // solve itself, scrubbed by the scroll (red to green, mess into order, piece by
        // piece), bloom = the moment it is done, glow = its green glow coming up, back = it
        // gliding back to its place, merge = its flight into its cell in the dashboard of 02.
        const P = items.map(() => ({ fly: 0, box: 0, draw: 0, swap: 0, ring: 0, link: 0, lift: 0, fix: 0, bloom: 0, glow: 0, back: 0, merge: 0 }));
        // The core: in (appears), move (down into the dashboard's central panel), out
        // (dissolves into it). The connectors' fade, and the pulses' run along them. The
        // wave the core sends out when the last piece connects, and its light then.
        const coreP = { in: 0, move: 0, out: 0 };
        const linksOut = { v: 0 };
        const flow = { t: 0 };
        const waveP = { v: 0 };
        const litP = { v: 0 };
        // At 8 of 8: the halo blooming (0 → 1, out and back), and one glint across the logo.
        const bloomP = { v: 0 };
        const shineP = { v: 0 };
        // The central panel drawing in (its figure, meter, line).
        const panelP = { in: 0 };
        // The core's mark building in; the panel's emblem replaying its build once it lands.
        const buildP = { v: 0 };
        const emblemP = { v: 0 };
        // "Your business": the scene opening to full screen, and building.
        const openP = { v: 0 };
        const sceneP = { v: 0 };
        // And, after a hold, gathering and closing back into the tile.
        const closeP = { v: 0 };
        // Where each name lifts off: its place on the ring when the ring stopped.
        const from = items.map(() => ({ x: 0, y: 0, k: 1, o: 1 }));
        const aim = () => {
          const px = Number(gsap.getProperty(par, "x")) || 0;
          const py = Number(gsap.getProperty(par, "y")) || 0;
          from.forEach((f, i) => {
            const a = START[i] - spin;
            const near = nearness(a);
            const k = scaleAt(near);
            const [x, y] = at(a);
            // The flying header is anchored at its icon's left edge; on the ring, the icon
            // is centred on the line.
            f.x = hubX + px + x - (ringIcon / 2) * k;
            f.y = hubY + py + y;
            f.k = k;
            f.o = alphaAt(near) * (1 - hidden[i]);
          });
        };

        const mx = items.map((m) => setter(m, "x", "px"));
        const my = items.map((m) => setter(m, "y", "px"));
        const ms = items.map((m) => scaler(m));
        const ga = grows.map((g) => setter(g, "opacity"));
        const gk = grows.map((g) => scaler(g));
        const ta = heads.map((t) => setter(t, "opacity"));
        const fx = flys.map((f) => setter(f, "x", "px"));
        const fy = flys.map((f) => setter(f, "y", "px"));
        const fk = flys.map((f) => scaler(f));
        const fa = flys.map((f) => setter(f, "opacity"));
        const ia = ins.map((n) => setter(n, "opacity"));
        const cx = setter(core, "x", "px");
        const cy = setter(core, "y", "px");
        const ck = scaler(core);
        const ca = setter(core, "opacity");
        const wk = scaler(wave);
        const wa = setter(wave, "opacity");
        const lita = setter(litEl, "opacity");
        const cga = coreGlow ? setter(coreGlow, "opacity") : null;
        const cpa = countPill ? setter(countPill, "opacity") : null;
        const ema = pmarkSvg ? setter(pmarkSvg as unknown as HTMLElement, "opacity") : null;
        let built = -1;
        let embBuilt = -1;
        // The tilt of a card as it lifts (a little toward the viewer, then level). Its
        // perspective is set only while it is lifted: a perspective on every card, all
        // story long, cost frames as the cards form.
        const mrx = items.map((m) => setter(m, "rotationX", "deg"));
        const mry = items.map((m) => setter(m, "rotationY", "deg"));
        const poa = pools.map((pl) => setter(pl, "opacity"));
        const poolOn = items.map(() => false);
        const litk = scaler(litEl);
        const shx = shineBand && setter(shineBand, "xPercent");
        let shining = false;
        const goa = glows.map((g) => setter(g, "opacity"));
        const glowOn = items.map(() => false);
        const lx = links.map((l) => setter(l, "x", "px"));
        const ly = links.map((l) => setter(l, "y", "px"));
        const lr = links.map((l) => setter(l, "rotation", "deg"));
        const la = links.map((l) => setter(l, "opacity"));
        const lw = lines.map((l) => setter(l, "scaleX"));
        const lX = lines.map((l) => setter(l, "x", "px"));
        const pX = pulses.map((ps) => ps.map((p) => setter(p, "x", "px")));
        const pA = pulses.map((ps) => ps.map((p) => setter(p, "opacity")));
        const nX = nodes.map((n) => setter(n, "x", "px"));
        const eX = ends.map((n) => setter(n, "x", "px"));
        const nodeO = nodes.map((n) => setter(n, "opacity"));
        const ea = ends.map((n) => setter(n, "opacity"));
        // The connectors are the solution's own: green from the moment each sets out.
        links.forEach((l) => {
          l.dataset.state = "ok";
        });
        const cards = items.map((m) => m.querySelector<HTMLElement>("[data-card]")!);
        const state = items.map(() => "");
        // Each card's draw-in (--in, 0 → 1) and figure, set only when they change; and its
        // border beam, on only where the card stands large and still: in the full-screen
        // grid, and settled in its cell in 02 (eight turning beams cost too much in the
        // ring, under the core and its connectors).
        const drawn = items.map(() => -1);
        const beams = items.map(() => false);
        // Each card's solve (--hero-fix, in 64 steps: each step restyles that one card), and
        // whether it is done (the scan of light, the counter), and whether it is lifted
        // above the others (in focus).
        const fixed = items.map(() => -1);
        const dones = items.map(() => false);
        const lifted = items.map(() => false);
        // How a card comes forward to be solved: it grows where it stands (from the ring's
        // half size), drawn a little toward the middle.
        const FOCUS_S = 0.72;
        const FOCUS_PULL = 0.28;
        const nums = cards.map((c) => c.querySelector<HTMLElement>("[data-num]"));
        // (The draw-in is set on the chart alone: set on the card, it restyled every part
        // of it at each step.)
        const vizs = cards.map((c) => c.querySelector<HTMLElement>("[data-viz]") ?? c);
        let panelDrawn = -1;
        let coreRun = false;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        // Where a connector stops short of the mark: on an oval a breath outside its cloud
        // (the mark is 320 × 192).
        const CORE_RX = 178;
        const CORE_RY = 112;
        let shown = -1;
        // "Your business": what the scene was last given (set only when it changes).
        const bzAlpha = bizClip ? setter(bizClip, "opacity") : null;
        const bzScrim = bizScrim ? setter(bizScrim, "opacity") : null;
        let bzClipped = -1;
        let bzShown = false;
        let bzOpen = false;
        // Its parts: a setter for each moving property (compositor: transform, opacity), and
        // the last stepped value of each custom property and reading.
        const inOut = gsap.parseEase("power2.inOut");
        const out2 = gsap.parseEase("power2.out");
        const r1 = (n: number) => Math.round(n * 10) / 10;
        const r2 = (n: number) => Math.round(n * 100) / 100;
        const r3 = (n: number) => Math.round(n * 1000) / 1000;
        const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
        const noop = () => {};
        const bzSet = (el: HTMLElement | null, prop: string, unit?: string) => (el ? setter(el, prop, unit) : noop);
        // (An opacity never quite 0: each part is painted once, barely there, before the
        // scene opens, so its first real appearance doesn't stall.)
        const bzFade = (el: HTMLElement | null) => {
          const set = bzSet(el, "opacity");
          return (v: number) => set(Math.max(0.004, r3(v)));
        };
        const bzEl = {
          title: bzPart("title"),
          meta: bzPart("meta"),
          dec: bzPart("dec"),
          threads: bzPart("threads"),
          gui: bzPart("gui"),
          sweep: bzPart("sweep"),
          halo: bzPart("halo"),
          logo: bzPart("logo"),
          shine: bzPart("shine"),
          read: bzPart("read"),
          label: bzPart("label"),
          chip: bzPart("chip"),
          healthy: bzPart("healthy"),
          arc: bzPart("arc"),
          arm: bzPart("arm"),
          lumes: bzPart("lumes"),
          score: bzPart("score"),
        };
        const bzTitleA = bzFade(bzEl.title);
        const bzTitleY = bzSet(bzEl.title, "y", "px");
        const bzMetaA = bzFade(bzEl.meta);
        const bzDecA = bzFade(bzEl.dec);
        const bzDecY = bzSet(bzEl.dec, "y", "px");
        const bzThrA = bzSet(bzEl.threads, "opacity");
        const bzThrK = bzEl.threads ? scaler(bzEl.threads) : noop;
        const bzDialX = bzSet(bzDial, "x", "px");
        const bzDialY = bzSet(bzDial, "y", "px");
        const bzDialK = bzDial ? scaler(bzDial) : noop;
        const bzGuiR = bzSet(bzEl.gui, "rotation", "deg");
        const bzSweepR = bzSet(bzEl.sweep, "rotation", "deg");
        const bzSweepA = bzFade(bzEl.sweep);
        const bzHaloA = bzFade(bzEl.halo);
        const bzShineX = bzSet(bzEl.shine, "xPercent");
        const bzReadA = bzFade(bzEl.read);
        const bzLabelA = bzSet(bzEl.label, "opacity");
        const bzChipA = bzFade(bzEl.chip);
        const bzHealthyA = bzFade(bzEl.healthy);
        const bzSrcX = bzSrcs.map((el) => setter(el, "x", "px"));
        const bzSrcY = bzSrcs.map((el) => setter(el, "y", "px"));
        const bzSrcA = bzSrcs.map((el) => bzFade(el));
        const bzLast = new Map<string, number | boolean>();
        const bzChanged = (key: string, v: number | boolean) => {
          if (bzLast.get(key) === v) return false;
          bzLast.set(key, v);
          return true;
        };
        if (biz) biz.setAttribute("data-live", "");

        const render = () => {
          // "Your business", closing (0 → 1 by scroll): the pieces round the dial gather to it
          // and fade (the first third); then the scene closes back into the tile, its dial
          // settling onto the tile's own; and at the very end it hands over to the tile.
          const bzGather = clamp01(closeP.v / 0.34);
          const bzShut = inOut(clamp01((closeP.v - 0.26) / 0.62));
          const bzHand = clamp01((closeP.v - 0.8) / 0.2);
          // How far open it stands.
          const bzOv = openP.v * (1 - bzShut);
          // The core sits at the ring's centre; in the merge its mark flies to the central
          // panel of the dashboard and lands as its emblem (its glow and counter fade on the
          // way), where the panel's own mark takes over.
          const [pgx, pgy] = emblemAt;
          const ox = lerp(W / 2, pgx, coreP.move);
          const oy = lerp(H * RING_CY, pgy, coreP.move);
          cx(ox);
          cy(oy);
          // (It fades in at full size: its mark is drawn once at that size, so it stays sharp;
          // the mark's own build-in is its entrance.)
          ck(lerp(1, emblemK, coreP.move));
          ca(coreP.in * (1 - coreP.out));
          cga?.(Math.max(0, 1 - coreP.move * 1.6));
          cpa?.(Math.max(0, 1 - coreP.move * 3));
          ema?.(coreP.out >= 0.5 ? 1 : 0);
          // The mark builds in as the core appears; the emblem replays it, gently (a dip and
          // a rise), once it has landed.
          const bv = Math.round(buildP.v * 48) / 48;
          if (coreSvg && built !== bv) {
            built = bv;
            coreSvg.style.setProperty("--b", String(bv));
          }
          const ev = Math.round((1 - 0.65 * Math.sin(Math.PI * emblemP.v)) * 48) / 48;
          if (pmarkSvg && embBuilt !== ev) {
            embBuilt = ev;
            pmarkSvg.style.setProperty("--b", String(ev));
          }
          // The core and the connectors exist (as layers) only while they are there, and the
          // core's rings turn only then.
          const run = coreP.in > 0 && (coreP.out < 1 || linksOut.v < 1);
          if (coreRun !== run) {
            coreRun = run;
            core.toggleAttribute("data-run", run);
            sol.toggleAttribute("data-core", run);
          }
          // The wave when the last piece connects: one ring of light, out and gone.
          wk(1 + 3.4 * waveP.v);
          wa(waveP.v > 0 && waveP.v < 1 ? 0.9 * (1 - waveP.v) : 0);
          lita(litP.v * (1 - coreP.move));
          litk(1 + 0.14 * Math.sin(Math.PI * bloomP.v));
          // The glint: one band of light across the logo, masked to it; there only while it runs.
          const shine = shineP.v > 0 && shineP.v < 1;
          if (shining !== shine) {
            shining = shine;
            core.toggleAttribute("data-shine", shine);
          }
          if (shx) shx(lerp(-110, 165, shineP.v));
          let connected = 0;
          // The beams wait until all eight cards have formed (the full-screen hold).
          const allFormed = P[P.length - 1].box >= 0.99;
          // The card in focus, if any: the others dim a little while it is solved.
          let fmax = 0;
          let fi = -1;
          const focusOf = P.map((p) => p.lift * (1 - p.back));
          focusOf.forEach((f, i) => {
            if (f > fmax) {
              fmax = f;
              fi = i;
            }
          });

          items.forEach((_, i) => {
            const p = P[i];
            const [gx, gy, gs] = gridAt(i);
            const [qx, qy] = ringAt(i);
            const rs = RING_SCALE;
            let x = lerp(gx, qx, p.ring);
            let y = lerp(gy, qy, p.ring);
            let sc = lerp(gs, rs, p.ring);
            // Into the dashboard: a soft curve from its place on the ring to its cell, bowed
            // a little toward the core, growing to fill the cell.
            if (p.merge > 0) {
              const [tx, ty] = cellAt[i];
              const kx = lerp((qx + tx) / 2, ox, 0.25);
              const ky = lerp((qy + ty) / 2, oy, 0.25);
              const t = p.merge;
              const u = 1 - t;
              x = u * u * qx + 2 * u * t * kx + t * t * tx;
              y = u * u * qy + 2 * u * t * ky + t * t * ty;
              sc = lerp(rs, cellFit[i], t);
            }
            // As "Your business" opens over it, the dashboard recedes a little (and comes
            // back as it closes).
            if (bzOv > 0) {
              x = lerp(x, W / 2, 0.06 * bzOv);
              y = lerp(y, H * 0.55, 0.06 * bzOv);
              sc *= 1 - 0.05 * bzOv;
            }
            // In focus: larger, above the rest, over a soft pool of light.
            const focus = focusOf[i];
            // In focus it grows softly where it stands, drifting only a little toward the
            // centre (no flight across the stage, no tilt): a calm, sweet zoom (user,
            // 2026-11-25: "smooth and sweet… dont use fast effect").
            if (focus > 0) {
              x = lerp(x, lerp(x, W / 2, FOCUS_PULL), focus);
              y = lerp(y, lerp(y, H * RING_CY, FOCUS_PULL), focus);
              sc = lerp(sc, FOCUS_S, focus);
            } else if (fmax > 0) {
              // The others step back a touch while it is in front.
              sc *= 1 - 0.03 * fmax;
            }
            mrx[i](0);
            mry[i](0);
            const pon = focus > 0;
            if (poolOn[i] !== pon) {
              poolOn[i] = pon;
              pools[i].style.display = pon ? "block" : "";
            }
            poa[i](focus);
            const lift = focus > 0;
            if (lifted[i] !== lift) {
              lifted[i] = lift;
              items[i].style.zIndex = lift ? "2" : "";
            }
            const dim = i === fi ? 1 : 1 - 0.55 * fmax;
            mx[i](x);
            my[i](y);
            ms[i](sc);
            // Never quite 0: an invisible card (0.4%) is painted once, as the page loads, so
            // its first real appearance doesn't stall on painting it. (Turning the floor on
            // only as its name lifts off brought the stalls back.)
            ga[i](Math.max(0.004, p.box) * dim);
            gk[i](0.94 + 0.06 * p.box);
            ta[i](p.swap);
            // The name: on the ring until it lifts off, then in flight to its title.
            const f = from[i];
            fx[i](lerp(f.x, gx + headDX * gs, p.fly));
            fy[i](lerp(f.y, gy + headDY * gs, p.fly));
            fk[i](lerp(f.k, headScale * gs, p.fly));
            fa[i](p.fly > 0 ? lerp(f.o, 1, Math.min(1, p.fly * 4)) * (1 - p.swap) : 0);
            ia[i](p.fly > 0 ? 0 : 1);

            // The connector: between the card's edge and the core's, reaching out from the
            // core to the card (the solution coming to it); it follows the card forward.
            const dx = ox - x;
            const dy = oy - y;
            const d = Math.hypot(dx, dy) || 1;
            const ux = dx / d;
            const uy = dy / d;
            const edge = Math.min((cw * sc) / 2 / Math.max(Math.abs(ux), 1e-3), (ch * sc) / 2 / Math.max(Math.abs(uy), 1e-3)) + 10;
            const coreR = (CORE_RX * CORE_RY) / Math.hypot(CORE_RY * ux, CORE_RX * uy);
            const len = Math.max(0, d - edge - coreR);
            const on = p.link > 0 && linksOut.v < 1;
            lx[i](x + ux * edge);
            ly[i](y + uy * edge);
            lr[i]((Math.atan2(uy, ux) * 180) / Math.PI);
            lw[i](on ? (len / 1000) * p.link : 0);
            lX[i](len * (1 - p.link));
            la[i](on ? 1 - linksOut.v : 0);
            // The node at the line's tip runs out with it, and rests at the card; a node where
            // it meets the cloud. Both come up with the line, never before it.
            nX[i](len * (1 - p.link));
            eX[i](len);
            const nodeA = Math.max(0, Math.min(1, (p.link - 0.05) * 6));
            nodeO[i](nodeA);
            ea[i](nodeA);
            // Once it has arrived, two pulses of light run in along it, into the core; while
            // its card is being solved they run the other way, out into the card.
            const solving = p.fix > 0 && p.fix < 1;
            pulses[i].forEach((_, k) => {
              const ph = solving ? (p.fix * 3 + k * 0.5) % 1 : (flow.t + i * 0.137 + k * 0.5) % 1;
              pX[i][k](len * (solving ? 1 - ph : ph));
              pA[i][k](on && p.link >= 1 ? Math.sin(Math.PI * ph) * (solving ? 1 : 0.85) * (1 - linksOut.v) : 0);
            });
            // The solve, as far as the scroll has taken it: the card's colour and its mess
            // follow (CSS); past half way its words and status read solved; at the end the
            // scan of light passes and the counter ticks.
            const fv = Math.round(p.fix * 64) / 64;
            if (fixed[i] !== fv) {
              fixed[i] = fv;
              cards[i].style.setProperty("--hero-fix", String(fv));
            }
            const st = fv >= 0.5 ? "ok" : "bad";
            if (state[i] !== st) {
              state[i] = st;
              cards[i].dataset.state = st;
            }
            const done = fv >= 1;
            if (dones[i] !== done) {
              dones[i] = done;
              cards[i].toggleAttribute("data-done", done);
            }
            if (done) connected += 1;
            // Its green glow, once solved: softer once it has flown into the dashboard. (Not
            // there at all, as a layer, until then.)
            // (It blooms, brighter for a moment, as the card is done.)
            const go = (0.66 * p.glow + 0.34 * Math.sin(Math.PI * p.bloom)) * (1 - 0.6 * p.merge) * dim;
            const gon = go > 0;
            if (glowOn[i] !== gon) {
              glowOn[i] = gon;
              glows[i].style.display = gon ? "block" : "";
            }
            goa[i](go);
            // (In 20 steps: each change repaints the chart and figure, and the cards form in
            // the busiest stretch of the story.)
            const dv = Math.round(p.draw * 20) / 20;
            if (drawn[i] !== dv) {
              drawn[i] = dv;
              vizs[i].style.setProperty("--in", String(dv));
              const n = nums[i];
              if (n) n.textContent = fmt(Number(n.dataset.num) * dv, Number(n.dataset.dec));
            }
            const beam = allFormed && ((p.ring <= 0.02 && p.merge <= 0) || p.merge >= 1);
            if (beams[i] !== beam) {
              beams[i] = beam;
              cards[i].toggleAttribute("data-beam", beam);
            }
          });

          if (countEl && connected !== shown) {
            shown = connected;
            countEl.textContent = String(connected);
          }
          // The central panel: its line, meter and figure draw in.
          const pv = Math.round(panelP.in * 80) / 80;
          if (panelDrawn !== pv) {
            panelDrawn = pv;
            panel.style.setProperty("--in", String(pv));
            if (pnum) pnum.textContent = fmt(Number(pnum.dataset.to) * pv, Number(pnum.dataset.dec));
          }

          // "Your business", full screen. Painted (barely there, under the tile) once the
          // tile has drawn in, in the still moment before it opens, so its first real
          // appearance doesn't stall; then it opens from the tile's box to the whole screen,
          // its corners straightening, over the dark story dimming behind, its dial growing
          // out of the tile's; then it builds, by scroll; and at the end it closes back.
          if (biz && bizClip) {
            const o = openP.v;
            const show = panelP.in >= 1 || o > 0;
            if (bzShown !== show) {
              bzShown = show;
              biz.toggleAttribute("data-shown", show);
            }
            const open = bzOv > 0.6;
            if (bzOpen !== open) {
              bzOpen = open;
              biz.toggleAttribute("data-open", open);
            }
            const oq = Math.round(bzOv * 400) / 400;
            if (bzClipped !== oq) {
              bzClipped = oq;
              const [px, py, pw, ph] = panelBox;
              const u = 1 - oq;
              bizClip.style.clipPath = `inset(${r4(py * u)}px ${r4((W - px - pw) * u)}px ${r4((H - py - ph) * u)}px ${r4(px * u)}px round ${r4(26 * u)}px)`;
            }
            bzAlpha?.(show ? Math.max(0.004, r3(Math.min(1, o * 4) * (1 - bzHand))) : 0);
            bzScrim?.(r3(0.62 * bzOv));

            // The dial: at the tile's dial while the scene is shut, at its own place open.
            const tm = Math.max(1 - o, bzShut);
            bzDialX(r1(((miniAt[0] - dialAt[0]) / bzS) * tm));
            bzDialY(r1(((miniAt[1] - dialAt[1]) / bzS) * tm));
            bzDialK(r4(lerp(1, miniK / bzS, tm)));

            // The build. (Everything round the dial gathers to it and fades as it closes:
            // keep.)
            const sv = sceneP.v;
            const seg = (a: number, b: number) => clamp01((sv - a) / (b - a));
            const keep = 1 - bzGather;
            const ti = out2(seg(0, 0.1));
            bzTitleA(r3(ti * keep));
            bzTitleY(r1((1 - ti) * 18 + bzGather * 46));
            // The engraving turns a little (two of its own repeats: it ends as it began);
            // one sweep of light crosses the steel.
            bzGuiR(r2(-30 * (1 - out2(seg(0, 0.22)))));
            const sw = seg(0.04, 0.22);
            bzSweepR(r1(lerp(-150, 220, inOut(sw))));
            bzSweepA(r3(Math.sin(Math.PI * sw)));
            // The readings come up as the first source starts to connect; the label (not on
            // the tile) fades as it closes.
            bzReadA(r3(seg(0.16, 0.24)));
            bzLabelA(r3(keep));
            // The sources, one by one: the plaque drifts in from outside, its thread is drawn
            // into the dial, and as it arrives its plot and its check turn green. The health
            // arc and the figure rise with every piece.
            let f = 0;
            let lit = 0;
            BIZ_SLOTS.forEach(([sx, sy], i) => {
              const a0 = 0.2 + i * 0.074;
              const qv = seg(a0, a0 + 0.1);
              const pin = out2(clamp01(qv / 0.42));
              const tv = clamp01((qv - 0.3) / 0.62);
              const on = qv >= 0.95;
              const side = sx < 0 ? -1 : 1;
              bzSrcX[i](r1(side * (1 - pin) * 64 - sx * 0.3 * bzGather));
              bzSrcY[i](r1(-sy * 0.3 * bzGather));
              bzSrcA[i](r3(pin * keep));
              const ts = Math.round(tv * 30) / 30;
              if (bzChanged(`t${i}`, ts)) bzThreads[i]?.style.setProperty("--t", String(ts));
              if (bzChanged(`on${i}`, on)) {
                bzSrcs[i]?.toggleAttribute("data-on", on);
                bzThreads[i]?.toggleAttribute("data-on", on);
              }
              f += tv;
              if (on) lit += 1;
            });
            f /= BIZ_SLOTS.length;
            const av = Math.round(f * 96) / 96;
            if (bzChanged("a", av)) {
              bzEl.arc?.style.setProperty("--a", String(av));
              bzEl.arm?.style.setProperty("--a", String(av));
            }
            if (bzEl.lumes && bzChanged("lumes", lit)) bzEl.lumes.style.setProperty("--lumes", String(lit));
            const nv = Math.round(f * 128) / 128;
            if (bzNum && bzChanged("num", nv)) bzNum.textContent = fmt(Number(bzNum.dataset.to) * nv, Number(bzNum.dataset.dec));
            const scv = Math.round(94 * f);
            if (bzEl.score && bzChanged("score", scv)) bzEl.score.textContent = String(scv);
            bzThrA(r3(keep));
            bzThrK(r4(1 - 0.16 * bzGather));
            // Eight of eight: the dial lights up (its halo comes up and settles), one glint
            // crosses the mark, the health reads "Healthy", the month's change shows; then
            // the decision, then the numbers.
            const solved = seg(0.8, 0.88);
            bzChipA(r3(solved));
            bzHealthyA(r3(solved));
            bzHaloA(r3(seg(0.8, 0.86) * (1 - 0.38 * seg(0.88, 0.97)) * keep));
            const shv = seg(0.81, 0.93);
            const shine = shv > 0 && shv < 1;
            if (bzEl.logo && bzChanged("shine", shine)) bzEl.logo.toggleAttribute("data-shine", shine);
            bzShineX(r1(lerp(-110, 165, shv)));
            const dv = out2(seg(0.86, 0.96));
            bzDecA(r3(dv * keep));
            bzDecY(r1((1 - dv) * 26 - bzGather * 40));
            bzMetaA(r3(seg(0.9, 1) * keep));
          }
        };

        measure();
        place();
        aim();
        render();
        gsap.ticker.add(tick);
        // The copy rises in with CSS: measure it again once it has settled.
        const settle = gsap.delayedCall(2.2, measureCopy);
        const onRefreshInit = () => measure();
        const onRefresh = () => {
          place();
          if (!turning) aim();
          render();
        };
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
        ScrollTrigger.addEventListener("refresh", onRefresh);

        // ---- The scroll story ----
        let started = false;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: render,
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
            invalidateOnRefresh: true,
            // The ring stops as soon as the story moves, so each name lifts off from
            // where it stands; it turns again once back at the top.
            onUpdate: (self) => {
              // Once the ledger is complete, its live dot breathes.
              sol.toggleAttribute("data-done", tl.time() > tl.labels.done);
              if (started === self.progress > 0) return;
              started = self.progress > 0;
              story.toggleAttribute("data-moving", started);
              turning = !started;
              if (started) {
                aim();
                render();
              }
            },
            // "Scroll to explore" lands where the second headline is fully lit.
            onRefresh: (self) => {
              if (anchor) anchor.style.top = `${(tl.labels.reality / tl.duration()) * (self.end - self.start)}px`;
            },
          },
        });

        // 1. The hero's copy and light sink away. Explicit start values: several of these
        // fade in with CSS, and GSAP must not record a mid-fade value as the start. (No
        // blur on this or other full-screen layers: a moving filter that large drops
        // frames.)
        tl.fromTo(q("[data-copy]"), { y: 0, opacity: 1, scale: 1 }, { y: -150, opacity: 0, scale: 0.97, duration: 0.5 }, 0)
          .fromTo(q("[data-meta]"), { opacity: 1 }, { opacity: 0, duration: 0.2 }, 0)
          .fromTo(q("[data-aurora]"), { yPercent: 0, opacity: 1 }, { yPercent: 16, opacity: 0, duration: 0.9 }, 0.1)
          // The ring itself fades once its names have left it.
          .fromTo(par, { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.72)
          // (The dot grid under it shows through as it goes, and stays to the end.)
          .fromTo(frame, { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.75);

        // 2. Slowly, one after another, each name lifts off the ring and flies to the
        // title of its widget, and the card forms round it. Then the eight fill the screen.
        P.forEach((p, i) => {
          const t = 0.12 + i * 0.075;
          tl.fromTo(p, { fly: 0 }, { fly: 1, duration: 0.75, ease: "power2.inOut" }, t)
            .fromTo(p, { box: 0 }, { box: 1, duration: 0.32, ease: "power2.out" }, t + 0.5)
            .fromTo(p, { draw: 0 }, { draw: 1, duration: 0.5, ease: "power2.out" }, t + 0.5)
            .fromTo(p, { swap: 0 }, { swap: 1, duration: 0.06 }, t + 0.74);
        });

        // 3. A hold on the full screen (every card showing its problem in red), then the
        // cards gather into an even oval, and the next headline lights up word by word in
        // its centre.
        const GATHER = 1.85;
        P.forEach((p, i) => {
          tl.fromTo(p, { ring: 0 }, { ring: 1, duration: 0.8, ease: "power3.inOut" }, GATHER + i * 0.03);
        });
        tl.fromTo(q("[data-floor]"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, GATHER + 0.2)
          .fromTo(q("[data-rkicker]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, GATHER + 0.42)
          .fromTo(
            gsap.utils.toArray("[data-rw]", story),
            { opacity: 0, yPercent: 50, filter: "blur(10px)" },
            { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.3, stagger: 0.045 },
            GATHER + 0.48,
          )
          .fromTo(q("[data-rbody]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, GATHER + 0.9)
          .addLabel("reality", GATHER + 1.1);

        // 4. Pivot. After a hold to read it, the reality headline leaves, and the
        // takeaway comes forward in the ring's centre; the ring holds its problem state.
        const PIVOT = GATHER + 1.5;
        const floor = q("[data-floor]");
        const closing = q("[data-closing]");
        const closingWrap = closing?.parentElement ?? null;
        tl.fromTo(q("[data-rstory]"), { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.35, ease: "power2.in" }, PIVOT).fromTo(
          closing,
          { opacity: 0, scale: 1.06, filter: "blur(10px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.45 },
          PIVOT + 0.25,
        );
        if (closingWrap) tl.set(closingWrap, { visibility: "visible" }, PIVOT + 0.2);

        // 5. Connect. The takeaway gives way to the cloud. Then one card at a time, each on its
        // own beat of the scroll: a green connector reaches out from the cloud to the card;
        // the card comes forward, larger, beside the cloud, the others dimming; the scroll
        // solves it (its red turns green, its mess moves into order, its status reads
        // "Connected"), forward and back; a scan of light passes, the counter ticks, and it
        // goes back to its place on the oval with a soft green glow. Only then does the next
        // one start. Light runs in along every connector that has arrived.
        const CONNECT = PIVOT + 0.95;
        const SOLVE = CONNECT + 0.55;
        // One card's beat (about 730px of scroll): time to watch it rise, be solved piece by
        // piece, and glide back. The rise and the glide back are long and soft (power2), and
        // the solve begins as the card arrives, so the motion never stops dead.
        const BEAT = 1.12;
        const ALL = SOLVE + items.length * BEAT;
        const MERGE = ALL + 0.85;
        tl.set(sol, { visibility: "visible" }, CONNECT);
        tl.to(closing, { opacity: 0, scale: 0.96, duration: 0.3, ease: "power2.in" }, CONNECT)
          .fromTo(coreP, { in: 0 }, { in: 1, duration: 0.4, ease: "power2.out" }, CONNECT + 0.15)
          .fromTo(buildP, { v: 0 }, { v: 1, duration: 0.55, ease: "power1.inOut" }, CONNECT + 0.2)
          .fromTo(flow, { t: 0 }, { t: (MERGE - SOLVE) * 1.55, duration: MERGE - SOLVE }, SOLVE);
        if (closingWrap) tl.set(closingWrap, { visibility: "hidden" }, CONNECT + 0.32);
        P.forEach((p, i) => {
          const t0 = SOLVE + i * BEAT;
          tl.fromTo(p, { link: 0 }, { link: 1, duration: 0.16, ease: "power2.inOut" }, t0)
            .fromTo(p, { lift: 0 }, { lift: 1, duration: 0.44, ease: "sine.inOut" }, t0 + 0.04)
            .fromTo(p, { fix: 0 }, { fix: 1, duration: 0.5, ease: "sine.inOut" }, t0 + 0.28)
            .fromTo(p, { bloom: 0 }, { bloom: 1, duration: 0.16, ease: "sine.inOut" }, t0 + 0.76)
            .fromTo(p, { glow: 0 }, { glow: 1, duration: 0.2, ease: "sine.out" }, t0 + 0.78)
            .fromTo(p, { back: 0 }, { back: 1, duration: 0.34, ease: "sine.inOut" }, t0 + 0.78);
        });

        // When the last piece is solved (8 of 8): the "solved it" moment. The core sends out
        // one wave of light, its halo blooms and settles a notch brighter, and one glint of
        // light sweeps across the logo.
        tl.fromTo(waveP, { v: 0 }, { v: 1, duration: 0.6, ease: "power2.out" }, ALL)
          .fromTo(litP, { v: 0 }, { v: 1, duration: 0.22, ease: "power2.out" }, ALL)
          .fromTo(litP, { v: 1 }, { v: 0.62, duration: 0.4, ease: "power1.inOut", immediateRender: false }, ALL + 0.26)
          .fromTo(bloomP, { v: 0 }, { v: 1, duration: 0.66, ease: "power1.inOut" }, ALL)
          .fromTo(shineP, { v: 0 }, { v: 1, duration: 0.55, ease: "power1.inOut" }, ALL + 0.08);

        // 6. Merge. The connectors fade; the core's mark flies to the dashboard's central
        // panel as the window and the panel form round it, and lands as the panel's emblem
        // (which then replays its build, gently); each card flies on a soft curve into its
        // own cell, growing to fill it: a full, solved widget.
        const sq = <T extends Element = HTMLElement>(sel: string) => sol.querySelector<T & HTMLElement>(sel);
        tl.fromTo(linksOut, { v: 0 }, { v: 1, duration: 0.3 }, MERGE + 0.05)
          .fromTo(coreP, { move: 0 }, { move: 1, duration: 0.85, ease: "power2.inOut" }, MERGE)
          .fromTo(coreP, { out: 0 }, { out: 1, duration: 0.04 }, MERGE + 0.86)
          .fromTo(emblemP, { v: 0 }, { v: 1, duration: 0.55, ease: "sine.inOut" }, MERGE + 0.92)
          .fromTo(wframe, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" }, MERGE + 0.3)
          .fromTo(wbar, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, MERGE + 0.55)
          .fromTo(panel, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, MERGE + 0.42)
          .to(floor, { opacity: 0, duration: 0.5 }, MERGE + 0.2);
        P.forEach((p, i) => {
          tl.fromTo(p, { merge: 0 }, { merge: 1, duration: 0.85, ease: "power2.inOut" }, MERGE + 0.12 + i * 0.045);
        });

        // 7. Complete. The central panel draws in (its figure, the meter lighting source by
        // source, the whole business as one line), then the copy of 02 comes in above the
        // window. A hold, and the stage lets go into 03.
        const COMPLETE = MERGE + 1.2;
        tl.fromTo(panelP, { in: 0 }, { in: 1, duration: 0.8, ease: "power1.inOut" }, COMPLETE)
          .fromTo(sq("[data-skicker]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, COMPLETE + 0.15)
          .fromTo(sq("[data-stitle]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, COMPLETE + 0.22)
          .fromTo(sq("[data-sbody]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3 }, COMPLETE + 0.4)
          .fromTo(sq("[data-sclosing]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, COMPLETE + 0.55)
          .addLabel("done", COMPLETE + 0.85);

        // 8. "Your business", full screen. After a moment on the complete dashboard, the
        // central tile opens to fill the screen as the dark story dims behind it (the lights
        // come on), its dial growing into the scene's instrument, and the scene builds: the
        // title, the mark at twelve, a sweep of light on the steel, then the sources one by
        // one (each thread drawn into the dial, its plot lit, the health arc and the figure
        // rising with every piece), the dial lighting up at eight of eight, one clear
        // decision, the numbers. A hold; then it all gathers and closes back into the tile,
        // the dial settling onto the tile's own. A hold on the dashboard, and the stage lets
        // go.
        const OPEN = COMPLETE + 1.25;
        const BUILD = 2.4;
        const CLOSE = OPEN + 0.2 + BUILD + 0.5;
        tl.fromTo(openP, { v: 0 }, { v: 1, duration: 0.75, ease: "power2.inOut" }, OPEN)
          .fromTo(sceneP, { v: 0 }, { v: 1, duration: BUILD }, OPEN + 0.2)
          .fromTo(closeP, { v: 0 }, { v: 1, duration: 0.9 }, CLOSE)
          .to({}, { duration: 0.5 }, CLOSE + 0.9);

        // Pointer depth: the ring drifts a little against the cursor; a soft spotlight
        // follows it.
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const spot = q("[data-spot]");
        const parX = gsap.quickTo(par, "x", { duration: 1.8, ease: "power3.out" });
        const parY = gsap.quickTo(par, "y", { duration: 1.8, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const px = e.clientX / window.innerWidth - 0.5;
          const py = e.clientY / window.innerHeight - 0.5;
          if (!started) {
            parX(px * -28);
            parY(py * -12);
          }
          // Set on the spotlight itself, not the frame, so the frame's children never restyle.
          spot?.style.setProperty("--sx", `${(px + 0.5) * 100}%`);
          spot?.style.setProperty("--sy", `${(py + 0.5) * 100}%`);
        };
        if (fine) stage.addEventListener("pointermove", move);

        return () => {
          stage.removeEventListener("pointermove", move);
          gsap.ticker.remove(tick);
          settle.kill();
          ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
          ScrollTrigger.removeEventListener("refresh", onRefresh);
          // quickSetter's inline styles outlive the matchMedia revert.
          gsap.set([...moving, ...grows, ...heads, ...ins, ...nodes, ...ends, par, wave, litEl], { clearProps: "transform,opacity" });
          cards.forEach((c) => {
            delete c.dataset.state;
            c.style.removeProperty("--in");
            c.querySelector<HTMLElement>("[data-viz]")?.style.removeProperty("--in");
            c.removeAttribute("data-beam");
            c.removeAttribute("data-done");
            c.style.removeProperty("--hero-fix");
          });
          links.forEach((l) => {
            delete l.dataset.state;
          });
          nums.forEach((n) => {
            if (n) n.textContent = fmt(Number(n.dataset.num), Number(n.dataset.dec));
          });
          panel.style.removeProperty("--in");
          core.removeAttribute("data-run");
          core.removeAttribute("data-shine");
          glows.forEach((g) => {
            g.style.removeProperty("display");
            g.style.removeProperty("width");
            g.style.removeProperty("height");
          });
          sol.removeAttribute("data-core");
          if (pnum) pnum.textContent = fmt(Number(pnum.dataset.to), Number(pnum.dataset.dec));
          sol.removeAttribute("data-live");
          sol.removeAttribute("data-done");
          if (biz) {
            biz.removeAttribute("data-live");
            biz.removeAttribute("data-shown");
            biz.removeAttribute("data-open");
          }
          bizClip?.style.removeProperty("clip-path");
          gsap.set([bizClip, bizScrim].filter(Boolean), { clearProps: "opacity" });
          gsap.set([bzDial, ...bzSrcs, ...Object.values(bzEl)].filter(Boolean), { clearProps: "transform,opacity" });
          bzThreads.forEach((g) => {
            g.style.removeProperty("--t");
            g.removeAttribute("data-on");
          });
          bzSrcs.forEach((el) => el.removeAttribute("data-on"));
          bzEl.arc?.style.removeProperty("--a");
          bzEl.arm?.style.removeProperty("--a");
          bzEl.lumes?.style.removeProperty("--lumes");
          bzEl.logo?.removeAttribute("data-shine");
          if (bzEl.score) bzEl.score.textContent = "94";
          if (bzNum) bzNum.textContent = fmt(Number(bzNum.dataset.to), Number(bzNum.dataset.dec));
          story.removeAttribute("data-live");
          story.removeAttribute("data-moving");
          anchor?.style.removeProperty("top");
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.story} data-header="dark">
      <span id="problem" className={s.anchor} data-anchor />

      <div className={s.stage} data-stage>
        {/* A fine dot grid on black: the ground the widgets stand on once the hero's light
            has gone (live only). */}
        <span className={s.dots} data-dots aria-hidden="true" />
        {/* Blue light left on the floor once the haze sets, under the heap. */}
        <span className={s.floor} data-floor aria-hidden="true" />

        <section id="top" className={s.hero} aria-labelledby="hero-title">
          <div className={s.frame} data-frame>
            {/* Deep cobalt haze washing in from the edges (the "Aura" reference). */}
            <div className={s.aurora} data-aurora aria-hidden="true">
              <i className={s.g1} />
              <i className={s.g2} />
              <i className={s.g3} />
              <i className={s.g4} />
            </div>
            <div className={s.lines} aria-hidden="true" />
            <div className={s.grain} aria-hidden="true" />
            <div className={s.spot} data-spot aria-hidden="true" />

            {/* The ring of names under the call to action. */}
            <div
              className={s.orbit}
              data-hub
              aria-hidden="true"
              style={
                {
                  "--rx": `${ORBIT.rx * 100}cqw`,
                  "--ry": `${ORBIT.rx * ORBIT.ry * 100}cqw`,
                  "--lift": `${ORBIT.lift}px`,
                } as CSSProperties
              }
            >
              <div className={s.orbitPar} data-orbit data-ringart>
                <span className={s.pool} />
                <RingArt />
                <span className={s.bead} data-bead />
                {WIDGETS.map((spec, i) => (
                  <RingName key={spec.to} spec={spec} i={i} />
                ))}
              </div>
            </div>

            <div className={`container ${s.copy}`} data-copy>
              <p className={`kicker ${s.kicker}`}>{hero.eyebrow}</p>
              <h1 id="hero-title" className={s.title}>
                <span className={s.line}>{words(hero.titleLine1, 0, s.word)}</span>{" "}
                {/* Line two, the emphasis: larger, in the cobalt gradient. */}
                <span className={`${s.line} ${s.accent}`}>
                  <span className={s.sel}>{words(hero.titleLine2, line1.length, s.word, false, true)}</span>
                </span>
              </h1>
              <p className={s.body}>{hero.body}</p>
              <div className={s.actions}>
                <Button href="/request-demo/" cta="Book a demo" ctaLocation="hero">
                  Book a demo
                </Button>
                <Button href="#transformation" variant="dark" cta="See how it works" ctaLocation="hero">
                  See how it works
                </Button>
              </div>
            </div>

            <div className={s.meta} data-meta>
              <a href="#problem" className={s.scroll}>
                <span className={s.scrollLine} aria-hidden="true" />
                Scroll to explore
              </a>
              <p className={s.place}>
                Grapevine, TX
                <span className={s.dash} aria-hidden="true" />
                <HeroClock />
              </p>
            </div>
          </div>

          <div className={s.morph} data-morph>
            {WIDGETS.map((spec, i) => (
              <Widget key={spec.to} spec={spec} order={i} />
            ))}
            {WIDGETS.map((spec) => (
              <FlyName key={spec.to} spec={spec} />
            ))}
          </div>
        </section>

        <section className={s.reality} aria-labelledby="reality-title">
          <div className={s.rstory} data-rstory>
            <div className={`container ${s.rhead}`}>
              <p className="kicker" data-rkicker>
                {problem.eyebrow}
              </p>
              <h2 id="reality-title" className={s.rtitle}>
                <span className={s.rline}>{words(problem.title[0], 0, s.rword, true)}</span>{" "}
                <em className={s.rline}>{words(problem.title[1], 0, s.rword, true)}</em>
              </h2>
              <p className={s.rbody} data-rbody>
                {problem.body}
              </p>
            </div>

            <ul className={s.pile} aria-label="Where information sits today">
              {problem.cards.map((card, i) => {
                const [l, t, r] = PILE[i];
                return (
                  <li
                    key={card.title}
                    className={s.slot}
                    data-slot
                    data-r={r}
                    style={{ "--l": `${l}%`, "--t": `${t}%`, "--r": `${r}deg` } as CSSProperties}
                  >
                    <span className={s.pill}>
                      {card.title}
                      <span className={s.tag}>{card.tag}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={s.closingWrap}>
            <p className={`statement ${s.closing}`} data-closing>
              More information doesn’t always mean <em>better decisions.</em>
            </p>
          </div>
        </section>

        <Solution cards={STILL_CARDS} />

        <Business sources={SOURCE_ITEMS} />
      </div>
    </div>
  );
}
