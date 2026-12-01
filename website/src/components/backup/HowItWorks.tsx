"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, keepCssTransforms, MQ, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/backup";
import {
  BASELINE,
  colAt,
  COLS,
  DistillField,
  GX,
  GY,
  INSIGHT,
  lensAt,
  REPORTS,
  ROWS,
  SIG_CARDS,
  SIGNAL,
  TICKS,
  VIEW,
  WALL_H,
} from "./HowItWorksField";
import s from "./HowItWorks.module.scss";

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;
const at = (i: number) => ({ "--ax": pct(SIGNAL[i].tx), "--ay": pct(SIGNAL[i].ty) }) as CSSProperties;
// The top centre of a report on the wall (the same sums as the canvas's cardBox).
const onCard = ([c, r]: [number, number]) =>
  ({
    "--ax": `calc((100% - ${(COLS - 1) * GX}px) / ${COLS} * ${c + 0.5} + ${c * GX}px)`,
    "--ay": `calc((${WALL_H * 100}% - ${(ROWS - 1) * GY}px) / ${ROWS} * ${r} + ${r * GY}px)`,
  }) as CSSProperties;

// What the lens finds (mock figures in a UI): the three reports that matter, called out
// on the wall as they are read, and cited again by the answer.
const SIGNALS = ["Sales up 18% this week", "Stock at 12% · Branch 2", "Supplier lead time: 2 days"];
const WHY = ["Sales +18%", "Stock 12%", "2-day lead time"];
// The tally: from a hundred reports to one clear answer.
// 112 reports read; the lens narrows them (in focus) to the 3 that matter; then 1 answer.
const TALLY = ["reports read", "in focus", "signals that matter", "clear answer"];

/**
 * 03 / How it works, as a distillation on one wide stage. A wall of 112 small reports
 * (Data: what happened?); a lens reads them column by column, each read report giving up
 * its point to one clear trend, and the three that matter stay lit, called out
 * (Understanding: what matters?); the wall falls away, the trend condenses into a single
 * point and the answer stands on it (Decision: what should we do next?). A tally counts
 * it down, 112 → 3 → 1, and a rail under the stage tracks the three steps. Without JS or
 * with reduced motion the finished picture is shown.
 */
export function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const { how } = home;

  useGSAP(
    () => {
      const el = root.current;
      const q = <T extends Element = HTMLElement>(sel: string) => el?.querySelector<T>(sel) ?? null;
      const canvas = q<HTMLCanvasElement>("[data-canvas]");
      const answer = q("[data-answer]");
      const closing = q("[data-closing]");
      const stage = q("[data-stage]");
      const rail = q("[data-rail]");
      const tally = q("[data-tally]");
      const tallyNum = q("[data-tally-num]");
      const aura = q("[data-aura]");
      const progress = q("[data-progress]");
      if (!el || !canvas || !answer || !closing || !stage || !rail || !tally || !tallyNum || !aura || !progress) return;
      const steps = gsap.utils.toArray<HTMLElement>("[data-step]", el);
      const labels = gsap.utils.toArray<HTMLElement>("[data-tl]", el);
      const calls = gsap.utils.toArray<HTMLElement>("[data-call]", el);

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        keepCssTransforms([closing]); // Centred by CSS translate.
        // The field first: if it can't start, the section keeps its finished picture
        // (never a live stage with nothing drawing in it).
        let field: DistillField;
        try {
          field = new DistillField(canvas, el);
        } catch (err) {
          console.error(err);
          return;
        }
        // Pins the stage (CSS sticky) and hides the start states.
        el.setAttribute("data-live", "");
        const st = field.state;

        // The field, the tally and the rail rise in as the section scrolls up.
        gsap.fromTo(st, { appear: 0 }, { appear: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 5%", scrub: 0.8 } });
        gsap.fromTo(
          [tally, stage, rail],
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, y: 0, ease: "power2.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 80%", end: "top 12%", scrub: 0.8 } },
        );

        // Pinned: hold on the noise, sweep the lens, hold on the trend, condense to the
        // answer, then a last hold on it.
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 } });
        tl.to({}, { duration: 0.6 })
          .addLabel("sort")
          .to(st, { lens: 1, duration: 3.6, ease: "power1.inOut" })
          .to(st, { grid: 1, duration: 1.6 }, "sort+=0.3")
          .to({}, { duration: 0.6 })
          .addLabel("decide")
          // Linear here: the field eases the gathering itself.
          .to(st, { condense: 1, duration: 2 })
          .to(st, { bloom: 1, duration: 0.8 }, "decide+=1.2")
          .fromTo(aura, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, "decide+=1.1")
          .fromTo(answer, { autoAlpha: 0, scale: 0.92, y: 22 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: "power3.out" }, "decide+=1.75")
          .to(st, { bloom: 0.5, duration: 0.6 }, "<")
          .to(st, { grid: 0.5, duration: 0.8 }, "<")
          .fromTo(closing, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, "decide+=2.4")
          .to({}, { duration: 0.8 });

        // Each step owns a stretch of the timeline and a third of the rail.
        const sort = tl.labels.sort + 0.15;
        const decide = tl.labels.decide;
        const done = tl.duration() - 0.8;
        const spans = [
          [0, sort],
          [sort, decide],
          [decide, done],
        ];
        const setProgress = gsap.quickSetter(progress, "scaleX");
        const callA = calls.map((c) => gsap.quickSetter(c, "opacity"));
        const callY = calls.map((c) => gsap.quickSetter(c, "y", "px"));
        // What was last written (each is set only when it changes).
        let current = -1;
        let shownN = -1;
        let shownL = -1;
        let shownP = -1;
        const callSet = calls.map(() => -1);
        const sync = () => {
          const t = tl.time();
          const active = t < sort ? 0 : t < decide ? 1 : 2;
          if (active !== current) {
            current = active;
            steps.forEach((step, i) => {
              step.toggleAttribute("data-active", i === active);
              step.toggleAttribute("data-done", i < active);
            });
          }
          const local = gsap.utils.clamp(0, 1, (t - spans[active][0]) / (spans[active][1] - spans[active][0]));
          const p = Math.round(((active + local) / 3) * 300) / 300;
          if (p !== shownP) {
            shownP = p;
            setProgress(p);
          }

          // The tally: 112 reports, counted down by the lens to the 3 that matter, then 1.
          const n = st.condense > 0.85 ? 1 : Math.round(REPORTS - (REPORTS - SIGNALS.length) * st.lens);
          if (n !== shownN) {
            shownN = n;
            tallyNum.textContent = String(n);
          }
          const l = st.condense > 0.85 ? 3 : st.lens > 0.985 ? 2 : st.lens > 0.01 ? 1 : 0;
          if (l !== shownL) {
            shownL = l;
            labels.forEach((lab, i) => lab.toggleAttribute("data-on", i === l));
          }

          // The three reports that matter: called out as the lens reads them, gone as the
          // wall falls away.
          const lx = lensAt(st.lens);
          calls.forEach((_, i) => {
            const sx = colAt(SIG_CARDS[i][0]);
            const v = Math.round(gsap.utils.clamp(0, 1, (lx - sx - 0.01) / 0.04) * (1 - gsap.utils.clamp(0, 1, st.condense / 0.2)) * 40) / 40;
            if (v === callSet[i]) return;
            callSet[i] = v;
            callA[i](v);
            callY[i]((1 - v) * 10);
          });
        };
        tl.eventCallback("onUpdate", sync);
        sync();

        // The motes drift a little against the pointer.
        const move = (e: PointerEvent) => field.point(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
        el.addEventListener("pointermove", move);

        return () => {
          el.removeEventListener("pointermove", move);
          field.destroy();
          el.removeAttribute("data-live");
          steps.forEach((step) => {
            step.removeAttribute("data-active");
            step.removeAttribute("data-done");
          });
          labels.forEach((lab) => lab.removeAttribute("data-on"));
          tallyNum.textContent = "1";
          gsap.set([progress, ...calls], { clearProps: "transform,opacity" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="transformation" className={s.how} data-header="dark">
      <div className={s.sticky}>
        {/* Soft colour light behind the stage (static), and a warmer light where the answer forms. */}
        <span className={s.glow} aria-hidden="true" />
        <span className={s.aura} data-aura aria-hidden="true" />

        <div className={`container ${s.inner}`}>
          <header className={s.head}>
            <div className={s.headCopy}>
              <p className="kicker">{how.eyebrow}</p>
              <SplitHeading className={s.title}>
                Information is only useful <br />
                when it <em>helps you act.</em>
              </SplitHeading>
            </div>
            <div className={s.tally} data-tally aria-hidden="true">
              <span className={s.tallyNum} data-tally-num>
                1
              </span>
              <span className={s.tallyLabels}>
                {TALLY.map((t, i) => (
                  <i key={t} data-tl={i}>
                    {t}
                  </i>
                ))}
              </span>
            </div>
          </header>

          <figure className={s.stage} data-stage>
            <span className={s.corners} aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <StaticField />
            <canvas className={s.canvas} data-canvas aria-hidden="true" />

            {SIGNALS.map((text, i) => (
              <span key={text} className={s.call} style={onCard(SIG_CARDS[i])} data-call={i} aria-hidden="true">
                <span className={s.callTag}>
                  <i />
                  {text}
                </span>
              </span>
            ))}

            <div className={s.answer} style={at(INSIGHT)} data-answer aria-hidden="true">
              <div className={s.aCard}>
                <div className={s.aTop}>
                  <span className={s.check}>
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M5 12.5l4.2 4.2L19 7" />
                    </svg>
                  </span>
                  <span className={s.aLabel}>Next step</span>
                  <span className={s.aConf}>
                    <i />
                    High confidence
                  </span>
                </div>
                <p className={s.aText}>Restock 3 low items at Branch 2 before Friday.</p>
                <ul className={s.aWhy}>
                  {WHY.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <div className={s.aFoot}>
                  <span>
                    From {REPORTS} reports <i>·</i> 8 sources
                  </span>
                  <span className={s.aGo}>
                    Review
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </div>
              <span className={s.stem} />
            </div>

            <figcaption className={`statement ${s.closing}`} style={at(INSIGHT)} data-closing>
              From a hundred reports to <em>one clear answer.</em>
            </figcaption>
          </figure>

          <div className={s.rail} data-rail>
            <span className={s.track} aria-hidden="true">
              <i className={s.progress} data-progress />
            </span>
            <ol className={s.steps}>
              {how.steps.map((step, i) => (
                <li key={step.label} className={s.step} data-step>
                  <span className={s.node} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M6 12.5l3.8 3.8L18 8" />
                    </svg>
                  </span>
                  <p className={s.label}>
                    <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    {step.label}
                  </p>
                  <h3 className={s.q}>{step.question}</h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The finished picture, drawn on the server: the baseline, the trend's ghost and its point. */
function StaticField() {
  const { w, h } = VIEW;
  const by = BASELINE * h;
  const r1 = (n: number) => Math.round(n * 10) / 10;
  const trend = SIGNAL.map((p) => `${r1(p.tx * w)},${r1(p.ty * h)}`).join(" ");
  const ins = SIGNAL[INSIGHT];
  return (
    <svg className={s.static} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <g className={s.sGuides}>
        <line className={s.sBase} x1={0} x2={w} y1={by} y2={by} />
        {Array.from({ length: TICKS - 1 }, (_, k) => (
          <line key={k} className={s.sBase} x1={r1(((k + 1) / TICKS) * w)} x2={r1(((k + 1) / TICKS) * w)} y1={by - ((k + 1) % 6 === 0 ? 7 : 4)} y2={by} />
        ))}
      </g>
      <polyline className={s.sTrend} points={trend} />
      <circle className={s.sCore} cx={r1(ins.tx * w)} cy={r1(ins.ty * h)} r={5} />
    </svg>
  );
}
