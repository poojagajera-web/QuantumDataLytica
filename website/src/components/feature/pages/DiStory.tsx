"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURES } from "@/content/features";
import { curve } from "../Kit";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./DiStory.module.scss";

/**
 * Data Integration, sections 2, 3 and 5 in their own designs (sections 1 and 4 stay shared).
 * The titles and paragraphs are the page's SEO copy, word for word; the labels inside the
 * drawings are illustrative. Each drawing is finished by default (no JS, reduced motion).
 *   2. Fits: a cross-section in three columns (where data enters, the preparation it passes
 *      through, where it goes), with a custom Python machine as an optional detour.
 *   3. Categories: a process picker (hover picks a process); the four connection categories
 *      light up as the source or destination that process needs, and the rest step back.
 *   5. Handoff: today's manual steps on a rail, bracketed into the three answers of a demo
 *      brief; each group lights in turn and its answer is ticked off.
 */

const DI = FEATURES["data-integration"];
const [, B, C, , E] = DI.sections;

// =====================================================================================
// 2. How the data integration platform fits together.
// =====================================================================================
const SOURCES: { icon: IconName; name: string; sub: string }[] = [
  { icon: "db", name: "Database", sub: "Tables and transactions" },
  { icon: "app", name: "Business app", sub: "Records" },
  { icon: "file", name: "Files", sub: "Exports and spreadsheets" },
];
const SRC_Y = [136, 230, 324];
const PREP: { icon: IconName; name: string; sub: string }[] = [
  { icon: "extract", name: "Extract", sub: "Pull the rows" },
  { icon: "transform", name: "Transform", sub: "Clean and shape" },
  { icon: "integrate", name: "Integrate", sub: "Join the sources" },
];
const PREP_X = [480, 760, 1040];
const MID = 268;
const BARS = [0.42, 0.66, 0.5, 0.82, 0.6, 0.94];

function Fits({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.fits}`} data-header="dark">
      <div className="container">
        <div className={sk.head}>
          <Title sec={sec} />
          <div className={sk.headBody}>
            <Body sec={sec} />
          </div>
        </div>
        <Stage
          w={1728}
          h={540}
          className={`${sk.canvas} ${s.cross}`}
          io="top 78%"
          label="Illustration: a cross-section of an integration workflow. Data enters from a database, a business app and files; passes through preparation steps that extract, transform and integrate it, with an optional custom Python machine added by a developer; and goes out as a shared report."
        >
          {/* The three columns: their dividers, headings and outlined words. */}
          <i className={`${sk.at} ${s.divider}`} style={at(440, 40, 1, 460)} />
          <i className={`${sk.at} ${s.divider}`} style={at(1300, 40, 1, 460)} />
          {(
            [
              [60, "pin", "Enters", "Where information comes in"],
              [480, "transform", "Preparation", "The steps it passes through"],
              [1340, "target", "Goes", "Where the result goes"],
            ] as [number, IconName, string, string][]
          ).map(([x, icon, name, sub]) => (
            <span key={name}>
              <span className={`${sk.at} ${s.colHead}`} style={at(x, 40)}>
                <span className={s.colIcon}>
                  <Icon name={icon} />
                </span>
                <span>
                  <b>{name}</b>
                  <small>{sub}</small>
                </span>
              </span>
              <span className={`${sk.at} ${s.ghost}`} style={at(x - 10, 456)}>
                {name}
              </span>
            </span>
          ))}

          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1728, 540)} viewBox="0 0 1728 540">
            {SRC_Y.map((y, i) => {
              const d = curve(380, y + 38, PREP_X[0], MID);
              return (
                <g key={y} style={vars({ "--k": i })}>
                  <path className={s.line} d={d} />
                  <path className={s.run} d={d} pathLength={100} />
                </g>
              );
            })}
            {[0, 1].map((i) => (
              <path key={i} className={s.line} d={`M${PREP_X[i] + 220} ${MID}H${PREP_X[i + 1]}`} />
            ))}
            <path className={s.line} d={`M${PREP_X[2] + 220} ${MID}H1340`} />
            <path className={s.run} d={`M${PREP_X[2] + 220} ${MID}H1340`} pathLength={100} style={vars({ "--k": 8 })} />
            {/* The optional detour through a custom Python machine. */}
            <path className={s.detour} d={`M${PREP_X[1] + 110} ${MID + 75}V${MID + 116}M${PREP_X[2] + 110} ${MID + 116}V${MID + 75}`} />
          </svg>

          {SOURCES.map((src, i) => (
            <div key={src.name} className={`${sk.at} ${s.src}`} style={at(60, SRC_Y[i], 320, 76, { "--k": i })}>
              <span className={s.srcIcon}>
                <Icon name={src.icon} />
              </span>
              <span>
                <b>{src.name}</b>
                <small>{src.sub}</small>
              </span>
              <i className={s.live} />
            </div>
          ))}

          {PREP.map((m, i) => (
            <div key={m.name} className={`${sk.at} ${s.machine}`} style={at(PREP_X[i], MID - 75, 220, 150, { "--k": i })}>
              <span className={s.machineIcon}>
                <Icon name={m.icon} />
              </span>
              <b>{m.name}</b>
              <small>{m.sub}</small>
              <i className={s.scan} />
            </div>
          ))}

          <div className={`${sk.at} ${s.custom}`} style={at(PREP_X[1] + 40, MID + 116, 420, 72)}>
            <span className={s.customIcon}>
              <Icon name="braces" />
            </span>
            <span>
              <b>Custom Python machine</b>
              <small>Added by a developer</small>
            </span>
            <span className={s.optional}>Optional</span>
          </div>

          <div className={`${sk.at} ${s.report}`} style={at(1340, MID - 104, 328, 208)}>
            <div className={s.reportHead}>
              <span className={s.srcIcon}>
                <Icon name="report" />
              </span>
              <span>
                <b>Report</b>
                <small>Shared result</small>
              </span>
            </div>
            <div className={s.chart}>
              {BARS.map((h, i) => (
                <i key={i} style={vars({ "--h": h, "--i": i })} />
              ))}
            </div>
          </div>
        </Stage>
      </div>
    </section>
  );
}

// =====================================================================================
// 3. Choose the connection category.
// =====================================================================================
type Cat = "db" | "saas" | "cloud" | "api";
const CATS: { id: Cat; icon: IconName; name: string; line: string }[] = [
  { id: "db", icon: "db", name: "Databases", line: "Tables and transactions" },
  { id: "saas", icon: "app", name: "SaaS tools", line: "Records in business apps" },
  { id: "cloud", icon: "cloud", name: "Cloud storage", line: "Stored files and exports" },
  { id: "api", icon: "api", name: "APIs and webhooks", line: "Requests and events" },
];
type Role = "Source" | "Destination";
const PROCS: { name: string; roles: Partial<Record<Cat, Role>> }[] = [
  { name: "Weekly revenue report", roles: { db: "Source", saas: "Source", cloud: "Destination" } },
  { name: "Order alerts", roles: { db: "Source", api: "Destination" } },
  { name: "Supplier file import", roles: { cloud: "Source", db: "Destination" } },
];
const CYCLE = 3800;

function CatArt({ id }: { id: Cat }) {
  if (id === "db")
    return (
      <span className={s.artTable}>
        {Array.from({ length: 15 }, (_, i) => (
          <i key={i} style={vars({ "--r": Math.floor(i / 3) })} />
        ))}
      </span>
    );
  if (id === "saas")
    return (
      <span className={s.artRecords}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={vars({ "--i": i })}>
            <i />
            <b />
          </span>
        ))}
      </span>
    );
  if (id === "cloud")
    return (
      <span className={s.artFiles}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={vars({ "--i": i })}>
            <Icon name="file" />
          </span>
        ))}
      </span>
    );
  return (
    <span className={s.artEvents}>
      {[0, 1].map((i) => (
        <span key={i} style={vars({ "--i": i })}>
          <code>{i ? "GET" : "POST"}</code>
          <i />
          <code>200</code>
        </span>
      ))}
    </span>
  );
}

function Categories({ sec }: { sec: Sec }) {
  const stage = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  // Cycling: in view with motion allowed. Held: the pointer is over the drawing.
  const [cycling, setCycling] = useState(false);
  const [held, setHeld] = useState(false);

  // With motion, the picker moves to the next process every few seconds while in view.
  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const io = new IntersectionObserver(([e]) => setCycling(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointing at the drawing stops the cycle (a tab chosen by hover stays); leaving restarts it.
  useEffect(() => {
    if (!cycling || held) return;
    const timer = window.setInterval(() => setP((n) => (n + 1) % PROCS.length), CYCLE);
    return () => window.clearInterval(timer);
  }, [cycling, held]);

  const proc = PROCS[p];
  return (
    <section className={`${sk.section} ${s.cats}`} data-header="dark">
      <div className={`container ${sk.split} ${sk.flip}`}>
        <div ref={stage} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
          <Stage
            w={1000}
            h={640}
            className={sk.canvas}
            label="Illustration: a process picker above four connection categories: databases, SaaS tools, cloud storage, and APIs and webhooks. For each example process, only the categories it needs light up, marked as its source or destination; below, the three things to discuss in a demo: source, destination and access requirements."
          >
            <div className={`${sk.at} ${s.picker}`} style={at(36, 30, 928, 72)}>
              <span className={s.pickerLabel}>
                <Icon name="canvas" /> Your process
              </span>
              <span className={s.procs}>
                {PROCS.map((q, i) => (
                  <span key={q.name} className={s.proc} data-on={i === p ? "" : undefined} onPointerEnter={() => setP(i)}>
                    {q.name}
                    {i === p && cycling && !held && <i key={p} className={s.procBar} style={vars({ "--t": `${CYCLE}ms` })} />}
                  </span>
                ))}
              </span>
            </div>

            {CATS.map((cat, i) => {
              const role = proc.roles[cat.id];
              return (
                <div key={cat.id} className={`${sk.at} ${s.cat}`} data-on={role ? "" : undefined} style={at(36 + i * 236, 128, 220, 400, { "--i": i })}>
                  <div className={s.catTop}>
                    <span className={s.catIcon}>
                      <Icon name={cat.icon} />
                    </span>
                    <span className={s.role} data-role={role ?? "none"}>
                      {role ? (
                        <>
                          <Icon name={role === "Source" ? "pin" : "target"} /> {role}
                        </>
                      ) : (
                        "Not needed"
                      )}
                    </span>
                  </div>
                  <b>{cat.name}</b>
                  <small>{cat.line}</small>
                  <span className={s.screen}>
                    <CatArt id={cat.id} />
                  </span>
                </div>
              );
            })}

            <div className={`${sk.at} ${s.discuss}`} style={at(36, 566, 928, 44)}>
              <span>Discuss in a demo</span>
              {(
                [
                  ["pin", "Source"],
                  ["target", "Destination"],
                  ["key", "Access requirements"],
                ] as [IconName, string][]
              ).map(([icon, t], i) => (
                <span key={t} className={sk.pill} style={vars({ "--i": i })}>
                  <Icon name={icon} /> {t}
                </span>
              ))}
            </div>
          </Stage>
        </div>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
      </div>
    </section>
  );
}

// =====================================================================================
// 5. Show us the handoff that takes too much work.
// =====================================================================================
// Today's manual steps on the left, the demo brief on the right; brackets show which steps
// answer each of the brief's three questions.
const STEPS: { icon: IconName; name: string; sub: string }[] = [
  { icon: "file", name: "Export 1.csv", sub: "Downloaded by hand" },
  { icon: "file", name: "Export 2.csv", sub: "Downloaded by hand" },
  { icon: "sheet", name: "Shared spreadsheet", sub: "Edited by three people" },
  { icon: "transform", name: "Merge, clean, check", sub: "Every week, by hand" },
  { icon: "users", name: "Email to operations leads", sub: "Sent every Monday" },
];
// The first and last step that answer each question.
const GROUPS: [number, number][] = [
  [0, 2],
  [3, 3],
  [4, 4],
];
type Chip = { icon?: IconName; t: string };
const QS: { q: string; a: string; chips: Chip[]; flow?: boolean }[] = [
  {
    q: "Where the data comes from",
    a: "Two exports and a shared spreadsheet",
    chips: [
      { icon: "file", t: "Export 1.csv" },
      { icon: "file", t: "Export 2.csv" },
      { icon: "sheet", t: "Shared sheet" },
    ],
  },
  { q: "How it changes", a: "Merged, cleaned and checked by hand", chips: [{ t: "Merge" }, { t: "Clean" }, { t: "Check" }], flow: true },
  {
    q: "Who needs the result",
    a: "Operations leads, every Monday",
    chips: [
      { icon: "users", t: "Operations leads" },
      { icon: "calendar", t: "Every Monday" },
    ],
  },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// Stage geometry (1060 × 680).
const TODAY = { x: 32, y: 32, w: 420, h: 616 };
const BRIEF = { x: 568, y: 32, w: 460, h: 616 };
const STEP_Y = 132;
const STEP_GAP = 88;
const STEP_H = 72;
const FIELD_Y = 128; // inside the brief
const FIELD_GAP = 144;
const FIELD_H = 128;
const groupBox = ([a, b]: [number, number]) => ({ top: STEP_Y + STEP_GAP * a - 7, h: STEP_GAP * (b - a) + STEP_H + 14 });
const BRACKET_X = 446;

function Handoff({ sec }: { sec: Sec }) {
  return (
    <section className={`${sk.section} ${s.handoff}`} data-header="dark">
      <div className={`container ${sk.split}`}>
        <div className={sk.words}>
          <Title sec={sec} />
          <Body sec={sec} />
        </div>
        <Stage
          w={1060}
          h={680}
          className={sk.canvas}
          io="top 75%"
          label="Illustration: today's manual weekly sales handoff, five steps done by hand (two exports downloaded, a shared spreadsheet edited by three people, merging, cleaning and checking every week, and an email to operations leads every Monday), mapped onto a demo brief that answers where the data comes from, how it changes and who needs the result."
        >
          <i className={`${sk.at} ${s.warm}`} style={at(-120, 120, 680, 560)} />
          <i className={`${sk.at} ${s.cool}`} style={at(470, -60, 700, 700)} />

          {/* Today: the steps on a rail. */}
          <div className={`${sk.at} ${s.today}`} style={at(TODAY.x, TODAY.y, TODAY.w, TODAY.h)}>
            <div className={s.todayHead}>
              <span className={s.todayIcon}>
                <Icon name="alert" />
              </span>
              <b>The handoff today</b>
              <span className={s.byHand}>By hand</span>
            </div>
          </div>
          {GROUPS.map((g, k) => {
            const { top, h } = groupBox(g);
            return <i key={k} className={`${sk.at} ${s.groupHl}`} style={at(TODAY.x + 12, top, TODAY.w - 24, h, { "--k": k })} />;
          })}
          <i className={`${sk.at} ${s.rail}`} style={at(TODAY.x + 39, STEP_Y + 36, 2, STEP_GAP * 4)} />
          {STEPS.map((st, i) => (
            <div key={st.name} className={`${sk.at} ${s.step}`} style={at(TODAY.x + 24, STEP_Y + STEP_GAP * i, TODAY.w - 64, STEP_H)}>
              <span className={s.num}>{i + 1}</span>
              <span className={s.stepText}>
                <b>{st.name}</b>
                <small>{st.sub}</small>
              </span>
              <span className={s.stepIcon}>
                <Icon name={st.icon} />
              </span>
            </div>
          ))}
          <div className={`${sk.at} ${s.week}`} style={at(TODAY.x + 24, 572, TODAY.w - 48, 52)}>
            <span>Repeats weekly</span>
            <span className={s.days}>
              {DAYS.map((d) => (
                <i key={d} data-on={d === "Mon" ? "" : undefined}>
                  {d}
                </i>
              ))}
            </span>
          </div>

          {/* The brief. */}
          <i className={`${sk.at} ${s.sheet}`} style={at(BRIEF.x + 16, BRIEF.y + 14, BRIEF.w - 8, BRIEF.h)} />
          <div className={`${sk.at} ${s.brief}`} style={at(BRIEF.x, BRIEF.y, BRIEF.w, BRIEF.h)}>
            <div className={s.briefTop}>
              <span>Demo brief</span>
              <span className={s.briefTag}>Manual handoff</span>
            </div>
            <p className={s.briefTitle}>Weekly sales handoff</p>
            {QS.map((f, k) => (
              <div key={f.q} className={s.field} style={at(20, FIELD_Y + FIELD_GAP * k, BRIEF.w - 40, FIELD_H, { "--k": k })}>
                <span className={s.fieldHead}>
                  <span className={s.fieldNum}>{String(k + 1).padStart(2, "0")}</span>
                  {f.q}
                </span>
                <span className={s.answer}>{f.a}</span>
                <span className={s.chips}>
                  {f.chips.map((c, j) => (
                    <span key={c.t} className={s.chipRow}>
                      {f.flow && j > 0 && <Icon name="arrow" />}
                      <span className={s.ev}>
                        {c.icon && <Icon name={c.icon} />}
                        {c.t}
                      </span>
                    </span>
                  ))}
                </span>
              </div>
            ))}
            <div className={s.briefFoot}>
              <span className={s.ticks}>
                {QS.map((f, k) => (
                  <i key={f.q} data-tick={k}>
                    <Icon name="check" />
                  </i>
                ))}
                <span>Three questions</span>
              </span>
              <span className={s.bring}>
                Bring this to your demo <Icon name="arrow" />
              </span>
            </div>
          </div>

          {/* Which steps answer which question: a bracket, then a link into the brief. */}
          <svg className={`${sk.at} ${s.wires}`} style={at(0, 0, 1060, 680)} viewBox="0 0 1060 680">
            <defs>
              <linearGradient id="di-handoff-link" x1={BRACKET_X} y1="0" x2={BRIEF.x} y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#ffc066" />
                <stop offset="1" stopColor="#6f9bff" />
              </linearGradient>
            </defs>
            {GROUPS.map((g, k) => {
              const { top, h } = groupBox(g);
              const gy = top + h / 2;
              const fy = BRIEF.y + FIELD_Y + FIELD_GAP * k + FIELD_H / 2;
              const link = curve(BRACKET_X, gy, BRIEF.x, fy);
              return (
                <g key={k} style={vars({ "--k": k })}>
                  <path className={s.bracket} d={`M${BRACKET_X - 8} ${top + 10}H${BRACKET_X}V${top + h - 10}H${BRACKET_X - 8}`} />
                  <path className={s.link} d={link} stroke="url(#di-handoff-link)" />
                  <path className={s.linkRun} d={link} pathLength={100} />
                  <circle className={s.port} cx={BRIEF.x} cy={fy} r={4.5} />
                </g>
              );
            })}
          </svg>
        </Stage>
      </div>
    </section>
  );
}

// Sections 2, 3 and 5 of the Data Integration page, for FeatureStory’s `own`.
export const DiFits = () => <Fits sec={B} />;
export const DiCategories = () => <Categories sec={C} />;
export const DiHandoff = () => <Handoff sec={E} />;
