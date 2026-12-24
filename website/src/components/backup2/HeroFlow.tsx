"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { home } from "@/content/backup2/home";
import { FLOWS, type Flow, type LayoutKey, type Link } from "./heroFlows";
import s from "./HeroFlow.module.scss";

const LEAD = 2; // A workflow builds itself (CSS) for this long before it runs (s).
const GLIDER = 18; // The length of the light that glides along a link (px).
const REST = 0.9; // The pause between two passes.
// On the links between the steps the light goes round this many times more after the run's own
// pass, then the line stands lit (user, 2026-12-04).
const AGAIN = 2;
// The steps whose ports turn green once they read OK (the others' stay blue): the Starter, the
// Data Source and the Output (user, 2026-12-04).
const GREEN = new Set(["starter", "source", "output"]);
const KEYS: LayoutKey[] = ["w", "c", "v"];

const n2 = (n: number) => Math.round(n * 100) / 100;

/** A link: one smooth curve from port to port, along the way the workflow runs, and its length. */
function wire(flow: Flow, key: LayoutKey, { from, to, bend }: Link) {
  const { box } = flow.layouts[key];
  const a = box[from];
  const b = box[to];
  const tall = key === "v";
  // Along (u) and across (v) the run: left to right, or top to bottom on phones.
  const [u1, v1, u2, v2] = tall ? [a.y + a.h, a.x + a.w / 2, b.y, b.x + b.w / 2] : [a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2];
  const c = (u2 - u1) * 0.52;
  const [p1, p2] = bend?.({ u1, v1, u2, v2, key, box }) ?? [
    [u1 + c, v1],
    [u2 - c, v2],
  ];
  const xy = [[u1, v1], p1, p2, [u2, v2]].map(([u, v]) => (tall ? [n2(v), n2(u)] : [n2(u), n2(v)]));
  let len = 0;
  let [px, py] = xy[0];
  for (let i = 1; i <= 48; i++) {
    const t = i / 48;
    const k = [(1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t * t, t ** 3];
    const x = xy.reduce((n, q, j) => n + q[0] * k[j], 0);
    const y = xy.reduce((n, q, j) => n + q[1] * k[j], 0);
    len += Math.hypot(x - px, y - py);
    [px, py] = [x, y];
  }
  return { d: `M${xy[0].join(" ")}C${xy.slice(1).map((q) => q.join(" ")).join(" ")}`, len: Math.round(len) };
}

type State = "show" | "leave" | "idle";

/**
 * One workflow. Shown, it builds itself left to right (CSS), then runs: light travels each link,
 * each step works and reads OK, and what it makes pops up by its last step; then it calls for the
 * next slide. It stands finished without JS or with reduced motion, and rests when it is off
 * screen or the scroll story has begun.
 */
function Workflow({
  flow,
  state,
  moved,
  held,
  onDone,
  onProgress,
  onLeft,
}: {
  flow: Flow;
  state: State;
  moved: boolean;
  held: boolean;
  onDone: () => void;
  onProgress: (p: number) => void;
  onLeft: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const active = state === "show";
  const last = flow.steps.at(-1)!;
  // A link between the steps: not from the first (the Starter), not into the last (the Output).
  // Only on these does the light go round (user, 2026-12-04).
  const isMid = (link: Link) => link.from !== flow.steps[0].id && link.to !== last.id;
  // Its tab clicked while it is on, its line stops where it is (the workflow runs on, again
  // and again, and does not move on); clicked again, the line goes on from there, and at its end
  // the next comes (user, 2026-12-02).
  const holdFn = useRef<((on: boolean) => void) | null>(null);
  useEffect(() => {
    holdFn.current?.(held);
  }, [held]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !active) return;
      const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
      const mm = gsap.matchMedia();

      mm.add({ motion: MQ.motion, live: MQ.desktop }, ({ conditions }) => {
        if (!conditions?.motion) return;
        const live = !!conditions.live;
        const cards = Object.fromEntries(flow.steps.map(({ id }) => [id, el.querySelector<HTMLElement>(`[data-id="${id}"]`)!]));
        const every = Object.values(cards);
        // (Unrounded, or the light would move in whole pixels, not smoothly.)
        const autoRound = false;
        const lits = all("[data-lit]");
        const gliders = all("[data-glide]");
        const len = (_: number, p: HTMLElement) => Number(p.dataset.len);
        const past = (_: number, p: HTMLElement) => -Number(p.dataset.len) - 4;
        // Until it runs, nothing reads as done (CSS).
        el.removeAttribute("data-on");
        let waiting: gsap.core.Tween | null = null;
        let finished = false;
        // The tab's line. "run": it is the run's progress, and at the run's end the next comes.
        // "held": it stands where it was stopped, and the run goes round again. "after": it goes
        // on from there on its own while the run goes round, and at its end the next comes.
        let mode: "run" | "held" | "after" = "run";
        const line = { p: 0 };
        let rest: gsap.core.Tween | null = null;
        // Moving on waits while a step is being pointed at.
        const next = () => {
          if (finished) return;
          if (el.hasAttribute("data-point")) waiting = gsap.delayedCall(0.4, next);
          else {
            finished = true;
            onDone();
          }
        };
        const done = () => {
          if (mode === "run") next();
          else if (el.hasAttribute("data-point")) waiting = gsap.delayedCall(0.4, done);
          else tl.play(LEAD);
        };
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "none" },
          onUpdate: () => {
            if (mode === "run") onProgress((line.p = tl.progress()));
          },
          onComplete: done,
        });
        // It runs: every step waiting, every link quiet.
        tl.call(() => el.setAttribute("data-on", ""), undefined, LEAD)
          .set(every, { attr: { "data-s": "wait" } }, LEAD)
          .set(lits, { strokeDashoffset: len, autoRound }, LEAD)
          .set(gliders, { strokeDashoffset: GLIDER + 4, autoRound }, LEAD)
          .set(el, { attr: { "data-sent": "0" } }, LEAD);
        const okAt = Object.fromEntries(flow.steps.map(({ id, run: [, b] }) => [id, b]));
        flow.steps.forEach(({ id, run: [a, b], pill }, i) => {
          tl.set(cards[id], { attr: { "data-s": "run" } }, LEAD + a + 0.05).set(cards[id], { attr: { "data-s": "ok" } }, LEAD + b);
          if (pill) tl.set(el, { attr: { "data-sent": "1" } }, LEAD + b - 0.1);
          // Green ports once the step reads OK; the Starter's once the step it feeds does too, so
          // their link turns green at both ends together.
          if (GREEN.has(id)) {
            const at = i === 0 ? Math.max(b, ...flow.links.filter((l) => l.from === id).map((l) => okAt[l.to])) : b;
            tl.set(cards[id], { attr: { "data-green": "0" } }, LEAD).set(cards[id], { attr: { "data-green": "1" } }, LEAD + at);
          }
        });
        flow.links.forEach((link, i) => {
          const { at: t, d } = link;
          // The light glides in behind the step that has finished, and the line brightens behind
          // it. On the links between the steps it goes round AGAIN times more (as far as the run's
          // stand leaves room); on the two ends' links (from the Starter, into the Output) it
          // passes once (user, 2026-12-04).
          const room = Math.floor((flow.hold - t - d) / (d + REST));
          const repeat = isMid(link) ? Math.max(0, Math.min(AGAIN, room)) : 0;
          tl.fromTo(all(`[data-lit="${i}"]`), { strokeDashoffset: len }, { strokeDashoffset: 0, duration: d, ease: "sine.inOut", immediateRender: false, autoRound }, LEAD + t)
            .fromTo(
              all(`[data-glide="${i}"]`),
              { strokeDashoffset: GLIDER + 4 },
              { strokeDashoffset: past, duration: d, ease: "sine.inOut", repeat, repeatDelay: REST, immediateRender: false, autoRound },
              LEAD + t,
            );
        });
        tl.to({}, { duration: 0.01 }, LEAD + flow.hold);

        let near = true;
        const run = () => {
          if (near) {
            tl.play();
            rest?.play();
          } else {
            tl.pause();
            rest?.pause();
          }
        };
        holdFn.current = (on) => {
          if (on && mode !== "held") {
            rest?.kill();
            rest = null;
            mode = "held";
            onProgress(line.p);
          } else if (!on && mode === "held") {
            mode = "after";
            rest = gsap.to(line, {
              p: 1,
              duration: (1 - line.p) * tl.duration(),
              ease: "none",
              paused: !near,
              onUpdate: () => onProgress(line.p),
              onComplete: next,
            });
          }
        };
        // Live, the hero shares one sticky stage with the story: it rests once that has begun.
        const seen = ScrollTrigger.create({
          ...(live ? { start: 0, end: 120 } : { trigger: el, start: "top bottom", end: "bottom top" }),
          onUpdate: (self) => {
            const now = self.progress < 1 && (live || self.progress > 0);
            if (now !== near) {
              near = now;
              run();
            }
          },
          onRefresh: (self) => {
            near = self.progress < 1 && (live || self.progress > 0);
            run();
          },
        });
        run();

        // Left as it stands, finished (it is on its way out).
        return () => {
          holdFn.current = null;
          rest?.kill();
          waiting?.kill();
          seen.kill();
          tl.kill();
          el.setAttribute("data-sent", "1");
          every.forEach((c) => {
            c.setAttribute("data-s", "ok");
            if (c.hasAttribute("data-green")) c.setAttribute("data-green", "1");
          });
          gsap.set([...lits, ...gliders], { clearProps: "strokeDashoffset" });
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [active], revertOnUpdate: true },
  );

  // Pointing at a step shows what feeds it and what it feeds.
  const point = (e: PointerEvent, id: string | null) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse") return;
    el.toggleAttribute("data-point", id !== null);
    el.querySelectorAll("[data-hot]").forEach((n) => n.removeAttribute("data-hot"));
    if (id === null) return;
    el.querySelector(`[data-id="${id}"]`)?.setAttribute("data-hot", "");
    flow.links.forEach(({ from, to }, i) => {
      if (from !== id && to !== id) return;
      el.querySelectorAll(`[data-base="${i}"], [data-lit="${i}"]`).forEach((p) => p.setAttribute("data-hot", ""));
      el.querySelector(`[data-id="${from === id ? to : from}"]`)?.setAttribute("data-hot", "");
    });
  };

  const size = Object.assign({}, ...KEYS.map((k) => ({ [`--fit-${k}w`]: `${flow.layouts[k].W}px`, [`--fit-${k}h`]: `${flow.layouts[k].H}px` })));
  const col = Object.fromEntries(flow.steps.map(({ id, col }) => [id, col]));

  return (
    <div
      ref={root}
      className={s.flow}
      data-state={state}
      data-moved={moved || undefined}
      data-upright={flow.upright || undefined}
      data-sent="1"
      role="img"
      aria-label={flow.label}
      aria-hidden={!active || undefined}
      onAnimationEnd={(e) => {
        if (state === "leave" && e.target === e.currentTarget) onLeft();
      }}
    >
      <div className={s.fit} style={size as CSSProperties}>
        {KEYS.map((key) => (
          <svg key={key} className={s.wires} data-l={key} viewBox={`0 0 ${flow.layouts[key].W} ${flow.layouts[key].H}`} aria-hidden="true">
            {flow.links.map((link, i) => {
              const { d, len } = wire(flow, key, link);
              const line = { d, pathLength: len, "data-len": len };
              return (
                <g key={i} style={{ "--c": col[link.from], "--len": len } as CSSProperties}>
                  <path className={s.base} data-base={i} {...line} />
                  <path className={s.lit} data-lit={i} {...line} />
                  <path className={s.halo} data-glide={i} {...line} />
                  <path className={s.glide} data-glide={i} {...line} />
                </g>
              );
            })}
          </svg>
        ))}

        {flow.steps.map(({ id, kind, name, art, pill, note }) => {
          const box: Record<string, string | number> = { "--c": col[id] };
          for (const k of KEYS) {
            const b = flow.layouts[k].box[id];
            Object.assign(box, { [`--${k}x`]: `${b.x}px`, [`--${k}y`]: `${b.y}px`, [`--${k}w`]: `${b.w}px`, [`--${k}h`]: `${b.h}px` });
          }
          return (
            <span
              key={id}
              className={s.card}
              data-id={id}
              data-kind={kind}
              data-s="ok"
              data-green={GREEN.has(id) ? "1" : undefined}
              style={box as CSSProperties}
              onPointerEnter={(e) => point(e, id)}
              onPointerLeave={(e) => point(e, null)}
            >
              <span className={s.face}>
                {id !== "starter" && <i className={s.port} data-in="" />}
                {id !== last.id && <i className={s.port} data-out="" />}
                <span className={s.art}>{art}</span>
                <span className={s.name}>{name}</span>
                {kind === "dark" && (
                  <span className={s.ok}>
                    <i />
                    <em>OK</em>
                  </span>
                )}
                {/* The product's own five-part run bar. */}
                <span className={s.bar}>
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                {pill && (
                  <span className={s.sent}>
                    <svg viewBox="0 0 24 24">
                      <path d="M20.500 3.500 10.500 13.500M20.500 3.500 14 20.500l-3.500-7-7-3.500z" />
                    </svg>
                    {pill}
                  </span>
                )}
                {note && (
                  <span className={s.note} data-tone={note.tone} data-side={note.side}>
                    <b>{note.title}</b>
                    {note.line}
                  </span>
                )}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * The hero's workflows, one at a time: each builds itself, runs, and hands over to the next; the
 * tabs under them say which is on and how far it has got, and choose one. The tab of the one on
 * stops its line, and starts it again (user, 2026-12-02).
 */
export function HeroFlow() {
  const [{ on, off }, setAt] = useState<{ on: number; off: number | null }>({ on: 0, off: null });
  const [moved, setMoved] = useState(false);
  const [held, setHeld] = useState(false);
  const fills = useRef<(HTMLElement | null)[]>([]);

  const show = useCallback((to: number) => {
    setMoved(true);
    setAt((now) => (now.on === to ? now : { on: to, off: now.on }));
  }, []);

  // The bar of a tab that is not on is empty.
  useEffect(() => {
    fills.current.forEach((f, i) => {
      if (f && i !== on) f.style.scale = "0 1";
    });
  }, [on]);

  return (
    <div className={s.slider} role="group" aria-roledescription="carousel" aria-label={home.hero.flowsLabel}>
      <div className={s.slides}>
        {FLOWS.map((flow, i) => (
          <Workflow
            key={flow.key}
            flow={flow}
            state={i === on ? "show" : i === off ? "leave" : "idle"}
            moved={moved}
            held={held && i === on}
            onDone={() => show((i + 1) % FLOWS.length)}
            onLeft={() => setAt((now) => ({ ...now, off: null }))}
            onProgress={(p) => {
              const f = fills.current[i];
              if (f) f.style.scale = `${n2(p * 100) / 100} 1`;
            }}
          />
        ))}
      </div>
      <div className={s.nav}>
        {FLOWS.map((flow, i) => (
          <button
            key={flow.key}
            type="button"
            className={s.tab}
            aria-pressed={i === on}
            onClick={() => {
              // The one on: its line stops, or goes on again. Another: it comes, its line running.
              if (i === on) setHeld((h) => !h);
              else {
                setHeld(false);
                show(i);
              }
            }}
          >
            <span>
              <em>0{i + 1}</em>
              {flow.tab}
            </span>
            <i>
              <b
                ref={(el) => {
                  fills.current[i] = el;
                }}
              />
            </i>
          </button>
        ))}
      </div>
    </div>
  );
}
