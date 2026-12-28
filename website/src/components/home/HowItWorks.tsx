"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useLive } from "@/components/platform/useLive";
import { home } from "@/content/home";
import { MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import s from "./HowItWorks.module.scss";

/**
 * How it works (user, 2026-12-24): one weekly report from its data sources to the result,
 * Connect → Build → Automate → Monitor, in the stacked cards of the Workflow Designer page's How
 * it works (the user's choice of effect; the drawings are this section's own). Each card sticks
 * under the header a little lower than the one before; as the next slides over it, it sinks back
 * and dims. Words on the left, and on the right a working drawing of the step in Data Factory,
 * which plays only while its card is on top. Without motion every drawing stands finished.
 * The labels inside the drawings are illustrative.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const nn = (i: number) => String(i + 1).padStart(2, "0");

// ---------- Icons (24 × 24, stroked) ----------
const P = {
  plug: <path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0zM12 17v4" />,
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
    </>
  ),
  tool: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18" />
    </>
  ),
  cloud: <path d="M7.4 19h9.4a4.2 4.2 0 0 0 .6-8.35A6 6 0 0 0 6 10.1 4.5 4.5 0 0 0 7.4 19z" />,
  api: <path d="M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5M13.6 4.5l-3.2 15" />,
  transform: (
    <>
      <path d="M4 7h9.5M18.5 7H20M4 17h1.5M10.5 17H20" />
      <circle cx="16" cy="7" r="2.4" />
      <circle cx="8" cy="17" r="2.4" />
    </>
  ),
  merge: <path d="M4 4.5l8 7 8-7M12 11.5V21M8.5 17.5 12 21l3.5-3.5" />,
  machine: (
    <>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5 12 12l8-4.5M12 12v9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />,
  link: <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />,
  pulse: <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />,
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  check: <path d="M5 12.5 9.2 16.5 19 7" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
} satisfies Record<string, ReactNode>;

type IconName = keyof typeof P;

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className ? `${s.icon} ${className}` : s.icon} aria-hidden="true" focusable="false">
      {P[name]}
    </svg>
  );
}

/** Two words in one place: the first while the step works, the second once it is done. */
function Swap({ a, b, className }: { a: ReactNode; b: ReactNode; className?: string }) {
  return (
    <span className={className ? `${s.swap} ${className}` : s.swap}>
      <span className={s.swapA}>{a}</span>
      <span className={s.swapB}>{b}</span>
    </span>
  );
}

// ---------- 01 Connect: a connector picked, its form filled in, tested, connected ----------
const CONNECTORS: { icon: IconName; name: string; kind: string }[] = [
  { icon: "db", name: "MySQL", kind: "Database" },
  { icon: "db", name: "PostgreSQL", kind: "Database" },
  { icon: "tool", name: "Salesforce", kind: "Business app" },
  { icon: "tool", name: "HubSpot", kind: "Business app" },
  { icon: "cloud", name: "AWS S3", kind: "Cloud storage" },
  { icon: "api", name: "REST API", kind: "API" },
];
const FIELDS = [
  { label: "Host", value: "reports-db.internal" },
  { label: "Port", value: "3306" },
  { label: "Database", value: "branch_sales" },
  { label: "Password", value: "••••••••••" },
];

function ArtConnect() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.cat}`}>
        <span className={s.label}>Connectors</span>
        <span className={s.search}>
          <Icon name="search" />
          Search connectors
        </span>
        {CONNECTORS.map((c, k) => (
          <span key={c.name} className={s.catRow} data-pick={k === 0 || undefined}>
            <span className={s.tile}>
              <Icon name={c.icon} />
            </span>
            <b>{c.name}</b>
            <em>{c.kind}</em>
          </span>
        ))}
      </div>

      <div className={`${s.box} ${s.form}`}>
        <span className={s.formHead}>
          <span className={s.tile}>
            <Icon name="db" />
          </span>
          <span className={s.formName}>
            <b>MySQL</b>
            <em>New connection</em>
          </span>
          <Swap
            className={s.conn}
            a="Not connected"
            b={
              <>
                <Icon name="check" />
                Connected
              </>
            }
          />
        </span>
        <span className={s.fields}>
          {FIELDS.map((f, k) => (
            <span key={f.label} className={s.field}>
              <em>{f.label}</em>
              <span className={s.input}>
                <span className={s.value} data-k={k}>
                  {f.value}
                </span>
              </span>
            </span>
          ))}
        </span>
        <span className={s.test}>
          <i className={s.spinner} />
          <Swap a="Testing…" b="Test connection" className={s.testWord} />
        </span>
      </div>

      <div className={`${s.box} ${s.srcs}`}>
        <span className={s.label}>Connected sources</span>
        <span className={s.chips}>
          {[
            { icon: "tool" as const, name: "Salesforce" },
            { icon: "cloud" as const, name: "AWS S3" },
            { icon: "db" as const, name: "MySQL" },
          ].map((c, k) => (
            <span key={c.name} className={s.chip} data-new={k === 2 || undefined}>
              <Icon name={c.icon} />
              {c.name}
              <i />
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

// ---------- 02 Build: machines placed on the canvas one by one and wired into a flow ----------
const NODES: { icon: IconName; kind: string; name: string; x: number; y: number }[] = [
  { icon: "db", kind: "Extract", name: "MySQL", x: 30, y: 120 },
  { icon: "tool", kind: "Extract", name: "Salesforce", x: 30, y: 300 },
  { icon: "transform", kind: "Transform", name: "Clean", x: 238, y: 120 },
  { icon: "merge", kind: "Combine", name: "Merge", x: 446, y: 210 },
  { icon: "doc", kind: "Deliver", name: "Report", x: 654, y: 210 },
];
const LINKS = ["M188 155H238", "M188 335C317 335 317 245 446 245", "M396 155C421 155 421 245 446 245", "M604 245H654"];

function ArtBuild() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.bar}`}>
        <span className={s.tile}>
          <Icon name="machine" />
        </span>
        <span className={s.barName}>
          <em>Workflow Designer</em>
          <b>Weekly branch report</b>
        </span>
        <Swap
          className={s.saved}
          a="Editing"
          b={
            <>
              <Icon name="check" />
              Saved
            </>
          }
        />
        <span className={s.runBtn}>
          <Icon name="play" />
          Run
        </span>
      </div>
      <div className={s.canvas} />
      <svg className={s.wires} viewBox="0 0 860 440" aria-hidden="true">
        {LINKS.map((d, k) => (
          <g key={d} data-k={k}>
            <path className={s.link} d={d} pathLength={100} />
            <path className={s.pellet} d={d} pathLength={100} />
          </g>
        ))}
      </svg>
      {NODES.map((n, k) => (
        <div key={n.name} className={`${s.box} ${s.node}`} data-k={k} style={{ left: n.x, top: n.y }}>
          <span className={s.tile}>
            <Icon name={n.icon} />
          </span>
          <span className={s.nodeName}>
            <em>{n.kind}</em>
            <b>{n.name}</b>
          </span>
          {k > 1 && <i className={s.portL} />}
          {k < 4 && <i className={s.portR} />}
        </div>
      ))}
    </div>
  );
}

// ---------- 03 Automate: a trigger chosen, the schedule and the compute set, switched on ----------
const TRIGGERS: { icon: IconName; name: string; line: string }[] = [
  { icon: "clock", name: "Schedule", line: "Every Monday · 07:00" },
  { icon: "bolt", name: "Event", line: "A new file lands in AWS S3" },
  { icon: "api", name: "API call", line: "Another system starts the run" },
  { icon: "link", name: "After a workflow", line: "When “Sales sync” finishes" },
];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const COMPUTE = [
  { name: "CPU", value: "2 vCPU", fill: 50 },
  { name: "Memory", value: "4 GB", fill: 40 },
];

function ArtAutomate() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.trig}`}>
        <span className={s.label}>Trigger</span>
        {TRIGGERS.map((t, k) => (
          <span key={t.name} className={s.trigRow} data-pick={k === 0 || undefined}>
            <i className={s.radio} />
            <span className={s.tile}>
              <Icon name={t.icon} />
            </span>
            <span className={s.trigName}>
              <b>{t.name}</b>
              <em>{t.line}</em>
            </span>
          </span>
        ))}
      </div>

      <div className={`${s.box} ${s.sets}`}>
        <span className={s.label}>Schedule</span>
        <span className={s.days}>
          {DAYS.map((d, k) => (
            <span key={k} className={s.day} data-pick={k === 0 || undefined}>
              {d}
            </span>
          ))}
        </span>
        <span className={s.timeRow}>
          <span className={s.input}>
            <span className={s.value} data-k={4}>
              07:00
            </span>
          </span>
          <span className={s.next}>
            <Icon name="clock" />
            Next run · Mon 07:00
          </span>
        </span>
        <span className={s.rule} />
        <span className={s.label}>Compute per run</span>
        {COMPUTE.map((c, k) => (
          <span key={c.name} className={s.slider} data-k={k} style={vars({ "--fill": `${c.fill}%` })}>
            <em>{c.name}</em>
            <span className={s.track}>
              <i />
            </span>
            <b>{c.value}</b>
          </span>
        ))}
        {/* (The user, 2026-12-01: CPU and memory are set per machine or process.) */}
        <span className={s.hint}>CPU and memory can be set for each machine.</span>
        <span className={s.onRow}>
          <span className={s.switch}>
            <i />
          </span>
          <b>Automation</b>
          <Swap
            className={s.onWord}
            a="Off"
            b={
              <>
                <Icon name="check" />
                On
              </>
            }
          />
        </span>
      </div>
    </div>
  );
}

// ---------- 04 Monitor: the run works through its steps, its log fills, the report goes out ----------
// The run takes 42 seconds; each step's bar starts and ends at its own second (s, e).
const RUN = 42;
const GANTT = [
  { name: "MySQL", s: 1, e: 12 },
  { name: "Salesforce", s: 1, e: 8 },
  { name: "Clean", s: 12, e: 19 },
  { name: "Merge", s: 19, e: 31 },
  { name: "Report", s: 31, e: 42 },
];
const LOG = [
  { at: "07:00:01", line: "Run started" },
  { at: "07:00:08", line: "Salesforce · 312 records read" },
  { at: "07:00:12", line: "MySQL · 1,284 rows read" },
  { at: "07:00:19", line: "Clean · 26 rows fixed" },
  { at: "07:00:31", line: "Merge · 7 branches joined" },
  { at: "07:00:42", line: "Report sent · 7 branches" },
];

function ArtMonitor() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.runbar}`}>
        <span className={s.tile}>
          <Icon name="play" />
        </span>
        <span className={s.barName}>
          <em>Run 48 · Mon 07:00</em>
          <b>Weekly branch report</b>
        </span>
        <span className={s.took}>00:42</span>
        <Swap
          className={s.runState}
          a="Running"
          b={
            <>
              <Icon name="check" />
              Succeeded
            </>
          }
        />
      </div>

      <div className={`${s.box} ${s.gantt}`}>
        <span className={s.label}>Steps</span>
        <span className={s.axis}>
          {[0, 14, 28, 42].map((t) => (
            <i key={t}>{t}s</i>
          ))}
        </span>
        <span className={s.lanes}>
          <i className={s.now} />
          {GANTT.map((g, k) => (
            <span key={g.name} className={s.lane}>
              <em>{g.name}</em>
              <span className={s.laneTrack}>
                <i data-k={k} style={vars({ "--s": `${(g.s / RUN) * 100}%`, "--w": `${((g.e - g.s) / RUN) * 100}%` })} />
              </span>
            </span>
          ))}
        </span>
      </div>

      <div className={`${s.box} ${s.log}`}>
        <span className={s.label}>Logs</span>
        <span className={s.lines}>
          {LOG.map((l, k) => (
            <span key={l.at} className={s.logLine} data-k={k}>
              <em>{l.at}</em>
              {l.line}
            </span>
          ))}
        </span>
      </div>

      <div className={`${s.box} ${s.result}`}>
        <span className={s.tile}>
          <Icon name="doc" />
        </span>
        <span className={s.barName}>
          <b>weekly-branch-report.pdf</b>
          <em>Sent to all 7 branches</em>
        </span>
        <span className={s.open}>Open</span>
      </div>
    </div>
  );
}

const CARDS: { icon: IconName; art: ReactNode; label: string }[] = [
  { icon: "plug", art: <ArtConnect />, label: "Illustration: MySQL picked from the connectors, its connection details filled in and tested, then added to the connected sources" },
  { icon: "machine", art: <ArtBuild />, label: "Illustration: five machines placed on the Workflow Designer canvas one by one and wired into the weekly branch report" },
  { icon: "clock", art: <ArtAutomate />, label: "Illustration: a schedule chosen as the trigger, every Monday at 07:00, with the CPU and memory set for each run, and the automation switched on" },
  { icon: "pulse", art: <ArtMonitor />, label: "Illustration: a run working through its steps on a timeline while its log fills in, then succeeding and sending the report to all 7 branches" },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const c = home.how;
  useLive(root);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
        const n = cards.length;
        // Where a card sticks (its CSS top, in px: centred in the screen, so it depends on the
        // screen's height; read again on each refresh).
        const stickAt = (card: HTMLElement) => parseFloat(getComputedStyle(card).top) || 0;
        const triggers = cards.map((card, i) => {
          const next = cards[i + 1];
          // Each drawing plays only while its card is the one on top.
          const on = ScrollTrigger.create({
            trigger: card,
            start: "top 85%",
            endTrigger: next ?? el,
            end: next ? () => `top ${stickAt(next) + 60}px` : "bottom top",
            onToggle: (self) => card.toggleAttribute("data-on", self.isActive),
          });
          if (!next) return [on];
          // As the next card slides over, this one sinks back and dims.
          const tl = gsap.timeline({
            scrollTrigger: { trigger: next, start: "top bottom", end: () => `top ${stickAt(next)}px`, scrub: true },
          });
          tl.to(card.querySelector("[data-inner]"), { scale: 1 - (n - 1 - i) * 0.03, ease: "none" }, 0).to(card.querySelector("[data-veil]"), { opacity: 0.6, ease: "none" }, 0);
          return [on, tl.scrollTrigger!];
        });
        return () => {
          triggers.flat().forEach((t) => t.kill());
          cards.forEach((card) => card.removeAttribute("data-on"));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" className={s.section} data-header="dark" aria-labelledby="how-title">
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">{c.eyebrow}</p>
            </Reveal>
            <SplitHeading id="how-title">
              {c.title[0]} <br />
              <em>{c.title[1]}</em>
            </SplitHeading>
          </div>
          <Reveal className={s.lead} delay={0.1}>
            <p>{c.lead}</p>
          </Reveal>
        </div>

        <ol className={s.stack} style={vars({ "--last": c.steps.length - 1 })}>
          {c.steps.map((step, i) => (
            <li key={step.kind} className={s.card} data-card style={vars({ "--i": i })}>
              <div className={s.inner} data-inner>
                <div className={s.copy}>
                  <span className={s.meta}>
                    <span className={s.kind}>
                      <Icon name={CARDS[i].icon} />
                      {step.kind}
                    </span>
                    <span className={s.count}>
                      {nn(i)} / {nn(c.steps.length - 1)}
                    </span>
                  </span>
                  <span className={s.num} aria-hidden="true">
                    {nn(i)}
                  </span>
                  <h3 className={s.title}>{step.title}</h3>
                  <p className={s.line}>{step.line}</p>
                  <span className={s.dots} aria-hidden="true">
                    {c.steps.map((x, k) => (
                      <i key={x.kind} data-on={k <= i || undefined} />
                    ))}
                  </span>
                </div>
                <div className={s.panel} role="img" aria-label={CARDS[i].label}>
                  {CARDS[i].art}
                </div>
                <span className={s.veil} data-veil aria-hidden="true" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
