"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";
import { home } from "@/content/home";
import s from "./OneView.module.scss";

// The section is composed on a 1920 × 945 design frame (the user's screen), centred in
// the sticky stage and scaled to fit it (CSS: --px). Every position below is in design px.
const FRAME = { w: 1920, h: 945 };
// The window the two screens join into, before it opens out to the whole stage.
const WIN = { x: 440, y: 346, w: 1040, h: 520 };
// At the start the two halves stand apart: this far out to each side, the left one this
// much lower and the right one this much higher, and a little further while the section
// scrolls in (a slow parallax).
const GAP = 32;
const LIFT = 56;
const DRIFT = { left: 96, right: 36 };
const RADIUS = 28;

// The foreground chips (the reference's flowers): node index, place, turn, and the way
// each drifts as the view opens.
// They overlap the outer corners of the two screens, in front of them.
const CHIPS: {
  node: number;
  x: number;
  y: number;
  r: number;
  dx: number;
  dy: number;
}[] = [
  { node: 0, x: 312, y: 806, r: -5, dx: -190, dy: 60 },
  { node: 2, x: 366, y: 866, r: 3, dx: -150, dy: 100 },
  { node: 4, x: 1446, y: 250, r: 4, dx: 190, dy: -90 },
  { node: 6, x: 1494, y: 314, r: -3, dx: 210, dy: -40 },
];

const ICONS: IconName[] = ["target", "repeat", "coin", "spark", "chart", "sheet", "users", "gauge"];

// Rails: four areas each side of the screen (home.oneView.nodes order), joined to it.
const RAIL = { y: 462, h: 84, gap: 18, left: 96, right: 1536, w: 288 };
const PANEL = { x: 480, y: 412, w: 960, h: 490 };
const cardY = (i: number) => RAIL.y + (i % 4) * (RAIL.h + RAIL.gap) + RAIL.h / 2;

// Small trends for the area cards (viewBox 0 0 64 24).
const SPARKS = [
  "M0 18 L9 15 L18 17 L27 11 L36 13 L45 8 L54 10 L64 4",
  "M0 14 L9 16 L18 12 L27 13 L36 9 L45 11 L54 7 L64 8",
  "M0 19 L9 17 L18 18 L27 13 L36 14 L45 10 L54 9 L64 5",
  "M0 12 L9 15 L18 11 L27 14 L36 10 L45 12 L54 8 L64 7",
  "M0 17 L9 18 L18 14 L27 15 L36 11 L45 12 L54 7 L64 6",
  "M0 15 L9 13 L18 16 L27 12 L36 13 L45 9 L54 11 L64 6",
  "M0 18 L9 16 L18 16 L27 12 L36 12 L45 9 L54 8 L64 5",
  "M0 20 L9 17 L18 15 L27 15 L36 11 L45 9 L54 8 L64 3",
];

// ---------- The chart on the screen (viewBox 0 0 912 140) ----------
type Pt = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;

// A smooth curve through every point (Catmull-Rom, as cubic Béziers).
function spline(pts: Pt[]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    d += ` C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

// One line through the whole business; it crosses the seam (x 456) mid-climb.
const NOW: Pt[] = [
  [0, 104],
  [76, 98],
  [152, 108],
  [228, 86],
  [304, 92],
  [380, 72],
  [456, 78],
  [532, 60],
  [608, 66],
  [684, 46],
  [760, 50],
  [836, 30],
  [904, 22],
];
const PREV: Pt[] = [
  [0, 118],
  [152, 114],
  [304, 108],
  [456, 102],
  [608, 94],
  [760, 88],
  [904, 80],
];
const LINE = spline(NOW);
const PREV_LINE = spline(PREV);
const AREA = `${LINE} L904 140 L0 140 Z`;

/** The product screen: one dashboard, drawn once per copy (the two halves and the scene). */
function Screen({ glint = false }: { glint?: boolean }) {
  const sc = home.oneView.screen;
  return (
    <div className={s.panel}>
      <div className={s.bar}>
        <span className={s.barSide}>
          <span className={s.appIcon}>
            <Icon name="merge" strokeWidth={1.9} />
          </span>
          <b className={s.appName}>{sc.title}</b>
          <span className={s.slash}>/</span>
          <span className={s.scope}>
            {sc.scope}
            <svg viewBox="0 0 10 6">
              <path d="M1 1l4 4 4-4" />
            </svg>
          </span>
        </span>
        <span className={s.barSide}>
          <span className={s.tag}>{sc.period}</span>
          <span className={s.status}>
            <i />
            {sc.status}
          </span>
        </span>
      </div>

      <ul className={s.kpis}>
        {sc.kpis.map((k) => (
          <li key={k.label} className={s.kpi}>
            <span className={s.kpiLabel}>{k.label}</span>
            <b className={s.kpiValue}>{k.value}</b>
            <span className={s.kpiNote}>{k.note}</span>
          </li>
        ))}
      </ul>

      <div className={s.chartBox}>
        <p className={s.chartTitle}>
          {sc.chart}
          <span>
            <i className={s.keyNow} /> This quarter <i className={s.keyPrev} /> Last quarter
          </span>
        </p>
        <svg className={s.chart} viewBox="0 0 912 140" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ov-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "#ffffff" }} stopOpacity="0.12" />
              <stop offset="1" style={{ stopColor: "#ffffff" }} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ov-line" x1="0" y1="0" x2="912" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" style={{ stopColor: "#c3c9d3" }} />
              <stop offset="1" style={{ stopColor: "#ffffff" }} />
            </linearGradient>
          </defs>
          {[20, 60, 100].map((y) => (
            <path key={y} className={s.grid} d={`M0 ${y}H912`} />
          ))}
          <path className={s.base} d="M0 139.5H912" />
          <path className={s.prev} d={PREV_LINE} />
          <path className={s.area} d={AREA} />
          <path className={s.line} d={LINE} />
          {glint && <path className={s.glint} d={LINE} pathLength={1} data-glint />}
          <circle className={s.nowHalo} cx="904" cy="22" r="9" />
          <circle className={s.nowDot} cx="904" cy="22" r="3.6" />
        </svg>
        <div className={s.weeks}>
          {sc.weeks.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>

      <div className={s.lower}>
        <div>
          <p className={s.lowerTitle}>{sc.branchesTitle}</p>
          <ul className={s.branches}>
            {sc.branches.map((b) => (
              <li key={b.name}>
                <span>{b.name}</span>
                <span className={s.track}>
                  <i style={{ width: `${Math.round(b.share * 100)}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={s.lowerTitle}>{sc.nextTitle}</p>
          <ul className={s.next}>
            {sc.next.map((n, i) => (
              <li key={n}>
                <span className={s.nextNum}>{String(i + 1).padStart(2, "0")}</span>
                {n}
                <Icon name="arrowDown" strokeWidth={1.8} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** The picture the windows look onto: the cobalt sky and, centred on it, the screen. */
// The scene's copy (with children) also carries the glint that runs along the joined line.
function Picture({ children }: { children?: ReactNode }) {
  return (
    <>
      <div className={s.sky} />
      <div className={s.board}>
        <Screen glint={Boolean(children)} />
        {children}
      </div>
    </>
  );
}

/**
 * "One view". Two product screens stand apart like two photographs, one a little lower
 * than the other, each a half of the same dashboard. As the section scrolls they slide
 * together until the line across the dashboard joins up and they read as one picture;
 * then that picture opens out to fill the whole screen, revealing the eight areas of the
 * business wired into it and, last, the three outcomes beside the title.
 *
 * Everything is drawn at its final size. The halves are windows onto copies of the same
 * picture (each moves with its window); once they meet, the scene behind them takes over
 * (pixel for pixel the same) and its clip-path opens to the edges of the stage. Nothing
 * scales, so type stays crisp.
 *
 * Without JS, or with reduced motion, the opened view shows as a still. JS (desktop,
 * motion) sets data-live: the section grows to 260vh with a sticky stage, and one
 * scrubbed timeline runs from the moment the section enters to the moment it unpins.
 */
export function OneView() {
  const root = useRef<HTMLElement>(null);
  const { oneView } = home;

  useGSAP(
    () => {
      const el = root.current;
      const stage = el?.querySelector<HTMLElement>("[data-stage]");
      const scene = el?.querySelector<HTMLElement>("[data-scene]");
      if (!el || !stage || !scene) return;

      const mm = gsap.matchMedia();
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        el.setAttribute("data-live", "");
        const q = (sel: string) => gsap.utils.toArray<HTMLElement>(sel, el);
        const [left, right] = q("[data-half]");
        const chips = q("[data-chip]");
        const edges = q("[data-edge]");
        const cards = q("[data-card]");
        const links = q("[data-link]");
        const ports = q("[data-port]");
        const outcomes = q("[data-outcome]");
        const lits = q("[data-lit]");
        const glint = el.querySelector("[data-glint]");

        // The design frame's scale and the window's place on the stage, in px.
        const k = () => Math.min(stage.clientWidth / FRAME.w, stage.clientHeight / FRAME.h);
        const frame = () => {
          const kk = k();
          const sw = stage.clientWidth;
          const sh = stage.clientHeight;
          const x = (sw - FRAME.w * kk) / 2 + WIN.x * kk;
          const y = (sh - FRAME.h * kk) / 2 + WIN.y * kk;
          return { kk, sw, sh, x, y, w: WIN.w * kk, h: WIN.h * kk };
        };

        // 0: the scene is clipped to the joined window; 1: it fills the stage.
        // The frame is measured on refresh only (no layout reads while scrolling), and the
        // clip is written only when it changes.
        const open = { v: 0 };
        let f = frame();
        let last = "";
        const render = () => {
          const e = 1 - open.v;
          const t = f.y * e;
          const l = f.x * e;
          const b = (f.sh - f.y - f.h) * e;
          const r = (f.sw - f.x - f.w) * e;
          const clip = `inset(${t.toFixed(1)}px ${r.toFixed(1)}px ${b.toFixed(1)}px ${l.toFixed(1)}px round ${(RADIUS * f.kk * e).toFixed(1)}px)`;
          if (clip !== last) scene.style.clipPath = last = clip;
        };

        // One unit of the timeline is 100vh of scroll: 0–1 the section rises into view,
        // 1–2.6 the stage is pinned.
        const tl = gsap.timeline({
          // 2D transforms: the small pieces repaint instead of each taking a GPU layer
          // (and forcing overlap layers on everything above them). Only the halves,
          // which travel furthest, keep a layer (will-change in CSS).
          defaults: { ease: "none", force3D: false },
          onUpdate: render,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.8,
            invalidateOnRefresh: true,
            onRefresh: () => {
              f = frame();
              render();
            },
          },
        });

        const px = (n: number) => () => n * k();
        const R = () => `${RADIUS * k()}px`;

        // 0. Scrolling in: the halves settle into their staggered places at their own pace.
        tl.fromTo(left, { x: px(-GAP), y: px(LIFT + DRIFT.left) }, { x: px(-GAP), y: px(LIFT), duration: 1 }, 0).fromTo(
          right,
          { x: px(GAP), y: px(-LIFT + DRIFT.right) },
          { x: px(GAP), y: px(-LIFT), duration: 1 },
          0,
        );
        chips.forEach((chip, i) => {
          tl.fromTo(chip, { y: px(i < 2 ? 150 : 60), opacity: 1 }, { y: 0, opacity: 1, duration: 1 }, 0);
        });

        // 1. The halves slide together; their inner corners square off as they meet and
        // the line across the dashboard joins up.
        const MERGE = 1.06;
        const MERGED = 1.48;
        tl.to([left, right], { x: 0, y: 0, duration: MERGED - MERGE, ease: "power3.inOut" }, MERGE)
          .fromTo(
            left,
            { borderRadius: () => `${R()} ${R()} ${R()} ${R()}` },
            { borderRadius: () => `${R()} 0px 0px ${R()}`, duration: 0.12 },
            MERGED - 0.12,
          )
          .fromTo(
            right,
            { borderRadius: () => `${R()} ${R()} ${R()} ${R()}` },
            { borderRadius: () => `0px ${R()} ${R()} 0px`, duration: 0.12 },
            MERGED - 0.12,
          )
          .fromTo(edges, { opacity: 1 }, { opacity: 0, duration: 0.14 }, MERGED - 0.14);
        chips.forEach((chip, i) => {
          tl.to(
            chip,
            {
              x: px(CHIPS[i].dx * 0.18),
              y: px(CHIPS[i].dy * 0.18),
              duration: MERGED - MERGE,
              ease: "power2.inOut",
            },
            MERGE,
          );
        });

        // 2. One picture: the scene (identical, pixel for pixel) takes over from the halves,
        // holds a beat, then opens out to the edges of the stage.
        const OPEN = 1.56;
        const OPENED = 2.12;
        tl.set(scene, { visibility: "visible" }, MERGED)
          .set([left, right], { visibility: "hidden" }, MERGED)
          .fromTo(open, { v: 0 }, { v: 1, duration: OPENED - OPEN, ease: "power3.inOut" }, OPEN);
        // A short light runs the length of the line now that it is whole. (Dash values are
        // shares of pathLength 1: autoRound off, or GSAP snaps them to whole px.)
        if (glint) {
          tl.fromTo(glint, { strokeDashoffset: 0.07 }, { strokeDashoffset: -1, duration: 0.5, ease: "power1.inOut", autoRound: false }, MERGED)
            .fromTo(glint, { opacity: 0 }, { opacity: 1, duration: 0.06 }, MERGED)
            .to(glint, { opacity: 0, duration: 0.08 }, MERGED + 0.42);
        }
        chips.forEach((chip, i) => {
          tl.to(
            chip,
            {
              x: px(CHIPS[i].dx),
              y: px(CHIPS[i].dy),
              opacity: 0,
              duration: 0.42,
              ease: "power2.in",
            },
            OPEN + 0.02 + i * 0.02,
          );
        });

        // 3. The eight areas come in from the edges as the view reaches them, and are
        // wired to the screen.
        cards.forEach((card, i) => {
          const side = i < 4 ? -1 : 1;
          tl.fromTo(
            card,
            { x: px(side * 70), opacity: 0 },
            { x: 0, opacity: 1, duration: 0.32, ease: "power3.out" },
            OPEN + 0.24 + (i % 4) * 0.05,
          );
        });
        tl.fromTo(
          links,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 0.22,
            stagger: 0.03,
            ease: "power1.inOut",
            autoRound: false,
          },
          OPEN + 0.42,
        ).fromTo(
          ports,
          { opacity: 0, scale: 0.3 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.12,
            stagger: 0.03,
            ease: "back.out(2)",
          },
          OPEN + 0.56,
        );

        // 4. Last, the outcomes, each one checked off.
        outcomes.forEach((o, m) => {
          tl.fromTo(
            o,
            { y: px(22), opacity: 0 },
            { y: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
            OPENED - 0.08 + m * 0.07,
          ).fromTo(
            lits[m],
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(2.2)" },
            OPENED + 0.06 + m * 0.07,
          );
        });

        // Hold the opened view until the stage unpins.
        tl.set({}, {}, 2.6);
        render();

        return () => {
          el.removeAttribute("data-live");
          scene.style.removeProperty("clip-path");
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const frameVars = {
    "--win-x": WIN.x,
    "--win-y": WIN.y,
    "--win-w": WIN.w,
    "--win-h": WIN.h,
    "--radius": RADIUS,
  } as CSSProperties;

  return (
    <section ref={root} id="one-view" className={`section ${s.oneView}`} data-header="dark">
      <div className={s.stage} data-stage style={frameVars}>
        {/* The whole view. Hidden behind the halves until they meet, then opened out. */}
        <div className={s.scene} data-scene>
          <div className={s.sceneIn}>
            <Picture>
              <svg className={s.links} viewBox={`0 0 ${FRAME.w} ${FRAME.h}`} aria-hidden="true">
                {oneView.nodes.map((node, i) => {
                  const y = cardY(i);
                  const [x1, x2] = i < 4 ? [RAIL.left + RAIL.w, PANEL.x] : [RAIL.right, PANEL.x + PANEL.w];
                  return <path key={node} d={`M${x1} ${y}H${x2}`} pathLength={1} data-link />;
                })}
              </svg>
              {oneView.nodes.map((node, i) => (
                <span
                  key={node}
                  className={s.port}
                  style={
                    {
                      "--x": i < 4 ? PANEL.x : PANEL.x + PANEL.w,
                      "--y": cardY(i),
                    } as CSSProperties
                  }
                  aria-hidden="true"
                  data-port
                />
              ))}
              {[0, 1].map((side) => (
                <ul
                  key={side}
                  className={s.rail}
                  data-side={side ? "right" : "left"}
                  aria-label={side ? undefined : "Connected areas of the business"}
                >
                  {oneView.nodes.slice(side * 4, side * 4 + 4).map((node, j) => {
                    const i = side * 4 + j;
                    return (
                      <li key={node} className={s.card} data-card>
                        <span className={s.cardIcon} aria-hidden="true">
                          <Icon name={ICONS[i]} />
                        </span>
                        <span className={s.cardText}>
                          <b>{node}</b>
                          <span className={s.cardSub}>
                            <Icon name="check" strokeWidth={2.6} />
                            Connected
                          </span>
                        </span>
                        <svg className={s.spark} viewBox="0 0 64 24" aria-hidden="true">
                          <path d={SPARKS[i]} />
                        </svg>
                      </li>
                    );
                  })}
                </ul>
              ))}
            </Picture>
          </div>
        </div>

        {/* The two halves: windows onto copies of the same picture. */}
        {(["left", "right"] as const).map((side) => (
          <div key={side} className={s.half} data-half={side} aria-hidden="true">
            <div className={s.halfIn}>
              <Picture />
            </div>
            <span className={s.edge} data-edge />
          </div>
        ))}

        <div className={`${s.board} ${s.over}`}>
          <div className={s.copy}>
            <Reveal>
              <p className="kicker">{oneView.eyebrow}</p>
            </Reveal>
            <SplitHeading className={s.title}>
              One business. <em>One connected story.</em>
            </SplitHeading>
            <Reveal delay={0.1}>
              <p className={s.body}>{oneView.body}</p>
            </Reveal>
          </div>

          <ul className={s.outcomes} aria-label="What changes">
            {oneView.outcomes.map((outcome, m) => (
              <li key={outcome} className={s.outcome} data-outcome>
                <span className={s.check} aria-hidden="true">
                  <Icon name="check" strokeWidth={2.4} />
                  <span className={s.checkLit} data-lit>
                    <Icon name="check" strokeWidth={2.4} />
                  </span>
                </span>
                {outcome}
                <span className={s.outcomeNum} aria-hidden="true">
                  {String(m + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>

          <ul className={s.chips} aria-hidden="true">
            {CHIPS.map((c) => (
              <li key={c.node} className={s.chip} data-chip style={{ "--x": c.x, "--y": c.y } as CSSProperties}>
                <span style={{ rotate: `${c.r}deg` }}>
                  <i />
                  {oneView.nodes[c.node]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
