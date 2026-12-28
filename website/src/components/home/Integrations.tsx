"use client";

import { Fragment, useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { gsap, MQ, ScrollTrigger } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";
import { BRANDS, ON_WALL, type Brand } from "./integrationLogos";
import s from "./Integrations.module.scss";

const { integrations: copy } = home;
const vars = (v: Record<string, string | number>) => v as CSSProperties;

// The wall: 15 slots across and 5 down, cut at the panel's sides. The brands stand in the middle
// seven by three, round QuantumDataLytica in the very centre; every other slot is an empty socket.
const COLS = 15;
const ROWS = 5;
const HUB = { r: 2, c: 7 };
const isWall = (r: number, c: number) => r >= 1 && r <= 3 && c >= 4 && c <= 10;

type Cell = { r: number; c: number; d: number; kind: "socket" | "hub" | "brand"; slot: number };
const CELLS: Cell[] = (() => {
  const out: Cell[] = [];
  let slot = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // Rings out from the centre: the order the tiles dock in.
      const d = Math.max(Math.abs(r - HUB.r), Math.abs(c - HUB.c));
      if (r === HUB.r && c === HUB.c) out.push({ r, c, d, kind: "hub", slot: -1 });
      else if (isWall(r, c)) out.push({ r, c, d, kind: "brand", slot: slot++ });
      else out.push({ r, c, d, kind: "socket", slot: -1 });
    }
  }
  return out;
})();

// Light runs in along the grid's lines from all four sides to the centre's four corners, one beam
// arriving every 1.2s (each path every 9.6s). [x, y] where it starts, in slots; its length; its
// direction; and its delay (Integrations.module.scss times the run: `h` paths are 7 slots long, `v`
// paths 2, at one speed). Arrivals at 0.6s, 1.8s, 3.0s… and the centre's glow beats on each.
const BEAMS: { x: number; y: number; len: number; rot: number; k: "h" | "v"; delay: number }[] = (() => {
  const paths = [
    { x: 0, y: 2, len: 7, rot: 0, k: "h" as const },
    { x: 8, y: 0, len: 2, rot: 90, k: "v" as const },
    { x: 15, y: 3, len: 7, rot: 180, k: "h" as const },
    { x: 7, y: 5, len: 2, rot: -90, k: "v" as const },
    { x: 0, y: 3, len: 7, rot: 0, k: "h" as const },
    { x: 7, y: 0, len: 2, rot: 90, k: "v" as const },
    { x: 15, y: 2, len: 7, rot: 180, k: "h" as const },
    { x: 8, y: 5, len: 2, rot: -90, k: "v" as const },
  ];
  // The head reaches the end 2.24s into an `h` run, 0.64s into a `v` run.
  return paths.map((p, i) => ({ ...p, delay: Math.round((0.6 + i * 1.2 - (p.k === "h" ? 2.24 : 0.64)) * 100) / 100 }));
})();

// The mark on a tile: one shared drawing per brand (the sprite below), so a tile changes brand by
// pointing at another.
const faceStyle = (b: Brand) => {
  const light = parseInt(b.bg.slice(1), 16) > 0xe0e0e0;
  return vars({ "--bg": b.bg, "--fg": b.fg, "--glow": light ? b.fg : b.bg, "--k": b.size ?? 1 });
};

// Spaces sit between the word spans: a trailing space inside an inline-block collapses. With
// `sweep`, each word draws its own stretch of one gradient across the line (as in the hero).
const words = (text: string, className: string, sweep?: boolean) => {
  let at = 0;
  return text.split(" ").map((word, i, all) => {
    const style: Record<string, string> = {};
    if (sweep) {
      style["--g0"] = `${Math.round((at / text.length) * 100)}%`;
      style["--g1"] = `${Math.round(((at + word.length) / text.length) * 100)}%`;
    }
    at += word.length + 1;
    return (
      <Fragment key={i}>
        <span className={className} style={style as CSSProperties} data-iw>
          {word}
        </span>
        {i < all.length - 1 ? " " : null}
      </Fragment>
    );
  });
};

/**
 * Integrations (user, 2026-12-28: after the hero, a wall of the tools QuantumDataLytica works with,
 * "in premium way and very attractive effect wise"). A dark glass panel holds a grid of sockets; in
 * its middle the brands stand as their own coloured tiles round a glowing QuantumDataLytica tile.
 * Light runs in along the grid's lines to the centre, which beats as each beam arrives; a glint crosses
 * the tiles every few seconds; now and then a tile turns over to show another tool; a soft light follows the pointer, and a tile under it lifts
 * and shows its name.
 *
 * On the home page's scroll stage (desktop with motion) it is a scene of the hero's story: the
 * story's timeline builds it by scroll (addIntegrationsStory, below: the tiles dock ring by ring out
 * from the centre). Elsewhere it is a section of its own, and its tiles dock as it comes into view.
 */
export function Integrations() {
  const root = useRef<HTMLElement>(null);
  const spot = useRef<HTMLSpanElement>(null);

  // The loops (beams, the centre's beat, turning tiles) run only while the wall is on screen: on the
  // stage, for its stretch of the story (`data-play`); as a section, while in view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia(MQ.reduce);
    const slots = Array.from(el.querySelectorAll<HTMLElement>("[data-slot]"));
    // Which brand each slot shows, which of its two faces is up, and the brands in reserve.
    const shown = slots.map((_, i) => i);
    const flipped = slots.map(() => false);
    const reserve = BRANDS.map((_, i) => i).slice(ON_WALL);
    const recent: number[] = [];

    const turn = () => {
      // (Not one just turned, nor the one under the pointer.)
      const free = slots.map((_, i) => i).filter((i) => !recent.includes(i) && !slots[i].matches(":hover"));
      const k = free[Math.floor(Math.random() * free.length)];
      const next = reserve.shift();
      if (k === undefined || next === undefined) return;
      const slot = slots[k];
      const faces = slot.querySelectorAll<HTMLElement>("[data-face]");
      const down = faces[flipped[k] ? 0 : 1];
      const b = BRANDS[next];
      const st = faceStyle(b) as Record<string, string>;
      Object.entries(st).forEach(([p, v]) => down.style.setProperty(p, v));
      down.querySelector("use")?.setAttribute("href", `#qi-${b.key}`);
      flipped[k] = !flipped[k];
      slot.querySelector("[data-card]")?.toggleAttribute("data-flip", flipped[k]);
      slot.setAttribute("data-name", b.name);
      reserve.push(shown[k]);
      shown[k] = next;
      recent.push(k);
      if (recent.length > 4) recent.shift();
    };

    let inView = false;
    let timer = 0;
    const update = () => {
      const on = inView && !document.hidden && !reduce.matches && el.getAttribute("data-play") !== "0";
      el.toggleAttribute("data-on", on);
      if (on && !timer) timer = window.setInterval(turn, 2600);
      if (!on && timer) {
        window.clearInterval(timer);
        timer = 0;
      }
    };

    // As a section (not on the stage), with motion: the tiles wait, and dock as the wall comes in.
    const arm = !el.hasAttribute("data-live") && !reduce.matches;
    el.toggleAttribute("data-arm", arm);
    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (inView && e.intersectionRatio > 0.2) el.setAttribute("data-in", "");
        update();
      },
      { threshold: [0, 0.2] },
    );
    io.observe(el);
    const mo = new MutationObserver(update);
    mo.observe(el, { attributes: true, attributeFilter: ["data-play"] });
    document.addEventListener("visibilitychange", update);
    reduce.addEventListener("change", update);
    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduce.removeEventListener("change", update);
      window.clearInterval(timer);
      el.removeAttribute("data-on");
      el.removeAttribute("data-arm");
      el.removeAttribute("data-in");
    };
  }, []);

  // The pointer's light: a soft cobalt glow under the sockets (they are glass, so it shows through
  // them and in the lines between), moved by transform only (mouse only).
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = spot.current;
    if (e.pointerType !== "mouse" || !el) return;
    const field = el.parentElement!;
    const box = field.getBoundingClientRect();
    // The field may be scaled (on its way in): back to its own pixels.
    const k = box.width / field.offsetWidth || 1;
    const x = (e.clientX - box.left) / k;
    const y = (e.clientY - box.top) / k;
    if (!xTo.current || !yTo.current) {
      xTo.current = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" });
      yTo.current = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" });
      gsap.set(el, { x, y });
    }
    xTo.current(x);
    yTo.current(y);
    el.setAttribute("data-shown", "");
  };
  const onLeave = () => spot.current?.removeAttribute("data-shown");

  return (
    <section ref={root} className={s.integ} data-integ aria-labelledby="integ-title">
      {/* One drawing per brand, used by every tile that shows it. */}
      <svg className={s.sprite} aria-hidden="true" focusable="false">
        <defs>
          {BRANDS.map((b) => (
            <symbol key={b.key} id={`qi-${b.key}`} viewBox={b.view}>
              <path d={b.d} />
            </symbol>
          ))}
        </defs>
      </svg>

      <div className={s.inner} data-istory>
        <div className={`container ${s.box}`} data-integ-box>
          <div className={s.head}>
            <p className="kicker" data-ikicker>
              {copy.eyebrow}
            </p>
            <h2 id="integ-title" className={s.title}>
              <span className={s.line}>{words(copy.title[0], s.word)}</span>{" "}
              <em className={s.line}>{words(copy.title[1], s.word, true)}</em>
            </h2>
          </div>
          <div className={s.side}>
            <p className={s.body} data-ibody>
              {copy.body}
            </p>
            <div className={s.cta} data-icta>
              <Button href={copy.cta.href} cta={copy.cta.label} ctaLocation="home-integrations">
                {copy.cta.label}
              </Button>
            </div>
          </div>

          <div className={s.panel} data-ipanel onPointerMove={onMove} onPointerLeave={onLeave}>
            <div className={s.field} aria-hidden="true">
              <span ref={spot} className={s.spot} />
              <span className={s.lines} />
              {BEAMS.map((b, i) => (
                <span
                  key={i}
                  className={`${s.beam} ${b.k === "h" ? s.beamH : s.beamV}`}
                  style={vars({ "--x": b.x, "--y": b.y, "--len": b.len, "--rot": `${b.rot}deg`, "--dl": `${b.delay}s` })}
                >
                  <i />
                </span>
              ))}
              <ul className={s.grid}>
                {CELLS.map((cell) => {
                  const pos = vars({ "--r": cell.r + 1, "--c": cell.c + 1, "--d": cell.d });
                  if (cell.kind === "hub")
                    return (
                      <li key="hub" className={`${s.cell} ${s.hubCell}`} style={pos} data-name={copy.hub}>
                        <span className={s.socket} />
                        <span className={s.halo} />
                        <span className={s.hub} data-ihub>
                          <span className={s.hubBeam}>
                            <i />
                          </span>
                          <span className={s.hubFace}>
                            <img src="/brand/chart-mark.svg" alt="" width={128} height={77} />
                          </span>
                        </span>
                      </li>
                    );
                  if (cell.kind === "socket") return <li key={`${cell.r}-${cell.c}`} className={s.cell} style={pos} data-socket><span className={s.socket} /></li>;
                  const b = BRANDS[cell.slot];
                  const back = BRANDS[ON_WALL + (cell.slot % (BRANDS.length - ON_WALL))];
                  return (
                    <li key={b.key} className={`${s.cell} ${s.brandCell}`} style={pos} data-slot data-name={b.name}>
                      <span className={s.socket} />
                      <span className={s.dock} data-itile data-d={cell.d}>
                        <span className={s.lift}>
                          <span className={s.card} data-card>
                            <span className={s.face} style={faceStyle(b)} data-face>
                              <svg viewBox="0 0 24 24">
                                <use href={`#qi-${b.key}`} />
                              </svg>
                            </span>
                            <span className={`${s.face} ${s.back}`} style={faceStyle(back)} data-face>
                              <svg viewBox="0 0 24 24">
                                <use href={`#qi-${back.key}`} />
                              </svg>
                            </span>
                          </span>
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <span className={s.glint} />
            </div>
            {/* The wall, in words. */}
            <ul className="sr-only" aria-label={copy.listLabel}>
              {BRANDS.map((b) => (
                <li key={b.key}>{b.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The wall as a scene of the hero's scroll story (Hero.tsx): added to its timeline at `at`, as the
 * hero leaves. The head comes in as "What you can solve" does (word by word); the panel rises; the
 * centre tile lights; the brands dock ring by ring out from it, each turning down into its socket.
 * A hold to look, then it rises away. Returns where the next scene may start, and a cleanup.
 */
export function addIntegrationsStory(tl: gsap.core.Timeline, scope: HTMLElement, at: number) {
  const el = scope.querySelector<HTMLElement>("[data-integ]");
  const stage = scope.querySelector<HTMLElement>("[data-stage]");
  if (!el || !stage) return { end: at, cleanup: () => {} };
  const q = (sel: string) => el.querySelector<HTMLElement>(sel);
  const box = q("[data-integ-box]");
  el.setAttribute("data-live", "");
  el.setAttribute("data-play", "0");
  el.removeAttribute("data-arm");

  // The block fits the stage under the header with room to spare: its sizes are in --iu, so it is
  // measured at full size and scaled down as far as it must be (again if need be: smaller type can
  // wrap differently).
  const fit = () => {
    if (!box) return;
    const headerH = parseFloat(getComputedStyle(scope).getPropertyValue("--header-h")) || 0;
    const room = stage.clientHeight - headerH - 12 - 48;
    let iu = 1;
    for (let pass = 0; pass < 4; pass++) {
      box.style.setProperty("--iu", `${iu}px`);
      const h = box.offsetHeight;
      if (h <= room) break;
      iu = Math.max(0.55, Math.floor(iu * (room / h) * 1000) / 1000);
    }
  };
  fit();
  ScrollTrigger.addEventListener("refreshInit", fit);

  const tiles = Array.from(el.querySelectorAll<HTMLElement>("[data-itile]"));
  const ring = (t: HTMLElement) => Number(t.dataset.d) || 1;

  tl.set(el, { visibility: "visible" }, at)
    .set(el, { attr: { "data-play": "1" } }, at + 0.15)
    .fromTo(q("[data-ikicker]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, at + 0.04)
    .fromTo(
      Array.from(el.querySelectorAll("[data-iw]")),
      { opacity: 0, yPercent: 50, filter: "blur(10px)" },
      { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.3, stagger: 0.045 },
      at + 0.1,
    )
    .fromTo(q("[data-ibody]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.42)
    .fromTo(q("[data-icta]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.56)
    .fromTo(q("[data-ipanel]"), { opacity: 0, y: 70, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, at + 0.18)
    .fromTo(q("[data-ihub]"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, at + 0.38);
  tiles.forEach((t, i) => {
    // Ring by ring; within a ring, a little apart.
    const start = at + 0.5 + (ring(t) - 1) * 0.13 + ((i * 7) % 5) * 0.012;
    tl.fromTo(
      t,
      { opacity: 0, yPercent: -34, rotationX: 72, scale: 0.72, transformPerspective: 600 },
      { opacity: 1, yPercent: 0, rotationX: 0, scale: 1, duration: 0.38, ease: "power3.out" },
      start,
    );
  });

  // A hold, then the scene rises away.
  const EXIT = at + 1.95;
  tl.fromTo(q("[data-istory]"), { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.35, ease: "power2.in" }, EXIT)
    .set(el, { attr: { "data-play": "0" } }, EXIT + 0.36)
    .set(el, { visibility: "hidden" }, EXIT + 0.36);

  return {
    end: EXIT + 0.25,
    cleanup: () => {
      ScrollTrigger.removeEventListener("refreshInit", fit);
      el.removeAttribute("data-live");
      el.removeAttribute("data-play");
      box?.style.removeProperty("--iu");
    },
  };
}
