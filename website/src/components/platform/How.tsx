"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { ScrubText } from "@/components/ui/ScrubText";
import { Reveal } from "@/components/ui/Reveal";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { platform } from "@/content/platform";
import s from "./How.module.scss";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// The scene is drawn 1480 × 360 and scaled to the screen in CSS.
const MID = 180;
const SRC_Y = [38, 108, 178, 248, 318];
const BLOCK_X = [380, 548, 716, 884];
const ICONS: ReactNode[] = [
  <path key="0" d="M12 9.500c4.100 0 7.500-1.300 7.500-3s-3.400-3-7.500-3-7.500 1.300-7.500 3 3.400 3 7.500 3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3" />,
  <path key="1" d="M4 4.500h7v7H4zM13.500 4.500h6.500v7h-6.500zM4 14h7v6H4zM13.500 14h6.500v6h-6.500z" />,
  <path key="2" d="M7.500 18.500h9.500a4 4 0 0 0 .600-7.950 5.500 5.500 0 0 0-10.700-.950A4.500 4.500 0 0 0 7.500 18.500z" />,
  <path key="3" d="M7 3h7l5 5v13H7zM14 3v5h5M10 12.500h6M10 16h6" />,
  <path key="4" d="M9 8 5 12l4 4M15 8l4 4-4 4M13.200 5.500l-2.400 13" />,
];
const BLOCK_ART: ReactNode[] = [
  <path key="f" d="M8 8h48L38 30v18l-12-6V30z" />,
  <path key="c" d="M8 12h48M8 26h36M8 40h48M50 22l8 8M58 22l-8 8" />,
  <path key="m" d="M6 12c22 0 20 16 34 16h18M6 44c22 0 20-16 34-16" />,
  <path key="e" d="M8 12h26M8 28h48M8 44h34M50 6v14M43 13h14" />,
];

/**
 * 02 / How it works: one pipeline, built as the page scrolls. Sources connect; four blocks
 * drop onto the line; a loop and a clock set it running by itself; then it is watched: one
 * step fails, an alert goes out, and it recovers. Pinned from 1200 × 700 up; below that the
 * same build plays once as it comes into view; on phones the steps stand alone.
 */
export function How() {
  const root = useRef<HTMLElement>(null);
  const { how } = platform;

  useGSAP(
    () => {
      const el = root.current;
      const scene = el?.querySelector<HTMLElement>("[data-scene]");
      if (!el || !scene) return;
      const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
      const one = (sel: string) => el.querySelector<HTMLElement>(sel);
      const mm = gsap.matchMedia();

      const build = (tl: gsap.core.Timeline) => {
        const steps = all("[data-step]");
        const rows = all("[data-row]");
        const block3 = all("[data-block]")[2];
        tl.fromTo(all("[data-src]"), { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" }, 0)
          .fromTo(all("[data-in-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, stagger: 0.07, ease: "power2.inOut" }, 0.3)
          .fromTo(one("[data-hub]"), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)" }, 0.62)
          .fromTo(one("[data-main]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45, ease: "power2.inOut" }, 0.95)
          .fromTo(
            all("[data-block]"),
            { y: -150, rotation: (i) => (i % 2 ? 7 : -7), opacity: 0 },
            { y: 0, rotation: 0, opacity: 1, duration: 0.42, stagger: 0.13, ease: "back.out(1.5)" },
            1.08,
          )
          .fromTo(one("[data-loop]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, 2)
          .fromTo(one("[data-loop-head]"), { opacity: 0 }, { opacity: 1, duration: 0.08 }, 2.45)
          .fromTo(one("[data-clock]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(1.8)" }, 2.25)
          .fromTo(all("[data-trigger]"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.1, ease: "power3.out" }, 2.42)
          .fromTo(one("[data-panel]"), { opacity: 0, x: 70 }, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, 3)
          .fromTo(one("[data-out-wire]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.2, ease: "none" }, 3)
          .fromTo(one("[data-alert]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.16, ease: "back.out(1.6)" }, 3.56);
        steps.forEach((_, i) => {
          tl.fromTo(all("[data-fill]")[i], { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, i);
        });
        tl.to({}, { duration: 0.12 }, 4);

        // What is on, by where the build is (forwards or back).
        let last = -1;
        return () => {
          const t = tl.time();
          const on = Math.min(3, Math.floor(t + 0.001));
          if (on !== last) {
            last = on;
            steps.forEach((st, i) => st.toggleAttribute("data-on", i <= on));
          }
          rows.forEach((row, i) => {
            const at = 3.22 + i * 0.1;
            const state = t < at ? "wait" : i === 2 && t < 3.86 ? (t < 3.5 ? "run" : "fail") : i === 3 && t < 3.92 ? "wait" : "ok";
            if (row.dataset.state !== state) row.dataset.state = state;
          });
          block3?.toggleAttribute("data-fail", t >= 3.5 && t < 3.86);
          scene.toggleAttribute("data-flow", t > 1.9);
        };
      };
      const reset = () => {
        el.removeAttribute("data-live");
        el.removeAttribute("data-pin");
        all("[data-row]").forEach((r) => (r.dataset.state = "ok"));
        all("[data-step]").forEach((r) => r.setAttribute("data-on", ""));
        all("[data-block]").forEach((r) => r.removeAttribute("data-fail"));
      };

      mm.add(`(min-width: 1200px) and (min-height: 700px) and ${MQ.motion}`, () => {
        el.setAttribute("data-live", "");
        el.setAttribute("data-pin", "");
        let update = () => {};
        const tl = gsap.timeline({
          onUpdate: () => update(),
          scrollTrigger: { trigger: one("[data-track]"), start: "top top", end: "bottom bottom", scrub: 0.9 },
        });
        update = build(tl);
        update();
        return reset;
      });
      mm.add(`(min-width: 768px) and (max-width: 1199px) and ${MQ.motion}, (min-width: 768px) and (max-height: 699px) and ${MQ.motion}`, () => {
        el.setAttribute("data-live", "");
        let update = () => {};
        const tl = gsap.timeline({ onUpdate: () => update(), scrollTrigger: { trigger: scene, start: "top 70%", once: true } });
        update = build(tl);
        tl.timeScale(0.62);
        update();
        return reset;
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how" className={s.how} data-header="dark">
      <div className={s.track} data-track>
        <div className={s.pin}>
          <div className={`container ${s.inner}`}>
            <div className={s.head}>
              <Reveal>
                <p className="kicker">{how.eyebrow}</p>
              </Reveal>
              <SplitHeading className={s.title}>
                {how.title[0]} <em data-mid="">{how.title[1]}</em> {how.title[2]}
              </SplitHeading>
              <Reveal delay={0.1}>
                <p className={s.lead}>{how.lead}</p>
              </Reveal>
            </div>

            <div className={s.sceneBox} aria-hidden="true">
              <div className={s.scene} data-scene>
                <svg className={s.wires} viewBox="0 0 1480 360">
                  {SRC_Y.map((y) => (
                    <path key={y} className={s.wire} data-in-wire d={`M178 ${y} C 262 ${y} 250 ${MID} 332 ${MID}`} pathLength={1} />
                  ))}
                  <path className={s.main} data-main d={`M332 ${MID} H1024`} pathLength={1} />
                  <path className={s.wire} data-out-wire d={`M1024 ${MID} H1090`} pathLength={1} />
                  <path className={s.loop} data-loop d="M954 122 C 954 34 450 34 450 112" pathLength={1} />
                  <path className={s.loopHead} data-loop-head d="M442 108h16l-8 11z" />
                  <path className={s.flow} d={`M332 ${MID} H1090`} pathLength={100} />
                </svg>

                {how.sources.map((name, i) => (
                  <span key={name} className={s.src} style={{ top: SRC_Y[i] - 28 }} data-src>
                    <svg viewBox="0 0 24 24">{ICONS[i]}</svg>
                    {name}
                  </span>
                ))}
                <i className={s.hub} data-hub />

                {how.blocks.map((name, i) => (
                  <span key={name} className={s.block} style={{ left: BLOCK_X[i] }} data-block>
                    <svg viewBox="0 0 64 56">{BLOCK_ART[i]}</svg>
                    {name}
                  </span>
                ))}

                <span className={s.clock} data-clock>
                  <svg viewBox="0 0 24 24">
                    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.500V12l3 2" />
                  </svg>
                  02:00
                </span>
                <span className={s.triggers}>
                  {how.triggers.map((t) => (
                    <span key={t} data-trigger>
                      {t}
                    </span>
                  ))}
                </span>

                <span className={s.panel} data-panel>
                  <span className={s.panelHead}>
                    Nightly revenue view <b>Live</b>
                  </span>
                  {how.blocks.map((name, i) => (
                    <span key={name} className={s.row} data-row data-state="ok">
                      <i />
                      {name}
                      <em data-s="run">Running</em>
                      <em data-s="ok">OK</em>
                      <em data-s="fail">Failed</em>
                      <em data-s="wait">Queued</em>
                      <u style={vars({ "--i": i })} />
                    </span>
                  ))}
                  <span className={s.alert} data-alert>
                    <svg viewBox="0 0 24 24">
                      <path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15zM10 21h4" />
                    </svg>
                    Alert sent
                  </span>
                </span>
              </div>
            </div>

            <ol className={s.steps}>
              {how.steps.map((step, i) => (
                <li key={step.title} className={s.step} data-step data-on="">
                  <span className={s.rail} aria-hidden="true">
                    <i data-fill />
                  </span>
                  <span className={s.no}>0{i + 1}</span>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <p className={s.stepLine}>{step.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className={`container ${s.close}`}>
        <ScrubText className={`statement ${s.statement}`}>
          {how.statement[0]} <em>{how.statement[1]}</em>
        </ScrubText>
      </div>
    </section>
  );
}
