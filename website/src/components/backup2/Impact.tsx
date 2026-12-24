"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/backup2/home";
import s from "./Impact.module.scss";

// Degrees between neighbouring phrases on the drum.
const STEP = 34;

/**
 * The outcomes on a 3D drum. The section holds for one screen of scroll while the
 * drum turns, one phrase at a time; the phrase at the front is lit, the others turn
 * away into the dark. Without JS (or with reduced motion) it is a plain list.
 */
export function Impact() {
  const root = useRef<HTMLElement>(null);
  const { impact } = home;

  useGSAP(
    () => {
      const el = root.current;
      const cyl = el?.querySelector<HTMLElement>("[data-cyl]");
      const roll = el?.querySelector<HTMLElement>("[data-roll]");
      const fill = el?.querySelector<HTMLElement>("[data-fill]");
      const ruler = el?.querySelector<HTMLElement>("[data-ruler]");
      if (!el || !cyl || !roll || !fill || !ruler) return;
      const lits = gsap.utils.toArray<HTMLElement>("[data-lit]", el);
      const marks = gsap.utils.toArray<HTMLElement>("[data-mark]", el);
      const n = lits.length;

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        el.setAttribute("data-live", "");
        let active = -1;
        const setActive = (i: number) => {
          if (i === active) return;
          active = i;
          marks.forEach((m, k) => m.toggleAttribute("data-active", k === i));
        };
        setActive(0);

        // While the section holds: turn, settle, turn… Slow and soft (user, 2026-11-26):
        // a long pin, the softest ease, a longer rest on each phrase and a heavier scrub.
        const tl = gsap.timeline({
          defaults: { ease: "sine.inOut" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.4,
            onUpdate: () => setActive(gsap.utils.clamp(0, n - 1, Math.round(Number(gsap.getProperty(cyl, "rotationX")) / STEP))),
          },
        });
        tl.fromTo(cyl, { rotationX: 0 }, { rotationX: 0, duration: 0.35 })
          .fromTo(fill, { scaleY: 0 }, { scaleY: 0, duration: 0.35 }, 0)
          .fromTo(lits, { opacity: (i) => (i === 0 ? 1 : 0) }, { opacity: (i) => (i === 0 ? 1 : 0), duration: 0.35 }, 0);
        for (let i = 1; i < n; i++) {
          const at = tl.duration();
          tl.to(cyl, { rotationX: i * STEP, duration: 1 }, at)
            .to(ruler, { yPercent: (-i / (n - 1)) * 50, duration: 1 }, at)
            .to(fill, { scaleY: i / (n - 1), duration: 1 }, at)
            .to(lits[i - 1], { opacity: 0, duration: 0.55, ease: "sine.out" }, at + 0.02)
            .to(lits[i], { opacity: 1, duration: 0.55, ease: "sine.in" }, at + 0.45);
          tl.to({}, { duration: i < n - 1 ? 0.5 : 0.6 });
        }

        // On the way in, the first phrase rolls up into the front.
        gsap.fromTo(
          roll,
          { rotationX: -STEP * 0.9 },
          { rotationX: 0, ease: "sine.out", scrollTrigger: { trigger: el, start: "top 85%", end: "top top", scrub: 1.4 } },
        );

        return () => el.removeAttribute("data-live");
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="impact" className={`section ${s.impact}`} data-header="dark">
      <div className={s.sticky}>
        <div className={s.glow} aria-hidden="true" />
        <div className={`container ${s.head}`}>
          <p className="kicker">{impact.eyebrow}</p>
          <SplitHeading className={s.title}>
            {impact.title[0]}
            <br />
            <em>{impact.title[1]}</em>
          </SplitHeading>
        </div>

        <div className={`container ${s.stage}`}>
          {/* Where the drum has got to: 01–05, with a progress line. */}
          <div className={s.index} aria-hidden="true">
            <span className={s.track}>
              <i className={s.fill} data-fill />
            </span>
            <ol className={s.marks}>
              {impact.words.map((word, i) => (
                <li key={word} data-mark>
                  {String(i + 1).padStart(2, "0")}
                </li>
              ))}
            </ol>
          </div>

          <div className={s.drum} style={{ "--step": `${STEP}deg` } as CSSProperties}>
            <span className={s.lens} aria-hidden="true" />
            <div className={s.view}>
              <div className={s.axis}>
                <div className={s.roll} data-roll>
                  <ul className={s.cyl} data-cyl>
                    {impact.words.map((word, i) => (
                      <li key={word} className={s.face} style={{ "--k": i } as CSSProperties}>
                        <span className={s.num} aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className={s.dim}>{word}</span>
                        <span className={s.lit} data-lit aria-hidden="true">
                          {word}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* A dial's ticks, sliding with the drum. */}
          <div className={s.dial} aria-hidden="true">
            <span className={s.ruler} data-ruler />
          </div>
        </div>
      </div>
    </section>
  );
}
