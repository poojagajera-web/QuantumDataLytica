"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURES } from "@/content/features";
import { curve } from "../Kit";
import { Icon, type IconName } from "../icons";
import { at, Body, k as sk, Stage, Title, vars, type Sec } from "../StoryKit";
import s from "./DiStory.module.scss";

/**
 * Data Integration, in its own designs. The labels inside the drawings are illustrative. Each
 * drawing is finished by default (no JS, reduced motion).
 *   Categories (the first section's figure, on the white stage): a process picker (hover picks a
 *      process); the four connection categories light up as the source or destination that process
 *      needs, and the rest step back.
 *   Fits (the second section): a cross-section in three columns (where data enters, the
 *      preparation it passes through, where it goes), with a custom Python machine as an
 *      optional detour.
 */

const [, FITS] = FEATURES["data-integration"].sections;

// =====================================================================================
// How the data integration platform fits together.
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
// What you can connect: the figure on the white stage.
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

export function DiCategories() {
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
    <div ref={stage} className={s.cats} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <Stage
        w={1000}
        h={564}
        className={sk.canvas}
        label="Illustration: a process picker above four connection categories: databases, SaaS tools, cloud storage, and APIs and webhooks. For each example process, only the categories it needs light up, marked as its source or destination."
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
      </Stage>
    </div>
  );
}

// The page's second section, for FeatureStory’s `own`.
export const DiFits = () => <Fits sec={FITS} />;
