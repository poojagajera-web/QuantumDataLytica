"use client";

import { Fragment, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { gsap, keepCssTransforms, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { home } from "@/content/home";
import { HeroFlow } from "./HeroFlow";
import { BENEFIT_CARDS, BENEFIT_POINTS } from "./Benefits";
import { Solution } from "./Solution";
import { Business, BIZ_SLOTS } from "./Business";
import { SolveScene } from "./SolveScenes";
import { Integrations, addIntegrationsStory } from "./Integrations";
import s from "./Hero.module.scss";

// Spaces sit between the word spans: a trailing space inside an inline-block collapses.
// Each word animates on its own, so a gradient can't span the line; with `sweep`, each
// word gets where it starts and ends along the line (`--g0`/`--g1`, by characters), and
// its own gradient picks up exactly that stretch of one gradient across the whole line.
const words = (text: string, offset: number, className: string, data?: boolean, sweep?: boolean) => {
  let at = 0;
  return text.split(" ").map((word, i, all) => {
    const style: Record<string, string | number> = { "--i": offset + i };
    if (sweep) {
      style["--g0"] = `${Math.round((at / text.length) * 100)}%`;
      style["--g1"] = `${Math.round(((at + word.length) / text.length) * 100)}%`;
    }
    at += word.length + 1;
    return (
      <Fragment key={i}>
        <span className={className} style={style as CSSProperties} data-rw={data || undefined}>
          {word}
        </span>
        {i < all.length - 1 ? " " : null}
      </Fragment>
    );
  });
};

const { hero, solve } = home;

// The pointer's light on the solution cards: every card at once, so it spills over the near
// edges of the cards beside the one under it (mouse only). All the boxes are read first,
// then the lights set, so the page lays out once per move.
const glowCards = (e: ReactPointerEvent<HTMLUListElement>) => {
  if (e.pointerType !== "mouse") return;
  const cards = Array.from(e.currentTarget.children as HTMLCollectionOf<HTMLElement>);
  const boxes = cards.map((card) => card.getBoundingClientRect());
  cards.forEach((card, i) => {
    card.style.setProperty("--mx", `${Math.round(e.clientX - boxes[i].left)}px`);
    card.style.setProperty("--my", `${Math.round(e.clientY - boxes[i].top)}px`);
  });
};

// Rounded so the server and the browser agree to the last digit (hydration).
const r4 = (n: number) => Math.round(n * 1e4) / 1e4;
const fmt = (n: number, dec = 0) => n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });

/**
 * One sticky stage: the hero, Integrations, "What you can solve" (01), and 02: four limits and a
 * bill, then solved. The hero is a near-black frame: the promise over whole workflows running one at a time
 * on a dotted canvas (HeroFlow). Scrolling, it leaves; the wall of tools it works with builds and
 * rises away (Integrations); "From everyday data tasks to complex data operations." lights up word by word and the eight solution cards rise into place in a wave,
 * each one's live scene scanned in as it lands (SolveScenes); then 02's
 * dashboard forms, as it is without QuantumDataLytica; the bill opens full screen and comes down;
 * and back on the dashboard the four points are solved one by one. The hero renders on first paint
 * with pure CSS; GSAP runs the workflows and adds the scroll story.
 */
export function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const line1 = hero.titleLine1.split(" ");

  useGSAP(
    () => {
      const story = root.current;
      const stage = story?.querySelector<HTMLElement>("[data-stage]");
      const frame = story?.querySelector<HTMLElement>("[data-frame]");
      if (!story || !stage || !frame) return;
      const q = <T extends Element = HTMLElement>(sel: string) => story.querySelector<T & HTMLElement>(sel);
      const mm = gsap.matchMedia();

      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        // Switch to the sticky stage. Above the fold nothing moves: the hero looks the
        // same in both layouts, so this never flashes.
        story.setAttribute("data-live", "");
        const anchor = q("[data-anchor]");
        const wflow = q("[data-flow]");
        const par = q("[data-flow-par]");
        // 02: the dashboard, its central panel (its figure), and the cells with the four points.
        const sol = q("[data-solution]");
        const win = q("[data-window]");
        const panel = q("[data-panel]");
        const wframe = q("[data-wframe]");
        const wbar = q("[data-wbar]");
        const pnum = q("[data-pnum]");
        const cells = gsap.utils.toArray<HTMLElement>("[data-cell]", story);
        const cards = cells.map((c) => c.querySelector<HTMLElement>("[data-benefit]")!);
        const { bill } = home.connection;
        // The result, full screen: the scene, its clip, the scrim behind it, and the
        // parts that build by scroll; and the dial of 02's central tile, which the scene's
        // own dial grows out of as it opens and closes back onto at the end.
        const biz = q("[data-biz]");
        const bizClip = q("[data-biz-clip]");
        const bizScrim = q("[data-biz-scrim]");
        const bzPart = (n: string) => biz?.querySelector<HTMLElement>(`[data-bz="${n}"]`) ?? null;
        const bzNum = biz?.querySelector<HTMLElement>("[data-bz-num]") ?? null;
        const bzDial = bzPart("dial");
        const bzOrbit = biz?.querySelector<HTMLElement>("[data-bz-orbit]") ?? null;
        const tDial = q("[data-tdial]");
        const bzSrcs = biz ? Array.from(biz.querySelectorAll<HTMLElement>("[data-bzs]")) : [];
        const bzThreads = biz ? Array.from(biz.querySelectorAll<SVGGElement>("[data-bzt]")) : [];
        if (!wflow || !par || !sol || !panel || !cells.length) return;
        // Placed by CSS translate (centred, or pinned by an edge) and moved by GSAP as well.
        keepCssTransforms([...bzSrcs, bzPart("dec"), bzPart("logo")]);
        sol.setAttribute("data-live", "");

        // Where an element sits in the stage, by layout (transforms don't count, so this
        // holds mid-animation): its centre.
        const centreIn = (el: HTMLElement): [number, number] => {
          let x = el.offsetWidth / 2;
          let y = el.offsetHeight / 2;
          for (let n: HTMLElement | null = el; n && n !== stage; n = n.offsetParent as HTMLElement | null) {
            x += n.offsetLeft;
            y += n.offsetTop;
          }
          return [x, y];
        };
        let W = 0;
        let H = 0;
        // The central panel's box in the stage (x, y, w, h): where the result opens from.
        let panelBox: [number, number, number, number] = [0, 0, 0, 0];
        // The scene's dial (its centre) and the tile's (its centre, and its size against the
        // scene's).
        let dialAt: [number, number] = [0, 0];
        let miniAt: [number, number] = [0, 0];
        let miniK = 0.66;
        // On smaller screens CSS scales the scene's dial and benefits round the dial's centre
        // (the orbit); the dial's own moves happen inside that scale, so they are divided by it.
        let bzS = 1;
        // "What you can solve" fits the stage under the header with room to spare: its sizes are
        // in --su, so it is measured at full size and scaled down as far as it must be (again if
        // need be: smaller type can wrap differently).
        const solveBox = q("[data-solve-box]");
        const fitSolve = () => {
          if (!solveBox) return;
          const headerH = parseFloat(getComputedStyle(story).getPropertyValue("--header-h")) || 0;
          const room = stage.clientHeight - headerH - 12 - 48;
          let su = 1;
          for (let pass = 0; pass < 4; pass++) {
            solveBox.style.setProperty("--su", `${su}px`);
            const h = solveBox.offsetHeight;
            if (h <= room) break;
            su = Math.max(0.6, Math.floor(su * (room / h) * 1000) / 1000);
          }
        };
        const measure = () => {
          fitSolve();
          W = stage.clientWidth;
          H = stage.clientHeight;
          // Each card's width, for its scanner; and the dust's canvases.
          wipes.forEach((wp, i) => {
            wp.w = cards[i].offsetWidth;
          });
          sizeDust();
          const [pcx, pcy] = centreIn(panel);
          panelBox = [pcx - panel.offsetWidth / 2, pcy - panel.offsetHeight / 2, panel.offsetWidth, panel.offsetHeight];
          if (bzDial && tDial) {
            dialAt = centreIn(bzDial);
            miniAt = centreIn(tDial);
            miniK = tDial.offsetWidth / (bzDial.offsetWidth || 500);
            bzS = (bzOrbit && parseFloat(getComputedStyle(bzOrbit).scale)) || 1;
          }
        };

        // The workflow fades as one layer when the story starts: keep it one (a 2D transform
        // after the pointer settles would demote it, and the fade would repaint it).
        gsap.set([par, wflow, ...cells], { force3D: true });
        // A setter that writes only when its value changes: render() runs every frame and
        // sets some two hundred values, most of them still at any moment, and every write
        // makes the browser restyle its element.
        const setter = (el: HTMLElement, prop: string, unit?: string) => {
          const set = gsap.quickSetter(el, prop, unit) as (v: number) => void;
          let last = NaN;
          return (v: number) => {
            if (v === last) return;
            last = v;
            set(v);
          };
        };
        // quickSetter has no "scale" shorthand: set both axes.
        const scaler = (el: HTMLElement) => {
          const sx = setter(el, "scaleX");
          const sy = setter(el, "scaleY");
          return (v: number) => {
            sx(v);
            sy(v);
          };
        };
        // What the scroll timeline drives: each card's picture drawing in (0 → 1), the central
        // panel drawing in (its figure, meter, line, emblem), and the result opening,
        // building and closing.
        const drawP = cells.map(() => ({ v: 0 }));
        // Each card being solved (0 → 1); while the cards wait their turn they stand back
        // (dimP), and each comes forward as its turn comes (litP).
        const fixP = cells.map(() => ({ v: 0 }));
        const litP = cells.map(() => ({ v: 0 }));
        const dimP = { v: 0 };
        const dimmed = cells.map(() => -1);
        // Each card's scanner (user, 2026-12-02: the "Using it" card's): the benefit's window
        // over the limit and its inside, the line and its dust, and which way it crosses (from
        // the side next to the dial). Moved on the compositor; the dust is drawn only while a
        // card is being crossed.
        const wipes = cards.map((c) => ({
          cut: c.querySelector<HTMLElement>("[data-cut]"),
          cutIn: c.querySelector<HTMLElement>("[data-cutin]"),
          line: c.querySelector<HTMLElement>("[data-scanner]"),
          dust: c.querySelector<HTMLCanvasElement>("[data-dust]"),
          left: c.dataset.side === "l",
          w: 0,
        }));
        const wipeEls = wipes.flatMap((w) => [w.cut, w.cutIn, w.line]).filter((e): e is HTMLElement => !!e);
        gsap.set(wipeEls, { force3D: true });
        const dustCtx = wipes.map((w) => w.dust?.getContext("2d") ?? null);
        const motes = Array.from({ length: 220 }, () => {
          const g = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
          return { dx: g * 56, y: Math.random(), vy: (Math.random() - 0.5) * 0.0018, r: 0.6 + Math.random() * 1.3, ph: Math.random() * 6.28, fq: 1.5 + Math.random() * 4 };
        });
        const sizeDust = () =>
          wipes.forEach(({ dust }) => {
            if (!dust) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            dust.width = Math.round(dust.clientWidth * dpr);
            dust.height = Math.round(dust.clientHeight * dpr);
          });
        let dustOn = -1;
        let dustRaf = 0;
        const drawDust = (now: number) => {
          dustRaf = requestAnimationFrame(drawDust);
          const c = wipes[dustOn]?.dust;
          const ctx = dustCtx[dustOn];
          if (!c || !ctx) return;
          const cw = c.clientWidth;
          const ch = c.clientHeight;
          ctx.setTransform(c.width / (cw || 1), 0, 0, c.height / (ch || 1), 0, 0);
          ctx.clearRect(0, 0, cw, ch);
          const tt = now / 1000;
          for (const m of motes) {
            m.y = (m.y + m.vy + 1) % 1;
            const fall = Math.max(0, 1 - Math.abs(m.dx) / 90);
            const a = fall * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tt * m.fq + m.ph)));
            ctx.fillStyle = `rgba(178, 250, 176, ${a.toFixed(3)})`;
            ctx.fillRect(cw / 2 + m.dx, m.y * ch, m.r, m.r);
          }
        };
        const setDust = (i: number) => {
          if (i === dustOn) return;
          const was = wipes[dustOn]?.dust;
          const wctx = dustCtx[dustOn];
          if (was && wctx) {
            wctx.setTransform(1, 0, 0, 1, 0, 0);
            wctx.clearRect(0, 0, was.width, was.height);
          }
          dustOn = i;
          cancelAnimationFrame(dustRaf);
          if (i >= 0) dustRaf = requestAnimationFrame(drawDust);
        };
        const panelP = { in: 0 };
        const openP = { v: 0 };
        const sceneP = { v: 0 };
        // (After a hold, it gathers and closes back into the tile.)
        const closeP = { v: 0 };
        const drawn = cells.map(() => -1);
        const fixed = cells.map(() => -1);
        let panelDrawn = "";
        let standing = false;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        // The result: what the scene was last given (set only when it changes).
        const bzAlpha = bizClip ? setter(bizClip, "opacity") : null;
        const bzScrim = bizScrim ? setter(bizScrim, "opacity") : null;
        let bzClipped = -1;
        let bzShown = false;
        let bzOpen = false;
        // Its parts: a setter for each moving property (compositor: transform, opacity), and
        // the last stepped value of each custom property and reading.
        const inOut = gsap.parseEase("power2.inOut");
        const out2 = gsap.parseEase("power2.out");
        const r1 = (n: number) => Math.round(n * 10) / 10;
        const r2 = (n: number) => Math.round(n * 100) / 100;
        const r3 = (n: number) => Math.round(n * 1000) / 1000;
        const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
        const noop = () => {};
        const bzSet = (el: HTMLElement | null, prop: string, unit?: string) => (el ? setter(el, prop, unit) : noop);
        const cutX = wipes.map((w) => bzSet(w.cut, "x", "px"));
        const cutInX = wipes.map((w) => bzSet(w.cutIn, "x", "px"));
        const lineX = wipes.map((w) => bzSet(w.line, "x", "px"));
        const lineA = wipes.map((w) => bzSet(w.line, "opacity"));
        // (An opacity never quite 0: each part is painted once, barely there, before the
        // scene opens, so its first real appearance doesn't stall.)
        const bzFade = (el: HTMLElement | null) => {
          const set = bzSet(el, "opacity");
          return (v: number) => set(Math.max(0.004, r3(v)));
        };
        const bzEl = {
          title: bzPart("title"),
          dec: bzPart("dec"),
          threads: bzPart("threads"),
          gui: bzPart("gui"),
          sweep: bzPart("sweep"),
          halo: bzPart("halo"),
          logo: bzPart("logo"),
          shine: bzPart("shine"),
          read: bzPart("read"),
          label: bzPart("label"),
          lumes: bzPart("lumes"),
        };
        const bzTitleA = bzFade(bzEl.title);
        const bzTitleY = bzSet(bzEl.title, "y", "px");
        const bzDecA = bzFade(bzEl.dec);
        const bzDecY = bzSet(bzEl.dec, "y", "px");
        const bzThrA = bzSet(bzEl.threads, "opacity");
        const bzThrK = bzEl.threads ? scaler(bzEl.threads) : noop;
        const bzDialX = bzSet(bzDial, "x", "px");
        const bzDialY = bzSet(bzDial, "y", "px");
        const bzDialK = bzDial ? scaler(bzDial) : noop;
        const bzGuiR = bzSet(bzEl.gui, "rotation", "deg");
        const bzSweepR = bzSet(bzEl.sweep, "rotation", "deg");
        const bzSweepA = bzFade(bzEl.sweep);
        const bzHaloA = bzFade(bzEl.halo);
        const bzShineX = bzSet(bzEl.shine, "xPercent");
        const bzReadA = bzFade(bzEl.read);
        const bzLabelA = bzSet(bzEl.label, "opacity");
        const bzLogoA = bzFade(bzEl.logo);
        const bzLogoY = bzSet(bzEl.logo, "y", "px");
        const bzLogoK = bzEl.logo ? scaler(bzEl.logo) : noop;
        const bzMark = bzEl.logo?.querySelector<SVGSVGElement>("svg") ?? null;
        const bzSrcX = bzSrcs.map((el) => setter(el, "x", "px"));
        const bzSrcY = bzSrcs.map((el) => setter(el, "y", "px"));
        const bzSrcA = bzSrcs.map((el) => bzFade(el));
        const bzLast = new Map<string, number | boolean>();
        const bzChanged = (key: string, v: number | boolean) => {
          if (bzLast.get(key) === v) return false;
          bzLast.set(key, v);
          return true;
        };
        if (biz) biz.setAttribute("data-live", "");

        const render = () => {
          // The result, closing (0 → 1 by scroll): the pieces round the dial gather to it
          // and fade (the first third); then the scene closes back into the tile, its dial
          // settling onto the tile's own; and at the very end it hands over to the tile.
          const bzGather = clamp01(closeP.v / 0.34);
          const bzShut = inOut(clamp01((closeP.v - 0.26) / 0.62));
          const bzHand = clamp01((closeP.v - 0.8) / 0.2);
          // How far open it stands.
          const bzOv = openP.v * (1 - bzShut);
          // Each card's picture, in 24 steps (each repaints it).
          drawP.forEach((p, i) => {
            const v = Math.round(p.v * 24) / 24;
            if (drawn[i] === v) return;
            drawn[i] = v;
            cards[i].style.setProperty("--in", String(v));
          });
          // Each card being solved: the scanner crosses it, the benefit behind the line and the
          // limit ahead of it (smoothly: on the compositor); its halo and border light turn
          // green with it (in 40 steps). Those still waiting stand back.
          let scanning = -1;
          fixP.forEach((p, i) => {
            const wp = wipes[i];
            const at = wp.left ? wp.w * (1 - p.v) : wp.w * p.v;
            cutX[i](r1(wp.left ? at : at - wp.w));
            cutInX[i](r1(wp.left ? -at : wp.w - at));
            lineX[i](r1(at));
            lineA[i](r3(clamp01(Math.min(p.v, 1 - p.v) * 14)));
            if (p.v > 0.001 && p.v < 0.999) scanning = i;
            const d = Math.round(dimP.v * (1 - litP[i].v) * 30) / 30;
            if (dimmed[i] !== d) {
              dimmed[i] = d;
              cards[i].style.setProperty("--dim", String(d));
            }
            const v = Math.round(p.v * 40) / 40;
            if (fixed[i] === v) return;
            fixed[i] = v;
            cards[i].style.setProperty("--fix", String(v));
            cards[i].toggleAttribute("data-done", v >= 1);
          });
          setDust(scanning);
          // The central panel draws in, with the bill as it is; behind the full-screen scene,
          // out of sight, it (and the window round it) changes to QuantumDataLytica's.
          const pv = Math.round(panelP.in * 80) / 80;
          const paid = openP.v >= 0.995;
          if (panelDrawn !== `${pv}${paid}`) {
            panelDrawn = `${pv}${paid}`;
            panel.style.setProperty("--in", String(pv));
            win?.style.setProperty("--fix", paid ? "1" : "0");
            if (pnum) pnum.textContent = fmt(paid ? bill.after : Math.round((bill.before * pv) / 10) * 10);
          }
          // The border beams turn once the dashboard stands, and rest while it is covered.
          const stand = panelP.in >= 1 && bzOv < 1;
          if (standing !== stand) {
            standing = stand;
            cards.forEach((c) => c.toggleAttribute("data-beam", stand));
          }

          // The result, full screen. Painted (barely there, under the tile) once the
          // tile has drawn in, in the still moment before it opens, so its first real
          // appearance doesn't stall; then it opens from the tile's box to the whole screen,
          // its corners straightening, over the dark story dimming behind, its dial growing
          // out of the tile's; then it builds, by scroll; and at the end it closes back.
          if (biz && bizClip) {
            const o = openP.v;
            const show = panelP.in >= 1 || o > 0;
            if (bzShown !== show) {
              bzShown = show;
              biz.toggleAttribute("data-shown", show);
            }
            const open = bzOv > 0.6;
            if (bzOpen !== open) {
              bzOpen = open;
              biz.toggleAttribute("data-open", open);
            }
            const oq = Math.round(bzOv * 400) / 400;
            if (bzClipped !== oq) {
              bzClipped = oq;
              const [px, py, pw, ph] = panelBox;
              const u = 1 - oq;
              bizClip.style.clipPath = `inset(${r4(py * u)}px ${r4((W - px - pw) * u)}px ${r4((H - py - ph) * u)}px ${r4(px * u)}px round ${r4(26 * u)}px)`;
            }
            bzAlpha?.(show ? Math.max(0.004, r3(Math.min(1, o * 4) * (1 - bzHand))) : 0);
            bzScrim?.(r3(0.62 * bzOv));

            // The dial: at the tile's dial while the scene is shut, at its own place open.
            const tm = Math.max(1 - o, bzShut);
            bzDialX(r1(((miniAt[0] - dialAt[0]) / bzS) * tm));
            bzDialY(r1(((miniAt[1] - dialAt[1]) / bzS) * tm));
            bzDialK(r4(lerp(1, miniK / bzS, tm)));

            // The build. (Everything round the dial gathers to it and fades as it closes:
            // keep.)
            const sv = sceneP.v;
            const seg = (a: number, b: number) => clamp01((sv - a) / (b - a));
            const keep = 1 - bzGather;
            const ti = out2(seg(0, 0.1));
            bzTitleA(r3(ti * keep));
            bzTitleY(r1((1 - ti) * 18 + bzGather * 46));
            // The engraving turns a little (two of its own repeats: it ends as it began); one
            // sweep of light crosses the steel as the mark comes up.
            bzGuiR(r2(-30 * (1 - out2(seg(0.1, 0.4)))));
            const sw = seg(0.17, 0.4);
            bzSweepR(r1(lerp(-150, 220, inOut(sw))));
            bzSweepA(r3(Math.sin(Math.PI * sw)));
            // The figure, as on the tile, gives way to the mark: it builds, large, in the middle
            // of the dial, holds, and rises to twelve as the figure comes back.
            bzReadA(r3(Math.max(1 - seg(0.1, 0.16), seg(0.39, 0.46))));
            bzLabelA(r3(clamp01(o * 1.6 - 0.6) * keep));
            const mb = seg(0.165, 0.29);
            const mu = inOut(seg(0.33, 0.45));
            bzLogoA(r3(clamp01(mb * 4)));
            bzLogoY(r1(119 * (1 - mu)));
            bzLogoK(r4(lerp(2.7, 1, mu)));
            const mq = Math.round(mb * 40) / 40;
            if (bzMark && bzChanged("mark", mq)) bzMark.style.setProperty("--b", String(mq));
            // The bill runs down, its arc with it, from red to green.
            const fx = Math.round(inOut(seg(0.44, 0.63)) * 80) / 80;
            if (bzDial && bzChanged("fix", fx)) {
              bzDial.style.setProperty("--fix", String(fx));
              if (bzNum) bzNum.textContent = fmt(Math.round(lerp(bill.before, bill.after, fx) / 10) * 10);
            }
            // The four points: in from outside, as limits; then, once the bill is down, a thread
            // runs out from the dial to each in turn and solves it, its plot turning green.
            let lit = 0;
            BIZ_SLOTS.forEach(([sx, sy], i) => {
              const pin = out2(seg(0.02 + i * 0.025, 0.13 + i * 0.025));
              const a0 = 0.64 + i * 0.065;
              const tv = seg(a0, a0 + 0.075);
              const on = tv >= 0.98;
              const side = sx < 0 ? -1 : 1;
              bzSrcX[i](r1(side * (1 - pin) * 64 - sx * 0.3 * bzGather));
              bzSrcY[i](r1(-sy * 0.3 * bzGather));
              bzSrcA[i](r3(pin * keep));
              const ts = Math.round(tv * 30) / 30;
              if (bzChanged(`t${i}`, ts)) {
                bzThreads[i]?.style.setProperty("--t", String(ts));
                bzThreads[i]?.toggleAttribute("data-on", ts > 0);
              }
              if (bzChanged(`on${i}`, on)) bzSrcs[i]?.toggleAttribute("data-on", on);
              if (ts > 0.15) lit += 1;
            });
            if (bzEl.lumes && bzChanged("lumes", lit)) bzEl.lumes.style.setProperty("--lumes", String(lit));
            bzThrA(r3(keep));
            bzThrK(r4(1 - 0.16 * bzGather));
            // All four: the dial lights up (its halo comes up and settles), one glint crosses
            // the mark; then the result in words.
            bzHaloA(r3(seg(0.87, 0.92) * (1 - 0.38 * seg(0.93, 1)) * keep));
            const shv = seg(0.86, 0.97);
            const shine = shv > 0 && shv < 1;
            if (bzEl.logo && bzChanged("shine", shine)) bzEl.logo.toggleAttribute("data-shine", shine);
            bzShineX(r1(lerp(-110, 165, shv)));
            const dv = out2(seg(0.9, 0.98));
            bzDecA(r3(dv * keep));
            bzDecY(r1((1 - dv) * 26 - bzGather * 40));
          }
        };

        measure();
        render();
        const onRefreshInit = () => measure();
        const onRefresh = () => render();
        ScrollTrigger.addEventListener("refreshInit", onRefreshInit);
        ScrollTrigger.addEventListener("refresh", onRefresh);

        // ---- The scroll story ----
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: render,
          scrollTrigger: {
            trigger: story,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: () => {
              // Once the dashboard is complete, its live dot breathes.
              sol.toggleAttribute("data-done", tl.time() > tl.labels.done);
            },
            // A link to #solve lands where the solution cards have all come in.
            onRefresh: (self) => {
              if (anchor) anchor.style.top = `${(tl.labels.reality / tl.duration()) * (self.end - self.start)}px`;
            },
          },
        });

        // 1. The hero's copy and light sink away. Explicit start values: several of these
        // fade in with CSS, and GSAP must not record a mid-fade value as the start. (No
        // blur on this or other full-screen layers: a moving filter that large drops
        // frames.)
        tl.fromTo(q("[data-copy]"), { y: 0, opacity: 1, scale: 1 }, { y: -150, opacity: 0, scale: 0.97, duration: 0.4 }, 0)
          .fromTo(q("[data-aurora]"), { yPercent: 0, opacity: 1 }, { yPercent: 16, opacity: 0, duration: 0.6 }, 0.1)
          // The workflow drifts up after the copy.
          .fromTo(wflow, { y: 0, opacity: 1 }, { y: -80, opacity: 0, duration: 0.42, ease: "power1.in" }, 0.04)
          // (The dot grid under the frame shows through as it goes, and stays to the end.)
          .fromTo(frame, { opacity: 1 }, { opacity: 0, duration: 0.4 }, 0.3);

        // 1b. Integrations (user, 2026-12-28: "after hero section"): as the hero leaves, the wall of
        // tools comes in, its tiles docking ring by ring round the centre; a hold, and it rises away
        // (Integrations.tsx). Everything after it keeps its pace, from where it ends.
        const integ = addIntegrationsStory(tl, story, 0.4);

        // 2. "What you can solve" (user, 2026-12-24; made "best of the best" the same day): its
        // headline lights up word by word, the line and the button come in beside it, and the
        // eight cards rise in a wave from the top left corner (one diagonal at a time), each one's
        // scene wiped in behind a scan line as the card lands. The scenes loop only while the
        // section shows (data-play; SolveScenes.module.scss). Shown (and clickable) only for its
        // stretch of the scroll.
        const REALITY = integ.end;
        const solveEl = q("[data-solve]");
        const floor = q("[data-floor]");
        const scards = gsap.utils.toArray<HTMLElement>("[data-scard]", story);
        const CARDS = REALITY + 0.55;
        const WAVE = 0.11;
        let wiped = CARDS;
        solveEl?.setAttribute("data-play", "0");
        tl.set(solveEl, { visibility: "visible" }, REALITY)
          .set(solveEl, { attr: { "data-play": "1" } }, REALITY + 0.2)
          .fromTo(floor, { opacity: 0 }, { opacity: 1, duration: 0.6 }, REALITY)
          .fromTo(q("[data-rkicker]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.2 }, REALITY + 0.04)
          .fromTo(
            gsap.utils.toArray("[data-rw]", story),
            { opacity: 0, yPercent: 50, filter: "blur(10px)" },
            { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.3, stagger: 0.045 },
            REALITY + 0.1,
          )
          .fromTo(q("[data-rbody]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25 }, REALITY + 0.42)
          .fromTo(q("[data-scta]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, REALITY + 0.56);
        scards.forEach((card, i) => {
          const t = CARDS + ((i % 4) + Math.floor(i / 4)) * WAVE;
          tl.fromTo(card, { opacity: 0, y: 46, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" }, t);
          const scene = card.querySelector("[data-scene]");
          if (scene) tl.fromTo(scene, { "--boot": 0 }, { "--boot": 1, duration: 0.5, ease: "power2.inOut" }, t + 0.14);
          wiped = Math.max(wiped, t + 0.64);
        });
        tl.addLabel("reality", wiped + 0.2);

        // 3. Without QuantumDataLytica. After a hold to read the cards, they leave; the window
        // forms, the central panel rises in it, and the four limits settle into their cells one
        // after another, in red, their pictures drawing in. (DASH is where it was when "The
        // reality" stood here, headline and takeaway: the rest of the story keeps its pace.)
        const DASH = REALITY + 1.25 + 1.2;
        const sq = <T extends Element = HTMLElement>(sel: string) => sol.querySelector<T & HTMLElement>(sel);
        tl.fromTo(q("[data-rstory]"), { opacity: 1, y: 0 }, { opacity: 0, y: -40, duration: 0.35, ease: "power2.in" }, DASH).to(
          floor,
          { opacity: 0, duration: 0.5 },
          DASH,
        );
        tl.set(solveEl, { visibility: "hidden", attr: { "data-play": "0" } }, DASH + 0.36);
        tl.set(sol, { visibility: "visible" }, DASH + 0.2)
          .fromTo(wframe, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, DASH + 0.28)
          .fromTo(wbar, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, DASH + 0.45)
          .fromTo(panel, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, DASH + 0.36);
        cells.forEach((cell, i) => {
          const t = DASH + 0.5 + i * 0.13;
          tl.fromTo(cell, { opacity: 0, y: 54, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }, t).fromTo(
            drawP[i],
            { v: 0 },
            { v: 1, duration: 0.7, ease: "power1.inOut" },
            t + 0.12,
          );
        });

        // 4. The bill counts up on the central dial, and the copy comes in above the window.
        const COMPLETE = DASH + 1.2;
        tl.fromTo(panelP, { in: 0 }, { in: 1, duration: 0.8, ease: "power1.inOut" }, COMPLETE)
          .fromTo(sq("[data-wkicker]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, COMPLETE + 0.15)
          .fromTo(sq("[data-wtitle]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, COMPLETE + 0.22)
          .fromTo(sq("[data-wbody]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3 }, COMPLETE + 0.4)
          .fromTo(sq("[data-wclosing]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, COMPLETE + 0.55);

        // 5. The bill, full screen. After a moment on the dashboard, the central tile opens to
        // fill the screen as the dark story dims behind it (the lights come on), its dial growing
        // into the scene's instrument with the bill still on it. The four limits come in; the
        // mark comes up in the middle of the dial and rises to twelve; the bill runs down; then
        // a thread runs out to each point and solves it. A hold; then it all gathers and closes
        // back into the tile, the dial settling onto the tile's own.
        const OPEN = COMPLETE + 1.25;
        const BUILD = 3.4;
        const CLOSE = OPEN + 0.2 + BUILD + 0.5;
        tl.fromTo(openP, { v: 0 }, { v: 1, duration: 0.75, ease: "power2.inOut" }, OPEN)
          .fromTo(sceneP, { v: 0 }, { v: 1, duration: BUILD }, OPEN + 0.2)
          .fromTo(closeP, { v: 0 }, { v: 1, duration: 0.9 }, CLOSE);

        // 6. With QuantumDataLytica. Back on the dashboard, the new bill in the middle: the copy
        // changes over and the four points stand back; then the scroll solves them one at a
        // time, each with room of its own (user, 2026-12-02): it comes forward, a band of light
        // crosses it from the dial's side as it turns green, and it settles before the next.
        // A hold, and the stage lets go.
        const SOLVE = CLOSE + 0.95;
        tl.fromTo(sq("[data-copywas]"), { opacity: 1, y: 0 }, { opacity: 0, y: -18, duration: 0.28, ease: "power1.in" }, SOLVE)
          .fromTo(sq("[data-skicker]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, SOLVE + 0.28)
          .fromTo(sq("[data-stitle]"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, SOLVE + 0.32)
          .fromTo(sq("[data-sbody]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3 }, SOLVE + 0.46)
          .fromTo(sq("[data-sclosing]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, SOLVE + 0.58);
        const EACH = 0.85;
        const FIRST = SOLVE + 0.55;
        tl.fromTo(dimP, { v: 0 }, { v: 1, duration: 0.35, ease: "sine.inOut" }, SOLVE + 0.2);
        fixP.forEach((p, i) => {
          const t = FIRST + i * EACH;
          tl.fromTo(litP[i], { v: 0 }, { v: 1, duration: 0.3, ease: "sine.inOut" }, t - 0.15)
            .fromTo(p, { v: 0 }, { v: 1, duration: 0.62, ease: "sine.inOut" }, t)
            .fromTo(cells[i], { scale: 1 }, { scale: 1.025, duration: 0.3, ease: "sine.inOut", immediateRender: false }, t)
            .to(cells[i], { scale: 1, duration: 0.35, ease: "sine.inOut" }, t + 0.4);
        });
        const DONE = FIRST + (fixP.length - 1) * EACH + 0.72;
        tl.addLabel("done", DONE).to({}, { duration: 0.7 }, DONE);

        // Pointer depth: the workflow drifts a little against the cursor; a soft spotlight
        // follows it.
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const spot = q("[data-spot]");
        const parX = gsap.quickTo(par, "x", { duration: 1.8, ease: "power3.out" });
        const parY = gsap.quickTo(par, "y", { duration: 1.8, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const px = e.clientX / window.innerWidth - 0.5;
          const py = e.clientY / window.innerHeight - 0.5;
          parX(px * -14);
          parY(py * -8);
          // Set on the spotlight itself, not the frame, so the frame's children never restyle.
          spot?.style.setProperty("--sx", `${(px + 0.5) * 100}%`);
          spot?.style.setProperty("--sy", `${(py + 0.5) * 100}%`);
        };
        if (fine) stage.addEventListener("pointermove", move);

        return () => {
          stage.removeEventListener("pointermove", move);
          ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
          ScrollTrigger.removeEventListener("refresh", onRefresh);
          // quickSetter's inline styles outlive the matchMedia revert.
          gsap.set([par, wflow, ...cells], { clearProps: "transform,opacity" });
          cards.forEach((c) => {
            c.removeAttribute("data-beam");
            c.removeAttribute("data-done");
            c.style.removeProperty("--in");
            c.style.removeProperty("--fix");
            c.style.removeProperty("--dim");
          });
          setDust(-1);
          gsap.set(wipeEls, { clearProps: "transform,opacity" });
          panel.style.removeProperty("--in");
          win?.style.removeProperty("--fix");
          if (pnum) pnum.textContent = fmt(bill.after);
          sol.removeAttribute("data-live");
          sol.removeAttribute("data-done");
          if (biz) {
            biz.removeAttribute("data-live");
            biz.removeAttribute("data-shown");
            biz.removeAttribute("data-open");
          }
          bizClip?.style.removeProperty("clip-path");
          gsap.set([bizClip, bizScrim].filter(Boolean), { clearProps: "opacity" });
          gsap.set([bzDial, ...bzSrcs, ...Object.values(bzEl)].filter(Boolean), { clearProps: "transform,opacity" });
          bzThreads.forEach((g) => {
            g.style.removeProperty("--t");
            g.removeAttribute("data-on");
          });
          bzSrcs.forEach((el) => el.removeAttribute("data-on"));
          bzDial?.style.removeProperty("--fix");
          bzMark?.style.removeProperty("--b");
          bzEl.lumes?.style.removeProperty("--lumes");
          bzEl.logo?.removeAttribute("data-shine");
          if (bzNum) bzNum.textContent = fmt(bill.after);
          story.removeAttribute("data-live");
          anchor?.style.removeProperty("top");
          solveBox?.style.removeProperty("--su");
          solveEl?.removeAttribute("data-play");
          integ.cleanup();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={s.story} data-header="dark">
      <span id="solve" className={s.anchor} data-anchor />

      <div className={s.stage} data-stage>
        {/* A fine dot grid on black: the ground of the story once the hero's light has gone
            (live only). */}
        <span className={s.dots} data-dots aria-hidden="true" />
        {/* Blue light left on the floor once the haze sets. */}
        <span className={s.floor} data-floor aria-hidden="true" />

        <section id="top" className={s.hero} aria-labelledby="hero-title">
          <div className={s.frame} data-frame>
            {/* Deep cobalt haze washing in from the edges (the "Aura" reference). */}
            <div className={s.aurora} data-aurora aria-hidden="true">
              <i className={s.g1} />
              <i className={s.g2} />
              <i className={s.g3} />
              <i className={s.g4} />
            </div>
            {/* The canvas the workflow stands on: a fine dot grid. */}
            <div className={s.canvas} aria-hidden="true" />
            <div className={s.grain} aria-hidden="true" />
            <div className={s.spot} data-spot aria-hidden="true" />

            <div className={`container ${s.copy}`} data-copy>
              <h1 id="hero-title" className={s.title}>
                <span className={s.line}>{words(hero.titleLine1, 0, s.word)}</span>{" "}
                {/* Line two, the emphasis: larger, in the cobalt gradient. */}
                <span className={`${s.line} ${s.accent}`}>
                  <span className={s.sel}>{words(hero.titleLine2, line1.length, s.word, false, true)}</span>
                </span>
              </h1>
              {/* What it does, in four points: one capsule under the title, at the size of the
                  section eyebrows (user, 2026-12-04). */}
              <ul className={s.tags}>
                {hero.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              {/* The right-hand column on desktop: the line and the buttons. */}
              <div className={s.side}>
                <p className={s.body}>{hero.body}</p>
                <div className={s.actions}>
                  {/* The site's one button theme (user, 2026-12-14), for both actions. */}
                  <Button href="/request-demo/" cta="Book a demo" ctaLocation="hero">
                    Book a demo
                  </Button>
                  <Button href={hero.explore.href} cta={hero.explore.label} ctaLocation="hero">
                    {hero.explore.label}
                  </Button>
                </div>
              </div>
            </div>

            {/* Under it, one real workflow, whole and running. */}
            <div className={s.flow} data-flow>
              <div className={s.flowPar} data-flow-par>
                <HeroFlow />
              </div>
            </div>
          </div>
        </section>

        {/* Integrations (user, 2026-12-28): the tools it works with, after the hero. Live, a scene of
            the story; without JS or motion, a section of its own. */}
        <Integrations />

        {/* 01: What you can solve. Live, it stands in the middle of the stage and builds by scroll,
            the title on the left and the line and button on the right, as in the hero; without JS
            or motion, a section of its own, centred. */}
        <section className={s.reality} data-solve aria-labelledby="solve-title">
          <div className={s.rstory} data-rstory>
            <div className={`container ${s.solve}`} data-solve-box>
              <div className={s.rhead}>
                <p className="kicker" data-rkicker>
                  {solve.eyebrow}
                </p>
                <h2 id="solve-title" className={s.rtitle}>
                  <span className={s.rline}>{words(solve.title[0], 0, s.rword, true)}</span>{" "}
                  <em className={s.rline}>{words(solve.title[1], 0, s.rword, true, true)}</em>
                </h2>
              </div>
              <div className={s.rside}>
                <p className={s.rbody} data-rbody>
                  {solve.body}
                </p>
                <div className={s.scta} data-scta>
                  <Button href={solve.cta.href} cta={solve.cta.label} ctaLocation="home-solve">
                    {solve.cta.label}
                  </Button>
                </div>
              </div>

              {/* Each card: the job shown at work in a small live scene, then its name and line, and one
                  real example of it (user, 2026-12-24). */}
              <ul className={s.sgrid} onPointerMove={glowCards}>
                {solve.cards.map((card, i) => (
                  <li key={card.key} className={s.scard} data-scard>
                    <div className={s.scene} data-scene>
                      <div className={s.sceneIn}>
                        <SolveScene k={card.key} />
                      </div>
                      <span className={s.scan} aria-hidden="true" />
                    </div>
                    <div className={s.stext}>
                      <h3 className={s.sname}>{card.title}</h3>
                      <span className={s.snum} aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className={s.sline}>{card.line}</p>
                      <p className={s.sexample}>
                        <span className={s.sexLabel}>
                          {solve.exampleLabel}
                          <span className="sr-only">: </span>
                        </span>
                        {card.example}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Solution cards={BENEFIT_CARDS} />

        <Business points={BENEFIT_POINTS} />
      </div>
    </div>
  );
}
