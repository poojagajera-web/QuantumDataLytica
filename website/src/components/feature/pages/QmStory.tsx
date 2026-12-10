"use client";

import { useRef } from "react";
import { FEATURES } from "@/content/features";
import { MQ, gsap, useGSAP } from "@/lib/gsap";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./QmStory.module.scss";

/**
 * Quantum Machines, sections 2–5, each in its own design (section 1 stays on the shared white
 * stage). The titles and paragraphs are the page's SEO copy, word for word; the labels inside
 * the drawings are illustrative. Every drawing is finished by default (no JS, reduced motion);
 * with motion the feature story's root gets `data-live` and each stage `data-in` in view.
 *   2. Build: copies of ready-made machines leave the library and drop into the workflow as
 *      the page scrolls, then data runs through.
 *   3. Python: a dark developer side types the code, the custom machine it becomes slides
 *      into the light business side's workflow, and the report fills in.
 *   4. Reuse: the words between two cards, one machine feeding three workflows and one
 *      nested workflow feeding two.
 *   5. Plan: a planner types the result needed, works back to the machines, then runs
 *      forward; two examples take turns.
 */

const QM = FEATURES["quantum-machines"];
// =====================================================================================
// 2. Build with reusable data microservices: the library above, the workflow below.
// =====================================================================================
const LIB: { icon: IconName; name: string }[] = [
  { icon: "extract", name: "Extract" },
  { icon: "transform", name: "Transform" },
  { icon: "integrate", name: "Integrate" },
  { icon: "analyse", name: "Analyze" },
  { icon: "score", name: "Score" },
];
const STEPS: { icon: IconName; name: string; job: string; io: [string, string] }[] = [
  { icon: "extract", name: "Extract", job: "Pulls data from a source", io: ["source", "rows"] },
  { icon: "transform", name: "Transform", job: "Cleans and reshapes it", io: ["rows", "clean rows"] },
  { icon: "integrate", name: "Integrate", job: "Joins it with other data", io: ["2 tables", "1 table"] },
  { icon: "analyse", name: "Analyze", job: "Finds the pattern in it", io: ["table", "summary"] },
];
// Library chips (164 × 64) and the workflow's blocks (180 × 180), in stage pixels.
const CHIP = (k: number) => ({ x: 60 + k * 179, y: 100, w: 164, h: 64 });
const GAP = 140 / 3;
const BLOCK = (k: number) => ({ x: 70 + k * (180 + GAP), y: 318, w: 180, h: 180 });
// How far each block travels: from its chip's centre to its slot's.
const FLY = STEPS.map((_, k) => {
  const c = CHIP(k);
  const b = BLOCK(k);
  return { x: c.x + c.w / 2 - (b.x + b.w / 2), y: c.y + c.h / 2 - (b.y + b.h / 2) };
});

function Build({ sec }: { sec: Sec }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const stage = el.querySelector<HTMLElement>("[data-build]");
        if (!stage) return;
        const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, stage);
        const blocks = q("[data-block]");
        const chips = q("[data-chip]");
        const wires = q("[data-wire]");
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage,
            start: "top 60%",
            end: "top 10%",
            scrub: 0.7,
            onUpdate: (st) => stage.toggleAttribute("data-done", st.progress > 0.985),
          },
        });
        blocks.forEach((b, k) => {
          const t = k * 0.9;
          tl.fromTo(chips[k], { "--hot": 0 }, { "--hot": 1, duration: 0.3 }, t)
            .to(chips[k], { "--hot": 0, duration: 0.4 }, t + 0.8)
            .fromTo(b, { x: FLY[k].x, y: FLY[k].y, scale: 0.4, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 1, ease: "power2.inOut" }, t);
          if (wires[k]) tl.fromTo(wires[k], { scaleX: 0 }, { scaleX: 1, duration: 0.45 }, t + 0.95);
        });
        tl.fromTo(q("[data-drop]"), { scaleY: 0 }, { scaleY: 1, duration: 0.35 }, 3.6).fromTo(q("[data-out]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 3.9);
        return () => stage.removeAttribute("data-done");
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  const last = BLOCK(3);
  return (
    <section ref={ref} className={`${sk.section} ${s.build}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1000}
          h={676}
          className={sk.canvas}
          io="top 85%"
          extra={{ "data-build": "" }}
          label="Illustration: a library of five ready-made Quantum Machines above a workflow canvas. Copies of Extract, Transform, Integrate and Analyze drop from the library into the workflow, which connects them in order and produces a monthly sales file; the library keeps every machine for the next workflow."
        >
          {/* The library. */}
          <div className={`${sk.at} ${s.lib}`} style={at(40, 36, 920, 156)}>
            <span className={s.libName}>
              <span className={s.libIcon}>
                <Icon name="machine" />
              </span>
              Machine library
            </span>
            <span className={s.pill}>
              <Icon name="machine" /> A machine supplies a block
            </span>
          </div>
          {LIB.map((m, k) => {
            const c = CHIP(k);
            return (
              <div key={m.name} className={`${sk.at} ${s.chip}`} data-chip="" style={at(c.x, c.y, c.w, c.h)}>
                <span className={s.chipIcon}>
                  <Icon name={m.icon} />
                </span>
                {m.name}
                <i className={s.grip} />
              </div>
            );
          })}

          {/* The workflow. */}
          <div className={`${sk.at} ${s.zone}`} style={at(40, 262, 920, 378)}>
            <span className={s.zoneName}>
              <Icon name="canvas" /> Workflow · Monthly sales file
            </span>
            <span className={`${s.pill} ${s.pillZone}`}>
              <Icon name="canvas" /> The workflow sets the order
            </span>
          </div>
          {STEPS.slice(0, 3).map((_, k) => {
            const a = BLOCK(k);
            return <i key={k} className={`${sk.at} ${s.wire}`} data-wire="" style={at(a.x + a.w, a.y + a.h / 2 - 1, GAP, 2, { "--k": k })} />;
          })}
          {STEPS.map((m, k) => {
            const b = BLOCK(k);
            return (
              <div key={m.name} className={`${sk.at} ${s.block}`} data-block="" style={at(b.x, b.y, b.w, b.h, { "--k": k })}>
                <span className={s.blockTop}>
                  <span className={s.blockIcon}>
                    <Icon name={m.icon} />
                  </span>
                  <span className={s.blockNo}>Step {k + 1}</span>
                </span>
                <b>{m.name}</b>
                <p>{m.job}</p>
                <span className={s.blockIo}>
                  {m.io[0]} <Icon name="arrow" /> {m.io[1]}
                </span>
              </div>
            );
          })}
          <i className={`${sk.at} ${s.drop}`} data-drop="" style={at(last.x + last.w / 2 - 1, last.y + last.h, 2, 58)} />
          <div className={`${sk.at} ${s.out}`} data-out="" style={at(70, 556, 860, 56)}>
            <span className={s.outLabel}>Output</span>
            <span className={s.outIcon}>
              <Icon name="file" />
            </span>
            <b>Monthly sales file</b>
            <span className={s.ok}>
              <Icon name="check" /> Ready
            </span>
          </div>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 3. Add Python for a task that needs it: two sides of one stage.
// =====================================================================================
type Seg = [string, ("cm" | "kw" | "fn" | "str")?];
const PY: Seg[][] = [
  [["# Flag rates outside the agreed band", "cm"]],
  [["def", "kw"], [" "], ["run", "fn"], ["(rows, low, high):"]],
  [["    "], ["for", "kw"], [" row "], ["in", "kw"], [" rows:"]],
  [["        rate = row["], ['"rate"', "str"], ["]"]],
  [["        row["], ['"flag"', "str"], ["] = "], ["not", "kw"], [" low <= rate <= high"]],
  [["    "], ["return", "kw"], [" rows"]],
];
// Each line types after the one before it.
const PER_CHAR = 0.022;
const PY_LINES = PY.reduce<{ segs: Seg[]; n: number; d: number }[]>((acc, segs) => {
  const n = segs.reduce((m, [t]) => m + t.length, 0);
  const prev = acc[acc.length - 1];
  const d = prev ? prev.d + prev.n * PER_CHAR + 0.12 : 0.4;
  acc.push({ segs, n, d });
  return acc;
}, []);
const PY_END = PY_LINES[PY_LINES.length - 1].d + PY_LINES[PY_LINES.length - 1].n * PER_CHAR;

const STATUS = ["Written", "Tested", "Packaged"];
const RATES: [string, number][] = [
  ["King", 104],
  ["Queen", 131],
  ["Suite", 118],
  ["Twin", 88],
  ["Studio", 97],
];
const BAND: [number, number] = [90, 120];

function Python({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.python}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={568}
          className={s.duo}
          io="top 78%"
          css={{ "--end": `${PY_END.toFixed(2)}s` }}
          label="Illustration: on the dark side, a developer writes a short Python function that flags rates outside an agreed band; it is tested and packaged as a custom Quantum Machine. On the light side, the business team's visual workflow takes the new machine between two ready-made steps, and the rate report flags the two rates outside the band."
        >
          <div className={`${sk.at} ${s.dark}`} style={at(0, 0, 864, 568)} />
          <div className={`${sk.at} ${s.light}`} style={at(864, 0, 864, 568)} />
          <i className={`${sk.at} ${s.seam}`} style={at(863, 0, 2, 568)} />
          <span className={`${sk.at} ${s.side}`} style={at(64, 46)}>
            Developer
          </span>
          <span className={`${sk.at} ${s.side} ${s.sideInk}`} style={at(944, 46)}>
            Business team
          </span>

          {/* The editor. */}
          <div className={`${sk.at} ${s.editor}`} style={at(64, 92, 600, 412)}>
            <div className={s.edBar}>
              <i />
              <i />
              <i />
              <span className={s.edFile}>
                <Icon name="braces" /> flag_rates.py
              </span>
              <span className={s.pill}>Python</span>
            </div>
            <pre className={s.code}>
              {PY_LINES.map(({ segs, n, d }, i) => (
                <span key={i} className={s.codeLine}>
                  <span className={s.ln}>{i + 1}</span>
                  <code style={vars({ "--n": n, "--d": `${d.toFixed(2)}s` })}>
                    {segs.map(([t, c], j) => (
                      <span key={j} className={c ? s[c] : undefined}>
                        {t}
                      </span>
                    ))}
                  </code>
                  {i === PY_LINES.length - 1 && <i className={s.caret} />}
                </span>
              ))}
            </pre>
            <div className={s.edFoot}>
              {STATUS.map((t, k) => (
                <span key={t} className={s.status} style={vars({ "--k": k })}>
                  <Icon name="check" /> {t}
                </span>
              ))}
            </div>
          </div>
          <svg className={`${sk.at} ${s.duoWires}`} style={at(0, 0, 1728, 568)} viewBox="0 0 1728 568">
            <path className={s.hand} d="M664 300H944" pathLength={100} />
            <path className={s.handRun} d="M664 300H944" pathLength={100} />
            <path className={s.chain} d="M1084 172V250M1084 350V428M1224 466H1288" />
            <path className={s.chainRun} d="M1084 172V250" pathLength={100} />
            <path className={s.chainRun} d="M1084 350V428" pathLength={100} style={vars({ "--k": 1 })} />
            <path className={s.chainRun} d="M1224 466H1288" pathLength={100} style={vars({ "--k": 2 })} />
          </svg>

          {/* The business side: the workflow, the slot the machine drops into, the report. */}
          <div className={`${sk.at} ${s.lnode}`} style={at(944, 96, 280, 76)}>
            <span className={s.lnodeIcon}>
              <Icon name="extract" />
            </span>
            <span>
              <b>Read rates</b>
              <small>Ready-made machine</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.slot}`} style={at(944, 250, 280, 100)} />
          <div className={`${sk.at} ${s.custom}`} style={at(944, 250, 280, 100)}>
            <span className={s.customIcon}>
              <Icon name="braces" />
            </span>
            <span>
              <b>Flag rates</b>
              <small>Custom machine · Python</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.lnode}`} style={at(944, 428, 280, 76)}>
            <span className={s.lnodeIcon}>
              <Icon name="report" />
            </span>
            <span>
              <b>Rate report</b>
              <small>Ready-made machine</small>
            </span>
          </div>
          <div className={`${sk.at} ${s.report}`} style={at(1288, 96, 376, 408)}>
            <div className={s.repHead}>
              <span className={s.lnodeIcon}>
                <Icon name="report" />
              </span>
              <b>Rate report</b>
              <span className={s.band}>
                Band {BAND[0]}–{BAND[1]}
              </span>
            </div>
            <div className={s.repCols}>
              <span>Room type</span>
              <span>Rate</span>
              <span>Check</span>
            </div>
            {RATES.map(([room, rate], k) => {
              const out = rate < BAND[0] || rate > BAND[1];
              return (
                <div key={room} className={s.repRow} data-flag={out ? "" : undefined} style={vars({ "--k": k })}>
                  <span>{room}</span>
                  <span className={s.rate}>{rate}</span>
                  <span className={s.verdict}>
                    <Icon name={out ? "flag" : "check"} /> {out ? "Flagged" : "In band"}
                  </span>
                </div>
              );
            })}
          </div>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 4. Reuse a step or reuse a process: the words between the two levels.
// =====================================================================================
type Pill = [IconName, string];
const STEP_FLOWS: { name: string; pills: [Pill, Pill, Pill] }[] = [
  { name: "Sales report", pills: [["extract", "Read orders"], ["transform", "Clean columns"], ["report", "Build report"]] },
  { name: "Stock file", pills: [["extract", "Read stock"], ["transform", "Clean columns"], ["file", "Export file"]] },
  { name: "Partner feed", pills: [["extract", "Read feed"], ["transform", "Clean columns"], ["bolt", "Send update"]] },
];
const PROC_FLOWS: { name: string; pills: [Pill, Pill, Pill] }[] = [
  { name: "Revenue review", pills: [["db", "Read bookings"], ["nest", "Prepare data"], ["report", "Revenue report"]] },
  { name: "Churn scoring", pills: [["db", "Read accounts"], ["nest", "Prepare data"], ["score", "Score accounts"]] },
];
const CARD_W = 600;
const CARD_H = 650;
const COL_Y = 300;

function Flows({ flows, from, colW }: { flows: typeof STEP_FLOWS; from: [number, number]; colW: number }) {
  const gap = 20;
  const x0 = (CARD_W - (flows.length * colW + (flows.length - 1) * gap)) / 2;
  return (
    <>
      <svg className={`${sk.at} ${s.fan}`} style={at(0, 0, CARD_W, CARD_H)} viewBox={`0 0 ${CARD_W} ${CARD_H}`}>
        {flows.map((f, k) => {
          const cx = x0 + k * (colW + gap) + colW / 2;
          const m = (from[1] + COL_Y) / 2;
          const d = `M${from[0]} ${from[1]}C${from[0]} ${m} ${cx} ${m} ${cx} ${COL_Y}`;
          return (
            <g key={f.name} style={vars({ "--k": k })}>
              <path className={s.fanLine} d={d} />
              <path className={s.fanRun} d={d} pathLength={100} />
            </g>
          );
        })}
      </svg>
      {flows.map((f, k) => {
        const x = x0 + k * (colW + gap);
        return (
          <div key={f.name} className={`${sk.at} ${s.col}`} style={at(x, COL_Y, colW, undefined, { "--k": k })}>
            <span className={s.colName}>
              <Icon name="canvas" /> {f.name}
            </span>
            {f.pills.map(([icon, name], j) => (
              <span key={name + j} className={s.mini} data-hl={j === 1 ? "" : undefined}>
                <Icon name={icon} />
                {name}
                {j === 1 && icon === "nest" && <small>3 steps</small>}
              </span>
            ))}
          </div>
        );
      })}
    </>
  );
}

function Reuse({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.reuse}`} data-header="dark">
      <div className={`container ${s.trio}`}>
        <Stage
          w={CARD_W}
          h={CARD_H}
          className={s.level}
          label="Illustration: one Quantum Machine, Clean columns, reused as a single step in three workflows: a sales report, a stock file and a partner feed."
        >
          <div className={`${sk.at} ${s.levelHead}`} style={at(36, 34, 528)}>
            <b>Reuse a step</b>
            <span className={s.pill}>
              <Icon name="machine" /> Quantum Machine
            </span>
          </div>
          <div className={`${sk.at} ${s.master}`} style={at(170, 104, 260, 100)}>
            <span className={s.masterIcon}>
              <Icon name="transform" />
            </span>
            <span>
              <b>Clean columns</b>
              <small>One machine</small>
            </span>
          </div>
          <Flows flows={STEP_FLOWS} from={[300, 204]} colW={164} />
          <span className={`${sk.at} ${s.used}`} style={at(0, 608, CARD_W)}>
            Used in 3 workflows
          </span>
        </Stage>

        <div className={s.middle}>
          <Title sec={sec} className={s.titleCenter} />
          <Body sec={sec} />
          <span className={s.scale} aria-hidden="true">
            <span>
              <Icon name="machine" /> Step
            </span>
            <i />
            <span>
              <Icon name="nest" /> Process
            </span>
          </span>
        </div>

        <Stage
          w={CARD_W}
          h={CARD_H}
          className={s.level}
          label="Illustration: one nested workflow, Prepare data (extract, clean, check), reused as a whole sequence inside two workflows: a revenue review and a churn scoring job."
        >
          <div className={`${sk.at} ${s.levelHead}`} style={at(36, 34, 528)}>
            <b>Reuse a process</b>
            <span className={s.pill}>
              <Icon name="nest" /> Nested workflow
            </span>
          </div>
          <div className={`${sk.at} ${s.pack}`} style={at(60, 112, 480, 116)}>
            <span className={s.packName}>
              <Icon name="nest" /> Prepare data
            </span>
            {(
              [
                ["extract", "Extract"],
                ["transform", "Clean"],
                ["check", "Check"],
              ] as Pill[]
            ).map(([icon, name]) => (
              <span key={name} className={s.mini}>
                <Icon name={icon} />
                {name}
              </span>
            ))}
          </div>
          <Flows flows={PROC_FLOWS} from={[300, 228]} colW={254} />
          <span className={`${sk.at} ${s.used}`} style={at(0, 608, CARD_W)}>
            Used in 2 workflows
          </span>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 5. Start from the result you need: plan backwards, then run forwards.
// =====================================================================================
type Plan = { goal: string; steps: [Pill, Pill]; subs: [string, string]; out: [IconName, string]; preview: "table" | "rank" };
const PLANS: Plan[] = [
  { goal: "A prepared file", steps: [["extract", "Extract"], ["transform", "Transform"]], subs: ["Read the export", "Fix the columns"], out: ["file", "Prepared file"], preview: "table" },
  { goal: "A ranked list of accounts", steps: [["analyse", "Analyze"], ["score", "Score"]], subs: ["Find the trend", "Rate each account"], out: ["target", "Ranked accounts"], preview: "rank" },
];

function PlanLayer({ p, k }: { p: Plan; k: number }) {
  return (
    <div className={s.layer} style={vars({ "--off": `${-k * 7}s` })} data-layer={k}>
      <span className={`${sk.at} ${s.goal}`} style={at(136, 78)}>
        {p.goal}
      </span>
      {/* The result first, then what it needs, right to left. */}
      <div className={`${sk.at} ${s.result}`} style={at(690, 216, 270, 188)} data-step="0">
        <div className={s.resHead}>
          <span className={s.resIcon}>
            <Icon name={p.out[0]} />
          </span>
          <span>
            <b>{p.out[1]}</b>
            <small>The result</small>
          </span>
        </div>
        {p.preview === "table" ? (
          <div className={s.prevTable}>
            {[0, 1, 2, 3].map((r) => (
              <span key={r}>
                <i />
                <i />
                <i />
              </span>
            ))}
          </div>
        ) : (
          <ol className={s.prevRank}>
            {[0.92, 0.74, 0.55].map((w, r) => (
              <li key={r} style={vars({ "--w": w })}>
                <span>{r + 1}</span>
                <i />
              </li>
            ))}
          </ol>
        )}
      </div>
      {([1, 0] as const).map((i, n) => (
        <div key={i} className={`${sk.at} ${s.need}`} style={i === 1 ? at(610, 290, 80, 40) : at(290, 290, 70, 40)} data-step={1 + n * 2}>
          <span>needs</span>
          <i />
        </div>
      ))}
      {([1, 0] as const).map((i, n) => {
        const [icon, name] = p.steps[i];
        return (
          <div key={name} className={`${sk.at} ${s.pstep}`} style={at(i === 1 ? 360 : 40, 248, 250, 124)} data-step={2 + n * 2}>
            <span className={s.pstepIcon}>
              <Icon name={icon} />
            </span>
            <span>
              <small>Step {i + 1}</small>
              <b>{name}</b>
              <em>{p.subs[i]}</em>
            </span>
          </div>
        );
      })}
      {[165, 485, 825].map((x, i) => (
        <span key={x} className={`${sk.at} ${s.mark}`} data-mark={i} style={at(x - 16, 516, 32, 32)}>
          {i < 2 ? i + 1 : <Icon name="check" />}
        </span>
      ))}
    </div>
  );
}

function PlanSection({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.plan}`} data-header="dark">
      <div className={`container ${sk.split} ${sk.flip}`}>
        <Stage
          w={1000}
          h={600}
          className={sk.canvas}
          io="top 78%"
          label="Illustration: planning backwards from the output. For a prepared file, the planner works back to transformation, then extraction; for a ranked list of accounts, to scoring, then analysis. Each plan then runs forwards in order."
        >
          <div className={`${sk.at} ${s.goalBar}`} style={at(40, 40, 920, 92)}>
            <span className={s.goalIcon}>
              <Icon name="target" />
            </span>
            <small>Result you need</small>
            <span className={s.back}>
              <Icon name="arrow" /> Plan backwards from the output
            </span>
          </div>
          <span className={`${sk.at} ${s.lane}`} style={at(40, 166)}>
            Machines needed
          </span>
          <span className={`${sk.at} ${s.lane} ${s.laneOk}`} style={at(690, 166)}>
            Result
          </span>
          <i className={`${sk.at} ${s.rail}`} style={at(165, 531, 660, 2)} />
          <span className={`${sk.at} ${s.lane}`} style={at(40, 470)}>
            Run order
          </span>
          {PLANS.map((p, k) => (
            <PlanLayer key={p.goal} p={p} k={k} />
          ))}
          <i className={`${sk.at} ${s.runner}`} style={at(161, 527, 10, 10)} />
        </Stage>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
      </div>
    </section>
  );
}

const [, B, C, D, E] = QM.sections;

// Sections 2–5 of the Quantum Machines page, for FeatureStory’s `own`.
export const QmBuild = () => <Build sec={B} />;
export const QmPython = () => <Python sec={C} />;
export const QmReuse = () => <Reuse sec={D} />;
export const QmPlan = () => <PlanSection sec={E} />;
