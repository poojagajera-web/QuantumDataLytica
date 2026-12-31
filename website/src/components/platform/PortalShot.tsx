import { useId, type CSSProperties, type ReactNode } from "react";
import { platform } from "@/content/platform";
import s from "./PortalShot.module.scss";

/**
 * The Workflow Designer as it is in the portal: the user's screenshot of the workflow
 * "beta-slack-hubsports" (2026-12-11), drawn in code at its own 1635 × 895 layout and scaled to
 * the column (every size is a multiple of --u, a 1635th of the width), so it stays sharp. Used by
 * Designer on /platform/ and by the hero of /platform/workflow-designer/ (WdHeroPortal). With
 * motion the notes, machines and lines arrive once it is in view (`data-in`, set by their useLive).
 */

const W = 1635;
const H = 895;
const v = (o: Record<string, string | number>) => o as CSSProperties;
const box = (x: number, y: number, w: number, h: number) => ({ "--x": x, "--y": y, "--w": w, "--h": h });

type Glyph = keyof typeof GLYPHS;
const GLYPHS = {
  home: <path d="M3.5 11 12 4l8.5 7M6 9.5V20h4.5v-5.5h3V20H18V9.5" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6v.1" />
    </>
  ),
  chevron: <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />,
  playCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.6 15.2 12 10 15.4z" />
    </>
  ),
  bell: <path d="M6.5 16v-5a5.5 5.5 0 0 1 11 0v5l1.8 2H4.7zM10 20.5a2.2 2.2 0 0 0 4 0" />,
  clock: <path d="M12 3a9 9 0 1 1-8.6 6.3M4.7 6.6l.1-.1M7 4.4l.1-.1M12 7.5V12l3 2" />,
  cost: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.8 9.4c-.5-1-1.5-1.5-2.8-1.5-1.6 0-2.8.8-2.8 2 0 2.7 5.8 1.3 5.8 4 0 1.2-1.3 2.1-3 2.1-1.4 0-2.5-.6-3-1.5M12 6.2v1.7M12 16v1.8" />
    </>
  ),
  log: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <circle cx="10.5" cy="10.5" r="2.2" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  support: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5v7M14 8.5v7" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" />
      <circle cx="12" cy="12" r="6.6" />
    </>
  ),
  close: <path d="m7 7 10 10M17 7 7 17" />,
  start: <path d="M7 4.6 19 12 7 19.4z" />,
  tag: <path d="M4.5 6.5h8.2c3.4 0 6.8 2.6 6.8 5.5s-3.4 5.5-6.8 5.5H4.5l2.6-5.5z" />,
  sync: <path d="M4.5 9.5A7.5 7.5 0 0 1 12 4.5M4.4 4.6v4.9h4.9M9 11.5h8.5l2.5 4.5-2.5 4.5H9z" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.2" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.3v2.4" />
    </>
  ),
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.6" />
      <path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6" />
    </>
  ),
  upload: <path d="M7.5 18.5a4.2 4.2 0 0 1-.6-8.4 5.6 5.6 0 0 1 10.8-1 4.7 4.7 0 0 1-.7 9.4M12 12.5v7M9.2 15l2.8-2.8 2.8 2.8" />,
  open: <path d="M7 17 17 7M9.5 7H17v7.5" />,
  chart: <path d="M4 4v16h16M7.5 15l3.6-3.8 3 2.6 4.6-5.6" />,
  link: <path d="m9.5 14.5 5-5M11 6.8l1.3-1.3a3.4 3.4 0 0 1 4.8 4.8l-1.3 1.3M13 17.2l-1.3 1.3a3.4 3.4 0 0 1-4.8-4.8L8.2 12.4" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  fit: <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />,
} as const;

function G({ n, className }: { n: Glyph; className?: string }) {
  return (
    <svg className={className ?? s.g} viewBox="0 0 24 24" aria-hidden="true">
      {GLYPHS[n]}
    </svg>
  );
}

/** Full-colour marks: HubSpot's sprocket, the Google Drive triangle, the filled padlock. */
const MARKS: Record<string, ReactNode> = {
  hubspot: (
    <svg className={s.mark} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="#ff5c35" strokeWidth="2.3" strokeLinecap="round">
        <circle cx="14.6" cy="14.4" r="3.7" />
        <path d="M14.6 10.7V6.6M11.6 12.3 6.4 8.6M12 17l-3.4 3.2" />
      </g>
      <g fill="#ff5c35">
        <circle cx="14.6" cy="5.2" r="1.9" />
        <circle cx="5.3" cy="7.8" r="2" />
        <circle cx="7.7" cy="21" r="1.6" />
      </g>
    </svg>
  ),
  drive: (
    <svg className={s.mark} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.2 3.2h7.6l7 12.2h-7.6z" fill="#ffc107" />
      <path d="M8.2 3.2 11.9 9.6 5 21.4l-3.8-6.6z" fill="#0f9d58" />
      <path d="M5 21.4 8.8 15.4h14l-3.8 6z" fill="#2f7cf6" />
    </svg>
  ),
};

/** Where each machine sits in the portal, its top and bottom port (x), and its two icons. */
const MACHINES: { at: [number, number, number, number]; top: number; bot: number; icon: Glyph | "hubspot" | "drive"; ver: Glyph; tone?: string }[] = [
  { at: [576, 97, 291, 141], top: 721, bot: 721, icon: "start", ver: "tag", tone: "green" },
  { at: [725, 285, 266, 140], top: 858, bot: 858, icon: "hubspot", ver: "sync" },
  { at: [524, 475, 273, 144], top: 643, bot: 661, icon: "lock", ver: "lock", tone: "green" },
  { at: [871, 475, 265, 144], top: 1009, bot: 1002, icon: "db", ver: "db" },
  { at: [652, 688, 295, 144], top: 806, bot: 801, icon: "drive", ver: "upload" },
];

/** The five notes: their card and the numbered disc on its corner. */
const NOTES: { at: [number, number, number, number]; disc: [number, number] }[] = [
  { at: [185, 115, 187, 121], disc: [183, 119] },
  { at: [185, 265, 187, 129], disc: [180, 271] },
  { at: [185, 427, 187, 115], disc: [180, 432] },
  { at: [185, 570, 181, 108], disc: [180, 576] },
  { at: [185, 703, 181, 109], disc: [180, 709] },
];

/** Dashed note arrows: from x, at y, to x. */
const ARROWS: [number, number, number][] = [
  [377, 169, 556],
  [377, 328, 666],
  [377, 486, 506],
  [371, 621, 512],
  [371, 751, 632],
];

/** The lines between machines (each through a link disc) and the discs. */
const WIRES = [
  "M721 240C721 285 672 305 661 337S641 420 641 470",
  "M721 240C728 256 752 259 793 259S858 262 858 281",
  "M858 427C852 437 870 447 937 447S1009 452 1009 470",
  "M661 621C661 645 700 650 737 653S806 664 806 684",
  "M1002 621C1002 642 950 648 905 653S806 664 806 684",
];
const LINKS: [number, number][] = [
  [793, 259],
  [661, 337],
  [937, 447],
  [737, 653],
  [905, 653],
];

/** Tool buttons on the right of the bar: left edge and width. */
const TOOLS: [number, number, Glyph][] = [
  [1000, 117, "bell"],
  [1125, 97, "clock"],
  [1230, 117, "cost"],
  [1355, 57, "log"],
  [1420, 85, "support"],
  [1513, 79, "gear"],
];

/** The minimap's five machines. */
const MINI: [number, number][] = [
  [1422, 694],
  [1438, 714],
  [1406, 735],
  [1438, 735],
  [1422, 756],
];

function Stats({ periods, times, trend }: { periods: readonly string[]; times: readonly string[]; trend: string }) {
  return (
    <div className={s.stats}>
      {periods.map((p, i) => (
        <p key={p}>
          <span>{p}</span>
          <b>{times[i]}</b>
          {i === 0 ? (
            <em>
              {trend}
              <G n="open" className={s.up} />
            </em>
          ) : (
            <i>--</i>
          )}
        </p>
      ))}
    </div>
  );
}

export function PortalShot({ io }: { io?: string }) {
  const p = platform.designer.portal;
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <figure className={s.shot} role="img" aria-label={p.label} data-io={io}>
      <div className={s.screen} aria-hidden="true">
        {/* The bar */}
        <div className={s.top}>
          <G n="home" className={s.home} />
          <span className={s.sep} />
          <b className={s.page}>{p.page}</b>
          <span className={s.field} style={v(box(157, 13, 205, 37))}>
            {p.name}
            <G n="info" className={s.info} />
          </span>
          <span className={s.btn} data-tone="blue" style={v(box(371, 13, 100, 36))}>
            {p.publish}
            <G n="chevron" />
          </span>
          <span className={s.btn} data-tone="green" style={v(box(480, 13, 109, 36))}>
            {p.run}
            <G n="playCircle" />
          </span>
          <span className={s.people} style={v(box(884, 14, 58, 35))}>
            {[0, 1, 2].map((k) => (
              <svg key={k} viewBox="0 0 20 30" style={v({ "--k": k })}>
                <circle cx="10" cy="9" r="6" />
                <path d="M0 30c0-8 4-12 10-12s10 4 10 12z" />
              </svg>
            ))}
          </span>
          <span className={s.tool} style={v(box(952, 13, 40, 37))}>
            <svg className={s.hash} viewBox="0 0 30 24">
              {[6, 12, 18].map((y) => [4, 9].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.35" />))}
              <path d="M17.5 4.5 16.3 19.5M23.5 4.5l-1.2 15M14 9.5h12M13.4 14.5h12" />
            </svg>
          </span>
          {TOOLS.map(([x, w, g], i) => (
            <span key={g} className={s.tool} style={v(box(x, 13, w, 37))}>
              <G n={g} />
              {p.tools[i]}
            </span>
          ))}
          <span className={s.close}>
            <G n="close" />
          </span>
        </div>

        {/* The rails */}
        <div className={s.railL}>
          <span>{p.left}</span>
        </div>
        <div className={s.railR}>
          {p.right.map((r, i) => (
            <span key={r} data-on={i === 1 ? "" : undefined} style={v({ "--t": [18, 163, 236][i] })}>
              {r}
            </span>
          ))}
        </div>

        {/* The canvas */}
        <div className={s.canvas} />

        <svg className={s.wires} viewBox={`0 0 ${W} ${H}`}>
          <defs>
            <marker id={`${id}-a`} viewBox="0 0 10 8" refX="9" refY="4" markerWidth="10" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M0 0 10 4 0 8z" fill="#2c4bd6" />
            </marker>
            <marker id={`${id}-w`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M1 1 6 4 1 7" fill="none" stroke="#9fa4ab" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {ARROWS.map(([x0, y, x1], i) => (
            <path key={i} className={s.arrow} d={`M${x0} ${y}H${x1}`} markerEnd={`url(#${id}-a)`} style={v({ "--i": i })} />
          ))}
          {WIRES.map((d, i) => (
            <path key={i} className={s.wire} d={d} pathLength={1} markerEnd={`url(#${id}-w)`} style={v({ "--i": i })} />
          ))}
        </svg>

        {LINKS.map(([x, y], i) => (
          <span key={i} className={s.linkDot} style={v({ "--x": x, "--y": y, "--i": i })}>
            <G n="link" />
          </span>
        ))}

        {/* The notes */}
        {NOTES.map(({ at, disc }, i) => {
          const n = p.notes[i];
          return (
            <div key={i} className={s.note} style={v({ ...box(...at), "--i": i })}>
              <span className={s.disc} style={v({ "--dx": disc[0] - at[0], "--dy": disc[1] - at[1] })}>
                {i + 1}
              </span>
              <p className={s.noteTitle}>
                {n.title.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
              <p className={s.noteBody}>
                {n.body.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </p>
            </div>
          );
        })}

        {/* The machines */}
        {MACHINES.map((m, i) => {
          const d = p.machines[i];
          return (
            <div
              key={d.name}
              className={s.mach}
              data-tone={m.tone}
              style={v({ ...box(...m.at), "--pt": m.top - m.at[0], "--pb": m.bot - m.at[0], "--i": i })}
            >
              <span className={s.port} data-at="top" />
              <span className={s.port} data-at="bot" />
              <p className={s.mHead}>
                <span className={s.ico}>{m.icon in MARKS ? MARKS[m.icon] : <G n={m.icon as Glyph} />}</span>
                <b>{d.name}</b>
              </p>
              <p className={s.mVer}>
                <span className={s.ico} data-ver>
                  <G n={m.ver} />
                </span>
                {d.version}
                <span className={s.details}>
                  {p.details}
                  <G n="open" />
                  <G n="chart" />
                </span>
              </p>
              <div className={s.bars}>
                <i />
                <i />
                <i />
              </div>
              <Stats periods={p.periods} times={d.times} trend={d.trend} />
            </div>
          );
        })}

        {/* Last run */}
        <div className={s.last} style={v(box(1234, 89, 339, 209))}>
          <p className={s.lastHead}>
            <b>{p.last.title}</b>
            <span className={s.btn} data-tone="green" data-small>
              {p.last.run}
              <G n="playCircle" />
            </span>
          </p>
          <p className={s.lastWhen}>{p.last.when}</p>
          <p className={s.lastTime}>
            <b>{p.last.time}</b>
            <span>{p.last.cost}</span>
          </p>
          <Stats periods={p.periods} times={p.last.times} trend={p.last.trend} />
        </div>

        {/* Zoom and the minimap */}
        <div className={s.zoom}>
          <G n="plus" />
          <G n="minus" />
          <G n="fit" />
          <svg className={s.g} viewBox="0 0 24 24">
            <rect x="5.5" y="10.5" width="13" height="10" rx="2" fill="currentColor" />
            <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
          </svg>
        </div>
        <div className={s.mini}>
          <span />
          {MINI.map(([x, y]) => (
            <i key={`${x}${y}`} style={v({ "--x": x, "--y": y })} />
          ))}
        </div>

        {/* The foot */}
        <p className={s.foot}>
          <b>{p.foot[0]}</b>
          <span>{p.foot[1]}</span>
        </p>
      </div>
    </figure>
  );
}
