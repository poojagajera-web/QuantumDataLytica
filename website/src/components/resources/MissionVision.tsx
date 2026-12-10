"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { about } from "@/content/resources";
import s from "./MissionVision.module.scss";

// Mission and vision as one stage: an eclipse. The mission stands on the dark side, where only
// the corona and one bright point show; as the page holds still, the dark disc slides down
// towards it and the sun opens into a crescent facing the vision, which comes into the light.
// The words are the old page's, unchanged: each statement's first sentence leads, the rest
// follows, and one phrase in each is lit.

const SIDES = [
  { key: "mission", title: "Our mission", text: about.mission, mark: "unlock the true potential of their data" },
  { key: "vision", title: "Our vision", text: about.vision, mark: "make data-driven decisions with ease and precision" },
] as const;

/** The first sentence, and the rest. */
function split(text: string) {
  const i = text.indexOf(". ");
  return i < 0 ? [text, ""] : [text.slice(0, i + 1), text.slice(i + 2)];
}

function Lit({ text, mark }: { text: string; mark: string }) {
  const i = text.indexOf(mark);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <em>{mark}</em>
      {text.slice(i + mark.length)}
    </>
  );
}

// The light's rays, in sun diameters (the sun is 1 across). Lengths and strengths come from
// plain arithmetic and are rounded, so the server and the browser draw the same thing.
const RAYS = Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  const long = i % 4 === 0;
  const len = (long ? 0.32 : 0.12) + (((i * 37) % 29) / 29) * (long ? 0.22 : 0.14);
  const r0 = 0.56;
  const f = (n: number) => +n.toFixed(4);
  return { x1: f(Math.cos(a) * r0), y1: f(Math.sin(a) * r0), x2: f(Math.cos(a) * (r0 + len)), y2: f(Math.sin(a) * (r0 + len)), o: long ? 0.55 : 0.28 };
});

export function MissionVision() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      // The held stage needs a large screen and motion allowed; elsewhere it stands still,
      // halfway open, with both statements in full.
      mm.add("(min-width: 1200px) and (prefers-reduced-motion: no-preference)", () => {
        // Set first, so the still state's CSS offsets are gone before GSAP reads the parts.
        root.setAttribute("data-live", "");
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "+=120%", pin: true, scrub: true } })
          .fromTo(q("[data-part=disc]"), { xPercent: 0, yPercent: 0 }, { xPercent: -38, yPercent: 22, ease: "power1.inOut", duration: 0.8 }, 0.1)
          .fromTo(q("[data-part=spark]"), { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.5, duration: 0.25 }, 0.1)
          .fromTo(q("[data-part=corona]"), { opacity: 1 }, { opacity: 0.4, duration: 0.6 }, 0.2)
          .fromTo(q("[data-part=halo]"), { opacity: 0.35, scale: 0.8 }, { opacity: 1, scale: 1.12, duration: 0.8 }, 0.1)
          .fromTo(q("[data-part=rays]"), { opacity: 0 }, { opacity: 0.8, duration: 0.6 }, 0.3)
          .fromTo(q("[data-part=wash]"), { opacity: 0.3 }, { opacity: 1, duration: 0.8 }, 0.1)
          .fromTo(q("[data-side=mission]"), { opacity: 1, y: 0 }, { opacity: 0.3, y: -12, duration: 0.4 }, 0.3)
          .fromTo(q("[data-side=vision]"), { opacity: 0.25, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3)
          .fromTo(q("[data-part=fill]"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
          .fromTo(q("[data-part=dot]"), { left: "0%" }, { left: "100%", duration: 1 }, 0);
        return () => root.removeAttribute("data-live");
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={s.mv} data-header="dark" aria-label="Our mission and vision">
      <span className={s.wash} data-part="wash" aria-hidden="true" />
      <span className={s.grain} aria-hidden="true" />

      <div className={`container ${s.grid}`}>
        {SIDES.map(({ key, title, text, mark }, i) => {
          const [lead, more] = split(text);
          const side = (
            <article key={key} className={s.side} data-side={key}>
              <h2 className={s.label}>{title}</h2>
              <p className={s.lead}>
                <Lit text={lead} mark={mark} />
              </p>
              {more && <p className={s.more}>{more}</p>}
            </article>
          );
          if (i === 0) return side;
          // The eclipse stands between the two statements.
          return [
            <div key="orb" className={s.orb} aria-hidden="true">
              <span className={s.halo} data-part="halo" />
              <svg className={s.rays} data-part="rays" viewBox="-1.15 -1.15 2.3 2.3">
                {RAYS.map((r, n) => (
                  <line key={n} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} strokeOpacity={r.o} />
                ))}
              </svg>
              <svg className={s.orbits} viewBox="-1.15 -1.15 2.3 2.3">
                <circle r="0.8" />
                {/* Inside the statements' edges, so nothing crosses the words. */}
                <circle r="0.92" className={s.dashed} />
                <g className={s.turnA}>
                  <circle r="0.014" cx="0.8" className={s.moon} />
                </g>
                <g className={s.turnB}>
                  <circle r="0.011" cy="-0.92" className={s.moon} />
                </g>
              </svg>
              <span className={s.corona} data-part="corona" />
              <span className={s.sun} />
              <span className={s.rim} />
              <span className={s.disc} data-part="disc" />
              <span className={s.spark} data-part="spark">
                <i />
              </span>
            </div>,
            side,
          ];
        })}
      </div>

      {/* How far the stage has turned, from one statement to the other. */}
      <div className={s.rail} aria-hidden="true">
        <span>Mission</span>
        <span className={s.track}>
          <span className={s.fill} data-part="fill" />
          <span className={s.dot} data-part="dot" />
        </span>
        <span>Vision</span>
      </div>
    </section>
  );
}
