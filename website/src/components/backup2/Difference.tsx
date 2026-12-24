"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { home } from "@/content/backup2/home";
import s from "./Difference.module.scss";

/**
 * "From moving information to using it." as one card under a scanner (after the reference
 * video the user chose). Pinned. "Before" stands to the card's left and "After" to its
 * right. A beam of green light with a dust of motes sweeps across the card from left to
 * right: behind it the card is already the "after" card (green, ring full), ahead of it
 * still the "before" card (coral, struck through), so the week is seen transforming row by
 * row. As it goes, "Before" drains and "After" fills, and the four notes under the card
 * light one by one. Without JS the card shows "after", finished.
 */

type Side = "before" | "after";

function Face({ side }: { side: Side }) {
  const { difference: d } = home;
  const after = side === "after";
  const face = after ? d.faces.after : d.faces.before;
  return (
    <div className={s.face} data-side={side}>
      <header className={s.cardTop}>
        <span className={s.logo} aria-hidden="true" />
        <span className={s.cardMeta}>{d.cardMeta}</span>
        <span className={s.tag}>
          <i aria-hidden="true" />
          {after ? d.words[1] : d.words[0]}
        </span>
      </header>
      <div className={s.body}>
        <div className={s.main}>
          <p className={s.faceTitle}>{face.title}</p>
          <dl className={s.rows}>
            {d.values.map((v, i) => (
              <div key={i}>
                <dt>{after ? d.after[i] : d.before[i]}</dt>
                <dd>
                  <span className={s.mark} aria-hidden="true">
                    {after ? (
                      <svg viewBox="0 0 16 16">
                        <path d="M3.5 8.4 6.6 11.4 12.5 4.8" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 16 16">
                        <path d="M8 4.2v4.3l2.6 1.6" />
                        <circle cx="8" cy="8" r="6" />
                      </svg>
                    )}
                  </span>
                  {after ? v[1] : v[0]}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <span className={s.ringWrap} aria-hidden="true">
          <svg className={s.ring} viewBox="0 0 80 80">
            <circle className={s.ringTrack} cx="40" cy="40" r="34" />
            <circle className={s.ringFill} cx="40" cy="40" r="34" />
          </svg>
          <b className={s.ringLabel}>{face.ring}</b>
          <small className={s.ringSub}>{face.ringSub}</small>
        </span>
      </div>
    </div>
  );
}

export function Difference() {
  const root = useRef<HTMLElement>(null);
  const { difference: d } = home;

  useGSAP(
    () => {
      const el = root.current;
      const card = el?.querySelector<HTMLElement>("[data-card]");
      const cut = el?.querySelector<HTMLElement>("[data-cut]");
      const cutIn = el?.querySelector<HTMLElement>("[data-cutin]");
      const scan = el?.querySelector<HTMLElement>("[data-scan]");
      const canvas = el?.querySelector<HTMLCanvasElement>("[data-dust]");
      const pct = el?.querySelector<HTMLElement>("[data-pct]");
      if (!el || !card || !cut || !cutIn || !scan || !canvas || !pct) return;
      const notes = gsap.utils.toArray<HTMLElement>("[data-note]", el);
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        el.setAttribute("data-live", "");
        const setCut = gsap.quickSetter(cut, "x", "px");
        const setIn = gsap.quickSetter(cutIn, "x", "px");
        const setScan = gsap.quickSetter(scan, "x", "px");
        let W = card.offsetWidth;
        let shownPct = -1;
        let lit = -1;
        let tv = -1;

        const render = (p: number) => {
          const t = Math.min(1, Math.max(0, (p - 0.08) / 0.84));
          // The beam crosses from the card's left edge to its right; behind it (to its
          // left), the card is already "after".
          const x = Math.round(W * t * 10) / 10;
          setCut(x - W);
          setIn(W - x);
          setScan(x);
          const q = Math.round(t * 1000) / 1000;
          if (q !== tv) {
            tv = q;
            el.style.setProperty("--t", String(q));
          }
          const n = Math.round(t * 100);
          if (n !== shownPct) {
            shownPct = n;
            pct.textContent = String(n);
          }
          const on = [0.22, 0.47, 0.72, 0.96].filter((v) => t >= v).length;
          if (on !== lit) {
            lit = on;
            notes.forEach((note, i) => note.toggleAttribute("data-on", i < on));
          }
          el.toggleAttribute("data-scanning", t > 0 && t < 1);
        };

        // The dust of light in the beam: a few hundred motes, drifting and twinkling.
        const ctx = canvas.getContext("2d");
        const motes = Array.from({ length: 320 }, () => {
          const g = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
          return { dx: g * 70, y: Math.random(), vy: (Math.random() - 0.5) * 0.0016, r: 0.6 + Math.random() * 1.4, ph: Math.random() * 6.28, fq: 1.5 + Math.random() * 4 };
        });
        let raf = 0;
        let cw = 0;
        let ch = 0;
        const size = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          cw = canvas.clientWidth;
          ch = canvas.clientHeight;
          canvas.width = Math.round(cw * dpr);
          canvas.height = Math.round(ch * dpr);
          ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const draw = (now: number) => {
          raf = requestAnimationFrame(draw);
          if (!ctx) return;
          const tt = now / 1000;
          ctx.clearRect(0, 0, cw, ch);
          for (const m of motes) {
            m.y = (m.y + m.vy + 1) % 1;
            const fall = Math.max(0, 1 - Math.abs(m.dx) / 110);
            const a = fall * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tt * m.fq + m.ph)));
            ctx.fillStyle = `rgba(178, 250, 176, ${a.toFixed(3)})`;
            ctx.fillRect(cw / 2 + m.dx, m.y * ch, m.r, m.r);
          }
        };
        size();
        const run = ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onToggle: (st) => {
            cancelAnimationFrame(raf);
            if (st.isActive) raf = requestAnimationFrame(draw);
          },
        });

        const prog = { p: 0 };
        const tween = gsap.to(prog, {
          p: 1,
          ease: "none",
          onUpdate: () => render(prog.p),
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onRefresh: () => {
              W = card.offsetWidth;
              size();
              render(prog.p);
            },
          },
        });
        render(0);

        return () => {
          cancelAnimationFrame(raf);
          run.kill();
          tween.scrollTrigger?.kill();
          tween.kill();
          ["data-live", "data-scanning"].forEach((a) => el.removeAttribute(a));
          el.style.removeProperty("--t");
          notes.forEach((note) => note.removeAttribute("data-on"));
          pct.textContent = "100";
          gsap.set([cut, cutIn, scan], { clearProps: "transform" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="difference" className={`section ${s.difference}`} data-header="dark" aria-labelledby="difference-title">
      <div className={s.pin}>
        <span className={s.glow} aria-hidden="true" />

        <SplitHeading id="difference-title" className={s.title}>
          From moving information <em>to using it.</em>
        </SplitHeading>

        <div className={s.stage}>
          <span className={s.word} data-side="l" aria-hidden="true">
            <span className={s.dim}>{d.words[0]}</span>
            <span className={s.fillText}>{d.words[0]}</span>
          </span>

          <div className={s.cardWrap}>
            <article className={s.card} data-card>
              <div aria-hidden="true">
                <Face side="before" />
              </div>
              <div className={s.cut} data-cut>
                <div className={s.cutIn} data-cutin>
                  <Face side="after" />
                </div>
              </div>
            </article>

            {/* The scanner: a line of green light, its dust, and how far it has read. */}
            <div className={s.scan} data-scan aria-hidden="true">
              <span className={s.beam} />
              <canvas className={s.dust} data-dust />
              <span className={s.chip}>
                <i />
                Scanning <b data-pct>100</b>%
              </span>
            </div>
          </div>

          <span className={s.word} data-side="r" aria-hidden="true">
            <span className={s.dim}>{d.words[1]}</span>
            <span className={s.fillText}>{d.words[1]}</span>
          </span>
        </div>

        <ol className={s.notes}>
          {d.info.map((note, i) => (
            <li key={d.after[i]} className={s.note} data-note>
              <span className={s.noteIdx}>{`0${i + 1}`}</span>
              <p className={s.noteTitle}>{d.after[i]}</p>
              <p className={s.noteText}>{note.text}</p>
              <p className={s.noteMove}>
                <s>{note.from}</s>
                <i aria-hidden="true">→</i>
                <b>{note.to}</b>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
