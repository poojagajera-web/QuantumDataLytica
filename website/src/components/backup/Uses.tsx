"use client";

import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { gsap, keepCssTransforms, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { home } from "@/content/backup";
import s from "./Uses.module.scss";

type UseCard = (typeof home.uses.cards)[number];
type UseKey = UseCard["icon"];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Built around the way business moves": six stat boxes, in number order (01 to 06), three
 * by two. Pinned: the scroll brings them in one by one, in order; each rises into its place
 * and lights up as it arrives, its value rising and its picture playing, while a 01–06
 * indicator under the heading lights its number. On hover a box floods to the light theme
 * from where the pointer came in. Without JS (or with reduced motion) all six are simply
 * there, finished.
 */

// ---------- Each box's picture (240 wide, drawn in the box's own tones) ----------

// Bring information together: five sources flowing into one.
const SOURCES = ["Reports", "Sheets", "Documents", "Notes", "Sales"];
const CORE = { x: 196, y: 92 };
const SRC_Y = SOURCES.map((_, i) => 16 + i * 38);
const FLOWS = SRC_Y.map((y) => `M88 ${y} C136 ${y} 140 ${CORE.y} ${CORE.x - 36} ${CORE.y}`);

function FlowVisual() {
  return (
    <div className={s.flow}>
      <svg viewBox="0 0 240 190" aria-hidden="true">
        {FLOWS.map((d, i) => (
          <path key={i} className={s.flowLine} d={d} />
        ))}
        {SRC_Y.map((y, i) => (
          <g key={SOURCES[i]}>
            <rect className={s.srcChip} x="0" y={y - 12} width="88" height="24" rx="12" />
            <circle className={s.srcDot} cx="12" cy={y} r="2.8" />
            <text className={s.srcText} x="21" y={y + 3.8}>
              {SOURCES[i]}
            </text>
          </g>
        ))}
        <circle className={s.coreHalo} cx={CORE.x} cy={CORE.y} r="44" />
        <circle className={s.coreRing} cx={CORE.x} cy={CORE.y} r="35" />
        <text className={s.coreNum} x={CORE.x} y={CORE.y + 10} textAnchor="middle">
          1
        </text>
      </svg>
      {FLOWS.map((d, i) => (
        <i key={i} className={s.drop} style={{ offsetPath: `path("${d}")`, "--i": i } as CSSProperties} aria-hidden="true" />
      ))}
    </div>
  );
}

// Understand customers: four groups, each its share.
const GROUPS: [string, number][] = [
  ["Regulars", 42],
  ["New", 23],
  ["Weekend", 21],
  ["Lapsed", 14],
];
function GroupsVisual() {
  return (
    <ul className={s.groups} aria-hidden="true">
      {GROUPS.map(([name, v], i) => (
        <li key={name} style={{ "--v": v / 42, "--i": i } as CSSProperties} data-hot={i === 2 || undefined}>
          <span>{name}</span>
          <i>
            <b />
          </i>
          <em>{v}%</em>
        </li>
      ))}
    </ul>
  );
}

// Watch every branch: seven, one needing you.
function BranchesVisual() {
  return (
    <svg className={s.mini} viewBox="0 0 150 44" aria-hidden="true">
      <path className={s.miniRule} d="M8 22H142" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} className={i === 4 ? s.miniHot : s.miniDot} cx={8 + i * 22.3} cy="22" r={i === 4 ? 6 : 4.5} />
      ))}
      <circle className={s.miniPulse} cx={8 + 4 * 22.3} cy="22" r="11" />
    </svg>
  );
}

// Reports that build themselves: ready at seven.
function ClockVisual() {
  return (
    <svg className={s.mini} viewBox="0 0 64 64" aria-hidden="true" data-square>
      <circle className={s.miniTrack} cx="32" cy="32" r="26" />
      <circle className={s.miniArc} cx="32" cy="32" r="26" pathLength={1} />
      <path className={s.miniHand} d="M32 32V16M32 32l-9 12" />
      <circle className={s.miniHub} cx="32" cy="32" r="2.6" />
    </svg>
  );
}

// Find what slows you down: the one step that runs long.
const STEPS = [0.28, 0.34, 0.92, 0.3, 0.24];
function StepsVisual() {
  return (
    <svg className={s.mini} viewBox="0 0 150 64" aria-hidden="true">
      {STEPS.map((v, i) => (
        <rect key={i} className={i === 2 ? s.miniHotBar : s.miniBar} x="0" y={2 + i * 12.5} width={150 * v} height="7" rx="3.5" style={{ "--i": i } as CSSProperties} />
      ))}
    </svg>
  );
}

// Keep teams aligned: four lines meeting at one goal.
function AlignVisual() {
  return (
    <svg className={s.mini} viewBox="0 0 150 64" aria-hidden="true">
      {[6, 22, 42, 58].map((y, i) => (
        <path key={i} className={s.miniLine} d={`M4 ${y} C60 ${y} 90 32 128 32`} />
      ))}
      <circle className={s.miniGoal} cx="132" cy="32" r="7" />
      <circle className={s.miniHub} cx="132" cy="32" r="2.6" />
    </svg>
  );
}

const VISUALS: Record<UseKey, ReactNode> = {
  customers: <GroupsVisual />,
  branches: <BranchesVisual />,
  reports: <ClockVisual />,
  merge: <FlowVisual />,
  speed: <StepsVisual />,
  align: <AlignVisual />,
};
const ICONS: Record<UseKey, IconName> = {
  customers: "users",
  branches: "pin",
  reports: "doc",
  merge: "merge",
  speed: "gauge",
  align: "target",
};

// The light floods in from where the pointer came in, and drains out where it leaves.
const aim = (e: ReactPointerEvent<HTMLElement>) => {
  const box = e.currentTarget;
  const r = box.getBoundingClientRect();
  box.style.setProperty("--fx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  box.style.setProperty("--fy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
};

function Box({ card, index }: { card: UseCard; index: number }) {
  const key = card.icon;
  return (
    <li className={s.box} data-box data-key={key} onPointerEnter={aim} onPointerLeave={aim} tabIndex={0}>
      <span className={s.flood} aria-hidden="true" />
      <span className={s.edge} aria-hidden="true" />
      <div className={s.left}>
        <div className={s.top}>
          <span className={s.idx}>{pad(index + 1)}</span>
          <span className={s.icon} aria-hidden="true">
            <Icon name={ICONS[key]} strokeWidth={1.7} />
          </span>
        </div>
        <div className={s.text}>
          <h3 className={s.h}>{card.title}</h3>
          <p className={s.line}>{card.line}</p>
        </div>
        <div className={s.stat}>
          <p className={s.value}>
            <span>{card.value}</span>
          </p>
          <p className={s.unit}>{card.unit}</p>
        </div>
      </div>
      <div className={s.vis}>{VISUALS[key]}</div>
    </li>
  );
}

export function Uses() {
  const root = useRef<HTMLElement>(null);
  const { uses } = home;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const boxes = gsap.utils.toArray<HTMLElement>("[data-box]", el);
      const marks = gsap.utils.toArray<HTMLElement>("[data-mark]", el);
      const mm = gsap.matchMedia();

      // Pinned where the six boxes fit one screen; elsewhere each box rises in as it
      // comes into view.
      const PIN = "(min-width: 1300px) and (min-height: 820px)";
      const FLOW = `(max-width: 1299px) and ${MQ.motion}, (max-height: 819px) and ${MQ.motion}`;
      mm.add(`${PIN} and ${MQ.motion}`, () => {
        el.setAttribute("data-live", "");
        el.setAttribute("data-pin", "");
        keepCssTransforms(boxes); // CSS lifts them on hover.
        gsap.set(boxes, { force3D: true });
        const set = boxes.map((b) => ({
          y: gsap.quickSetter(b, "y", "px"),
          sc: gsap.quickSetter(b, "scale"),
          a: gsap.quickSetter(b, "opacity"),
        }));
        const landed = boxes.map(() => false);
        let active = -2;

        const render = (p: number) => {
          let newest = -1;
          boxes.forEach((b, i) => {
            // One by one, in number order, each with its own stretch of the scroll.
            const t = Math.min(1, Math.max(0, (p - i * 0.13) / 0.24));
            const e = 1 - Math.pow(1 - t, 3);
            set[i].y(80 * (1 - e));
            set[i].sc(0.94 + 0.06 * e);
            // Never quite 0: an invisible box is painted early, so its first real
            // appearance doesn't stall on painting it.
            set[i].a(Math.max(0.004, Math.min(1, t * 1.8)));
            const on = t >= 0.9;
            if (on !== landed[i]) {
              landed[i] = on;
              b.toggleAttribute("data-in", on);
            }
            if (t > 0.4) newest = i;
          });
          // The newest box glows until the next arrives; at the end, none.
          const lit = p >= 0.97 ? -1 : newest;
          if (lit !== active) {
            active = lit;
            boxes.forEach((b, i) => b.toggleAttribute("data-active", i === lit));
            marks.forEach((m, i) => m.toggleAttribute("data-on", i <= newest));
          }
        };

        const prog = { p: 0 };
        const tween = gsap.to(prog, {
          p: 1,
          ease: "none",
          onUpdate: () => render(prog.p),
          scrollTrigger: { trigger: el, start: "top 55%", end: "bottom bottom", scrub: 1.1, invalidateOnRefresh: true },
        });
        render(0);

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          el.removeAttribute("data-live");
          el.removeAttribute("data-pin");
          boxes.forEach((b) => {
            b.removeAttribute("data-in");
            b.removeAttribute("data-active");
          });
          marks.forEach((m) => m.removeAttribute("data-on"));
          gsap.set(boxes, { clearProps: "transform,opacity" });
        };
      });
      mm.add(FLOW, () => {
        el.setAttribute("data-live", "");
        marks.forEach((m) => m.setAttribute("data-on", ""));
        keepCssTransforms(boxes); // CSS lifts them on hover.
        gsap.set(boxes, { opacity: 0.004, y: 60 });
        const triggers = boxes.map((b) =>
          ScrollTrigger.create({
            trigger: b,
            start: "top 88%",
            once: true,
            onEnter: () => {
              gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out" });
              gsap.delayedCall(0.35, () => b.setAttribute("data-in", ""));
            },
          }),
        );
        return () => {
          triggers.forEach((t) => t.kill());
          el.removeAttribute("data-live");
          boxes.forEach((b) => b.removeAttribute("data-in"));
          marks.forEach((m) => m.removeAttribute("data-on"));
          gsap.set(boxes, { clearProps: "transform,opacity" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="uses" className={`section ${s.uses}`} data-header="dark">
      <div className={s.pin}>
        <span className={s.glow} aria-hidden="true" />
        <div className={`container ${s.inner}`}>
          <div className={s.head}>
            <SplitHeading className={s.title}>
              Built around the way <em>business moves.</em>
            </SplitHeading>
            <Reveal className={s.aside} delay={0.1}>
              <p className={`lead ${s.lead}`}>{uses.sub}</p>
            </Reveal>
            <ol className={s.marks} aria-hidden="true">
              {uses.cards.map((card, i) => (
                <li key={card.title} data-mark>
                  {pad(i + 1)}
                </li>
              ))}
            </ol>
          </div>

          <ul className={s.grid}>
            {uses.cards.map((card, i) => (
              <Box key={card.title} card={card} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
