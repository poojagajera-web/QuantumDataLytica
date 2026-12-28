"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { wd } from "@/content/workflowDesigner";
import { MQ, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";
import { Icon, type IconName } from "./WdSections";
import { useLive } from "./useLive";
import s from "./WdHow.module.scss";

/**
 * Workflow Designer, how it works: the four steps (H3s) as four large cards that stack as the
 * page scrolls. Each card sticks under the header a little lower than the one before; as the
 * next slides over it, it sinks back and dims, so the steps pile up into a deck. Each card has
 * its words on the left and, on the right, a working drawing of the step. The words are the
 * page's final copy; the labels inside the drawings are illustrative.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const nn = (i: number) => String(i + 1).padStart(2, "0");

// ---------- 01: the sources, connected one by one into the workflow ----------
const SOURCES: { icon: IconName; label: string }[] = [
  { icon: "db", label: "Database" },
  { icon: "tool", label: "Business tool" },
  { icon: "cloud", label: "Cloud storage" },
  { icon: "api", label: "API" },
];
const SRC_Y = [36, 142, 248, 354];

function ArtSources() {
  return (
    <div className={s.board}>
      <svg className={s.wires} viewBox="0 0 980 460" aria-hidden="true">
        {SRC_Y.map((y, k) => {
          const d = `M340 ${y + 36}C500 ${y + 36} 480 230 640 230`;
          return (
            <g key={y} data-k={k}>
              <path className={s.wire} d={d} />
              <path className={s.pellet} d={d} pathLength={100} />
            </g>
          );
        })}
      </svg>
      {SOURCES.map((src, k) => (
        <div key={src.label} className={`${s.box} ${s.src}`} data-k={k} style={{ top: SRC_Y[k] }}>
          <span className={s.tile}>
            <Icon name={src.icon} />
          </span>
          <b>{src.label}</b>
          <span className={s.ok}>
            <Icon name="check" />
            Connected
          </span>
        </div>
      ))}
      <div className={s.target}>
        <span className={s.port} />
        <span className={s.targetKind}>Workflow</span>
        <b>Weekly report</b>
        <span className={s.inputs}>
          {SOURCES.map((src, k) => (
            <i key={src.label} data-k={k} />
          ))}
          <em>4 inputs</em>
        </span>
      </div>
    </div>
  );
}

// ---------- 02: machines dragged onto the canvas and wired up ----------
const PALETTE: { icon: IconName; label: string }[] = [
  { icon: "extract", label: "Extract" },
  { icon: "transform", label: "Transform" },
  { icon: "link", label: "Merge" },
  { icon: "analyse", label: "Analyze" },
  { icon: "bolt", label: "Notify" },
];
const PICK = 3;
const NODES: { icon: IconName; label: string; x: number }[] = [
  { icon: "extract", label: "Extract", x: 279 },
  { icon: "transform", label: "Transform", x: 513 },
  { icon: "analyse", label: "Analyze", x: 747 },
];

function NodePreview({ k }: { k: number }) {
  if (k === 0)
    return (
      <span className={s.rows}>
        {[78, 56, 68, 44].map((w) => (
          <i key={w} style={{ width: `${w}%` }} />
        ))}
      </span>
    );
  if (k === 1)
    return (
      <span className={s.sliders}>
        {[62, 30, 78].map((x) => (
          <i key={x} style={vars({ "--x": `${x}%` })} />
        ))}
      </span>
    );
  return (
    <span className={s.bars}>
      {[38, 62, 46, 80, 58, 92].map((h, j) => (
        <i key={j} style={vars({ "--h": `${h}%`, "--j": j })} />
      ))}
    </span>
  );
}

function ArtMachines() {
  return (
    <div className={s.board}>
      <div className={s.palette}>
        <span className={s.label}>Machines</span>
        {PALETTE.map((m, k) => (
          <span key={m.label} className={s.palItem} data-pick={k === PICK || undefined}>
            <Icon name={m.icon} />
            {m.label}
          </span>
        ))}
      </div>
      <div className={s.canvas}>
        <svg className={s.wires} viewBox="0 0 980 460" aria-hidden="true">
          {["M469 220H513", "M703 220H747"].map((d, k) => (
            <g key={d} data-k={k}>
              <path className={s.link} d={d} pathLength={100} />
              <path className={s.pellet} d={d} pathLength={100} />
            </g>
          ))}
        </svg>
        <span className={s.slot} style={{ left: NODES[2].x }} />
        {NODES.map((n, k) => (
          <div key={n.label} className={`${s.box} ${s.node}`} data-k={k} style={{ left: n.x }}>
            <span className={s.nodeHead}>
              <span className={s.tile}>
                <Icon name={n.icon} />
              </span>
              <span>
                <em>Machine</em>
                <b>{n.label}</b>
              </span>
            </span>
            <NodePreview k={k} />
            {k > 0 && <i className={s.portL} />}
            {k < 2 && <i className={s.portR} />}
          </div>
        ))}
      </div>
      <span className={s.ghost}>
        <Icon name={PALETTE[PICK].icon} />
        {PALETTE[PICK].label}
        <svg viewBox="0 0 24 24" className={s.cursor} aria-hidden="true">
          <path d="M5 3.5 19 10.4l-6.2 1.7-2.7 6.4z" />
        </svg>
      </span>
    </div>
  );
}

// ---------- 03: a template, adapted once to your systems, then run again and again ----------
const SLOTS: { slot: string; icon: IconName; system: string }[] = [
  { slot: "Source", icon: "db", system: "Bookings database" },
  { slot: "Prepare", icon: "transform", system: "Clean and merge" },
  { slot: "Report", icon: "doc", system: "Weekly report" },
];
const RUNS = ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"];

function ArtRepeat() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.tpl}`}>
        <span className={s.cardHead}>
          <Icon name="template" />
          <b>Weekly report</b>
          <span className={s.tag}>Template</span>
        </span>
        {SLOTS.map((r) => (
          <span key={r.slot} className={s.tplRow}>
            <em>{r.slot}</em>
            <i />
          </span>
        ))}
      </div>
      <span className={s.adapt}>
        <i />
        <span>Adapt</span>
      </span>
      <div className={`${s.box} ${s.flow}`}>
        <span className={s.cardHead}>
          <Icon name="machine" />
          <b>Weekly report</b>
          <span className={s.once}>
            <Icon name="check" />
            Built once
          </span>
        </span>
        {SLOTS.map((r, k) => (
          <span key={r.slot} className={s.flowRow} data-k={k}>
            <em>{r.slot}</em>
            <span className={s.sys}>
              <span className={s.tile}>
                <Icon name={r.icon} />
              </span>
              {r.system}
            </span>
          </span>
        ))}
      </div>
      <div className={`${s.box} ${s.runsStrip}`}>
        <span className={s.label}>Reused on every run</span>
        <span className={s.weeks}>
          {RUNS.map((w, k) => (
            <span key={w} className={s.week} style={vars({ "--k": k })}>
              <Icon name="check" />
              {w}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}

// ---------- 04: on a schedule, and each run followed ----------
const STEPS: { name: string; time: string }[] = [
  { name: "Extract data", time: "14s" },
  { name: "Transform", time: "22s" },
  { name: "Deliver report", time: "6s" },
];
const HISTORY = ["Fri 07:00", "Thu 07:00", "Wed 07:00", "Tue 07:00"];

function ArtRuns() {
  return (
    <div className={s.board}>
      <div className={`${s.box} ${s.sched}`}>
        <span className={s.tile}>
          <Icon name="clock" />
        </span>
        <b>Schedule</b>
        <span className={s.when}>Every weekday · 07:00</span>
        <span className={s.toggle}>
          <i />
          On
        </span>
      </div>
      <div className={`${s.box} ${s.run}`}>
        <span className={s.cardHead}>
          <Icon name="play" />
          <b>Run · Today 07:00</b>
          <span className={s.state}>
            <span>Running</span>
            <span>Succeeded</span>
          </span>
        </span>
        <ol className={s.steps}>
          {STEPS.map((st) => (
            <li key={st.name}>
              <span className={s.mark}>
                <i className={s.wait} />
                <i className={s.spin} />
                <Icon name="check" className={s.done} />
              </span>
              <b>{st.name}</b>
              <em>{st.time}</em>
            </li>
          ))}
        </ol>
        <span className={s.prog}>
          <i />
        </span>
      </div>
      <div className={`${s.box} ${s.hist}`}>
        <span className={s.label}>Run history</span>
        <ul>
          <li className={s.today}>
            <i />
            <span>Mon 07:00</span>
            <b>
              <span>Running</span>
              <span>Succeeded</span>
            </b>
          </li>
          {HISTORY.map((h) => (
            <li key={h}>
              <i />
              <span>{h}</span>
              <b>Succeeded</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const CARDS: { icon: IconName; kind: string; art: ReactNode; label: string }[] = [
  { icon: "db", kind: "Sources", art: <ArtSources />, label: "Illustration: four kinds of source connecting into one workflow" },
  { icon: "machine", kind: "Quantum Machines", art: <ArtMachines />, label: "Illustration: a machine dragged from the palette onto the canvas and wired into the chain" },
  { icon: "template", kind: "Repeatable job", art: <ArtRepeat />, label: "Illustration: a template adapted to your systems once, then reused on every run" },
  { icon: "clock", kind: "Schedule & monitor", art: <ArtRuns />, label: "Illustration: a scheduled run moving through its steps, with the run history beside it" },
];

export function WdHow() {
  const root = useRef<HTMLElement>(null);
  const c = wd.how;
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
        return () => triggers.flat().forEach((t) => t.kill());
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" className={s.section} data-header="dark">
      <div className="container">
        <div className={s.head}>
          <div className={s.headText}>
            <Reveal>
              <p className="kicker">{c.eyebrow}</p>
            </Reveal>
            <SplitHeading>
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
            <li key={step.title} className={s.card} data-card style={vars({ "--i": i })}>
              <div className={s.inner} data-inner>
                <div className={s.copy}>
                  <span className={s.meta}>
                    <span className={s.kind}>
                      <Icon name={CARDS[i].icon} />
                      {CARDS[i].kind}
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
                      <i key={x.title} data-on={k <= i || undefined} />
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
