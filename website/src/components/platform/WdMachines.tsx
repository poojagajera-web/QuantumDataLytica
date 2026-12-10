"use client";

import { Fragment, useRef, type CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { More } from "@/components/ui/More";
import { wd } from "@/content/workflowDesigner";
import { developer } from "@/content/developer";
import { box, iso, onLeft, onRight, onTop, pts, type Origin } from "@/components/developer/iso";
import { P as ICONS } from "./WdSections";
import { useLive } from "./useLive";
import s from "./WdMachines.module.scss";

/**
 * Workflow Designer, Quantum Machines: the words on the left; on the right an assembly line
 * drawn in the Developer Hub's isometric glass. Data comes in along a track, passes through an
 * extraction, a transformation and an analysis machine (each changing it), then through the
 * custom machine developers build in Python, drawn as a wireframe, and out as a report. The
 * labels are the copy's own words; the scene is an illustration.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// The scene: 1160 × 680, machines 104 on a side along the x axis.
const VW = 1160;
const VH = 680;
const O: Origin = [250, 170];
const P = (x: number, y: number, z = 0) => iso(x, y, z, O);
const A = 52;
const H = 96;
const seg = (a: readonly number[], b: readonly number[]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
const at = (p: readonly number[]) => ({ left: `${((p[0] / VW) * 100).toFixed(3)}%`, top: `${((p[1] / VH) * 100).toFixed(3)}%` });

type Mach = { x: number; icon: keyof typeof ICONS; face: string; name: string; role: string; custom?: boolean };
const MACHINES: Mach[] = [
  { x: 0, icon: "extract", face: "EXTRACT", name: "Extraction", role: "Brings data in" },
  { x: 210, icon: "transform", face: "TRANSFORM", name: "Transformation", role: "Prepares it" },
  { x: 420, icon: "analyse", face: "ANALYZE", name: "Analysis", role: "Processes it for the next step" },
  { x: 630, icon: "braces", face: "CUSTOM", name: "Custom machine", role: "Built in Python by developers", custom: true },
];

function geo(cx: number) {
  return {
    plinth: box(cx - A - 10, -A - 10, 0, 2 * A + 20, 2 * A + 20, 6, O),
    body: box(cx - A, -A, 6, 2 * A, 2 * A, H, O),
    core: box(cx - 16, -16, 38, 32, 32, 32, O),
    back: [seg(P(cx - A, -A, 6), P(cx - A, -A, H + 6)), seg(P(cx - A, -A, 6), P(cx + A, -A, 6)), seg(P(cx - A, -A, 6), P(cx - A, A, 6))].join(""),
    edges: [
      seg(P(cx - A, A, 6), P(cx - A, A, H + 6)),
      seg(P(cx + A, -A, 6), P(cx + A, -A, H + 6)),
      seg(P(cx - A, A, 6), P(cx + A, A, 6)),
      seg(P(cx + A, A, 6), P(cx + A, -A, 6)),
      seg(P(cx - A, -A, H + 6), P(cx + A, -A, H + 6)),
      seg(P(cx + A, -A, H + 6), P(cx + A, A, H + 6)),
      seg(P(cx + A, A, H + 6), P(cx - A, A, H + 6)),
      seg(P(cx - A, A, H + 6), P(cx - A, -A, H + 6)),
    ].join(""),
    front: seg(P(cx + A, A, 6), P(cx + A, A, H + 6)),
    heart: P(cx, 0, H / 2 + 6),
    pool: P(cx, 0),
    top: P(cx - A, -A, H + 6),
    left: P(cx - A, A, H + 6),
    right: P(cx + A, A, H + 6),
    // The label hangs off the machine's lower-left face.
    from: P(cx - 12, A, 30),
    tag: P(cx - 12, 150),
  };
}
const G = MACHINES.map((m) => geo(m.x));

// The track, and the data on it: a stretch in, three between the machines, one out.
const TRACK = pts([P(-260, -26), P(900, -26), P(900, 26), P(-260, 26)]);
const RAILS = seg(P(-260, -26), P(900, -26)) + seg(P(-260, 26), P(900, 26));
const SPINE = seg(P(-260, 0), P(900, 0));
type Run = { x0: number; d: number; t: string; dur: number };
const RUNS: Run[] = [
  { x0: -250, d: 172, t: "raw", dur: 3.2 },
  { x0: A + 4, d: 210 - 2 * A - 26, t: "x", dur: 1.6 },
  { x0: 210 + A + 4, d: 210 - 2 * A - 26, t: "t", dur: 1.6 },
  { x0: 420 + A + 4, d: 210 - 2 * A - 26, t: "a", dur: 1.6 },
  { x0: 630 + A + 4, d: 150, t: "c", dur: 2.6 },
];
const C = 0.8660254;

// The floor: a grid that fades out from under the line.
const GRID = [
  ...Array.from({ length: 22 }, (_, k) => seg(P(-490 + k * 70, -420), P(-490 + k * 70, 420))),
  ...Array.from({ length: 13 }, (_, j) => seg(P(-490, -420 + j * 70), P(1050, -420 + j * 70))),
].join("");

// Out at the end: the report, lying on the floor, its bars on top.
const REPORT = box(850, -40, 0, 80, 80, 8, O);

// The code card's leader, from the custom machine's right face.
const CODE_FROM = P(630 + A, 6, 58);
const CODE_AT: [number, number] = [866, 220];

function Faces({ b, cls }: { b: { top: string; left: string; right: string }; cls: string }) {
  return (
    <g className={cls}>
      <polygon points={b.left} data-f="l" />
      <polygon points={b.right} data-f="r" />
      <polygon points={b.top} data-f="t" />
    </g>
  );
}

function Packet({ run, k }: { run: Run; k: number }) {
  const b = box(run.x0, -9, 0, 18, 18, 18, O);
  return (
    <g
      className={s.packet}
      data-t={run.t}
      style={vars({ "--dx": `${(run.d * C).toFixed(1)}px`, "--dy": `${(run.d * 0.5).toFixed(1)}px`, "--dur": `${run.dur}s`, "--delay": `${(-k * run.dur) / 2}s` })}
    >
      <polygon points={b.left} data-f="l" />
      <polygon points={b.right} data-f="r" />
      <polygon points={b.top} data-f="t" />
    </g>
  );
}

function Scene() {
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className={s.svg} aria-hidden="true">
      <defs>
        <radialGradient id="wm-floor" cx="0.46" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="wm-fade">
          <rect width={VW} height={VH} fill="url(#wm-floor)" />
        </mask>
        <radialGradient id="wm-pool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3d7eff" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#3d7eff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#3d7eff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="wm-heart" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dfe9ff" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#5c92ff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#3d7eff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wm-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#96baff" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="wm-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d7eff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#3d7eff" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="wm-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="wm-track" gradientUnits="userSpaceOnUse" x1={P(-260, 0)[0]} y1="0" x2={P(900, 0)[0]} y2="0">
          <stop offset="0" stopColor="#5c92ff" stopOpacity="0" />
          <stop offset="0.25" stopColor="#5c92ff" stopOpacity="0.16" />
          <stop offset="0.85" stopColor="#5c92ff" stopOpacity="0.12" />
          <stop offset="1" stopColor="#dfe9ff" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Floor, light, track. */}
      <path className={s.grid} d={GRID} mask="url(#wm-fade)" />
      {G.map((g, i) => (
        <ellipse key={i} cx={g.pool[0]} cy={g.pool[1]} rx="150" ry="76" fill="url(#wm-pool)" className={s.pool} data-custom={MACHINES[i].custom || undefined} />
      ))}
      <polygon className={s.track} points={TRACK} fill="url(#wm-track)" />
      <path className={s.rails} d={RAILS} />
      <path className={s.spine} d={SPINE} />

      {/* The data in, then each machine with the data that leaves it. */}
      {[0, 1].map((k) => (
        <Packet key={k} run={RUNS[0]} k={k} />
      ))}
      {MACHINES.map((m, i) => {
        const g = G[i];
        return (
          <Fragment key={m.name}>
            <Faces b={g.plinth} cls={s.plinth} />
            <g className={m.custom ? s.wire : s.glass} style={vars({ "--i": i })}>
              <path className={s.back} d={g.back} />
              {!m.custom && (
                <>
                  <circle className={s.heart} cx={g.heart[0]} cy={g.heart[1]} r="66" fill="url(#wm-heart)" />
                  <Faces b={g.core} cls={s.core} />
                  <polygon className={s.face} points={g.body.left} fill="url(#wm-left)" />
                  <polygon className={s.face} points={g.body.right} fill="url(#wm-right)" />
                  <polygon className={s.face} points={g.body.top} fill="url(#wm-top)" />
                </>
              )}
              {m.custom && <polygon className={s.ghostTop} points={g.body.top} />}
              <g transform={onTop(g.top)}>
                <g className={s.mark} transform="translate(30 30) scale(1.85)">
                  {ICONS[m.icon]}
                </g>
              </g>
              <g transform={onRight(g.right)} className={s.plate}>
                <text x="14" y="24">
                  {m.face}
                </text>
                {[0, 1, 2].map((d) => (
                  <circle key={d} cx={18 + d * 14} cy="80" r="3.6" style={vars({ "--d": d })} />
                ))}
              </g>
              <g transform={onLeft(g.left)} className={s.slots}>
                {[0, 1, 2].map((r) => (
                  <rect key={r} x="16" y={22 + r * 14} width={[64, 48, 56][r]} height="5" rx="2.5" />
                ))}
              </g>
              <path className={s.edges} d={g.edges} />
              <path className={s.front} d={g.front} />
            </g>
            {RUNS[i + 1] && [0, 1].map((k) => <Packet key={k} run={RUNS[i + 1]} k={k} />)}
          </Fragment>
        );
      })}

      {/* The report at the end of the line. */}
      <Faces b={REPORT} cls={s.report} />
      <g transform={onTop(P(850, -40, 8))} className={s.reportBars}>
        {[30, 46, 38, 58].map((h, k) => (
          <rect key={k} x={12 + k * 15} y={68 - h} width="9" height={h} rx="2" />
        ))}
      </g>

      {/* Leaders to the labels and the code card. */}
      {G.map((g, i) => (
        <g key={i} className={s.leader}>
          <path d={seg(g.from, g.tag)} />
          <circle cx={g.from[0]} cy={g.from[1]} r="3.5" />
        </g>
      ))}
      <g className={s.leader}>
        <path d={seg(CODE_FROM, CODE_AT)} />
        <circle cx={CODE_FROM[0]} cy={CODE_FROM[1]} r="3.5" />
      </g>
    </svg>
  );
}

export function WdMachines() {
  const root = useRef<HTMLElement>(null);
  const b = wd.blocks[0];
  const code = developer.hero.scene;
  useLive(root);
  return (
    <section ref={root} id={b.key} className={s.section} data-header="dark">
      <div className={`container ${s.wrap}`}>
        <div className={s.text}>
          <Reveal>
            <p className="kicker">{b.eyebrow}</p>
          </Reveal>
          <SplitHeading className={s.title}>
            {b.title[0]} <em>{b.title[1]}</em>
          </SplitHeading>
          {b.body.map((p) => (
            <Reveal key={p} delay={0.05} y={30} rotateX={0}>
              <p className={s.para}>{p}</p>
            </Reveal>
          ))}
          <Reveal className={s.links} delay={0.1} y={24} rotateX={0}>
            {b.links.map((l) => (
              <More key={l.href} href={l.href} location={`workflow-designer-${b.key}`}>
                {l.label}
              </More>
            ))}
          </Reveal>
        </div>

        <figure className={s.stage} data-io="top 80%" role="img" aria-label="Illustration: data passing along a line of Quantum Machines, extraction, transformation and analysis, then a custom machine built in Python, and out as a report">
          <Scene />
          {MACHINES.map((m, i) => (
            <span key={m.name} className={s.tag} data-custom={m.custom || undefined} style={{ ...at(G[i].tag), ...vars({ "--i": i }) }}>
              <span className={s.tagNo}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.tagText}>
                <b>{m.name}</b>
                <em>{m.role}</em>
              </span>
            </span>
          ))}
          <span className={s.code} style={at(CODE_AT)}>
            <span className={s.codeBar}>
              <i />
              <i />
              <i />
              <b>main.py</b>
            </span>
            <span className={s.codeBody}>
              {code.code.map((line, k) => (
                <code key={k} style={vars({ "--k": k })}>
                  {line}
                </code>
              ))}
            </span>
          </span>
        </figure>
      </div>
    </section>
  );
}
