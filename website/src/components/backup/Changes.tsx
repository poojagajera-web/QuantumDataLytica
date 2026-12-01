"use client";

import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { Icon, type IconName } from "@/components/ui/Icon";
import { home } from "@/content/backup";
import s from "./Changes.module.scss";

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number };

// Keep in step with Changes.module.scss (--card-w, --gap) and the stage perspective.
const CARD_W = 300;
const GAP = 24;
const PERSPECTIVE = 2000;

/**
 * Where each card rests once the deck has fanned out: a shallow curved display that
 * wraps toward the viewer, the outer cards nearer and turned in. x is added to the
 * card's place in the row.
 */
const ARC: Pose[] = [
  { x: 14, y: 0, z: 72, rx: 0, ry: 16, rz: 0 },
  { x: 4, y: 0, z: 18, rx: 0, ry: 8, rz: 0 },
  { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 },
  { x: -4, y: 0, z: 18, rx: 0, ry: -8, rz: 0 },
  { x: -14, y: 0, z: 72, rx: 0, ry: -16, rz: 0 },
];

/** The tight deck the cards start as: stacked in the centre, the middle card on top. */
const DECK: Pose[] = [
  { x: -16, y: 30, z: -90, rx: 14, ry: 0, rz: -7 },
  { x: -8, y: 24, z: -45, rx: 14, ry: 0, rz: -3.5 },
  { x: 0, y: 20, z: 0, rx: 14, ry: 0, rz: 0 },
  { x: 8, y: 24, z: -45, rx: 14, ry: 0, rz: 3.5 },
  { x: 16, y: 30, z: -90, rx: 14, ry: 0, rz: 7 },
];

const MID = (ARC.length - 1) / 2;

// Where each card's reflection sits on the floor: its place in the row, pushed out by
// perspective for the nearer cards, plus its resting offset.
const REFLECT_X = ARC.map((p, i) => Math.round((i - MID) * (CARD_W + GAP) * (PERSPECTIVE / (PERSPECTIVE - p.z)) + p.x));

const ICONS: IconName[] = ["eye", "bolt", "repeat", "target", "check"];

const r2 = (n: number) => Math.round(n * 100) / 100;

// ---------- Visuals (decorative; each plays in a 272 × 200 well) ----------
// Neutral ink on graphite (or on porcelain, once the card turns light), with one small
// cobalt accent each: the point that matters.

// 1. See clearly: three branches' faint lines braid into one clear line.
const BRANCHES = [
  "M16 44 C58 44 74 116 112 120",
  "M16 96 C58 96 80 119 112 120",
  "M16 158 C58 158 76 124 112 120",
];
const ONE = "M112 120 C128 120 138 131 154 127 S180 103 198 96 S228 71 246 60";

function ClearVisual() {
  return (
    <div className={s.vis}>
      <svg className={s.svg} viewBox="0 0 272 200" aria-hidden="true">
        <defs>
          <linearGradient id="chg-one" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.14" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className={s.grid} d="M0 50.5 H272 M0 100.5 H272 M0 150.5 H272" />
        {BRANCHES.map((d, i) => (
          <g key={d}>
            <path className={s.branch} d={d} pathLength={1} style={{ "--i": i } as CSSProperties} />
            <circle className={s.start} cx="16" cy={d.split(" ")[1]} r="2.5" />
          </g>
        ))}
        <path className={s.oneArea} d={`${ONE} L246 200 L112 200 Z`} />
        <path className={s.one} d={ONE} pathLength={1} />
        <circle className={s.knot} cx="112" cy="120" r="4" />
        <path className={s.guide} d="M246.5 72 V200" />
      </svg>
      <span className={s.point} style={{ left: 246, top: 60 }} />
      <span className={`${s.chip} ${s.readout}`}>
        <em>All branches</em>
        <b>$1.28M</b>
      </span>
    </div>
  );
}

// 2. Decide faster: ask, and the answer is back before the report has got anywhere.
function FastVisual() {
  return (
    <div className={s.vis}>
      <span className={`${s.chip} ${s.query}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="7" cy="7" r="4.6" />
          <path d="M10.4 10.4 13.6 13.6" />
        </svg>
        Why did sales dip?
        <kbd>↵</kbd>
      </span>
      <div className={s.race}>
        <div className={s.lane}>
          <span className={s.laneLabel}>Waiting on reports</span>
          <span className={s.laneTime}>5 days</span>
          <span className={s.track}>
            <span className={`${s.fill} ${s.slow}`}>
              <i />
            </span>
          </span>
        </div>
        <div className={`${s.lane} ${s.laneQdl}`}>
          <span className={s.laneLabel}>Ask QuantumDataLytica</span>
          <span className={s.laneTime}>2 sec</span>
          <span className={s.track}>
            <span className={`${s.fill} ${s.fast}`} />
          </span>
        </div>
      </div>
    </div>
  );
}

// 3. Autopilot: the routine runs round on its own: collected, prepared, delivered.
const TICKS = Array.from({ length: 48 }, (_, i) => {
  const a = (i * 7.5 * Math.PI) / 180;
  const r0 = i % 4 === 0 ? 72 : 75;
  return `M${r2(Math.sin(a) * r0)} ${r2(-Math.cos(a) * r0)}L${r2(Math.sin(a) * 79)} ${r2(-Math.cos(a) * 79)}`;
}).join("");
const STATIONS = ["Collect", "Prepare", "Deliver"];

function AutoVisual() {
  return (
    <div className={s.vis}>
      <svg className={s.svg} viewBox="-136 -102 272 200" aria-hidden="true">
        <path className={s.ticks} d={TICKS} />
        <circle className={s.loop} r="58" />
      </svg>
      <span className={s.comet}>
        <i />
      </span>
      {/* On the loop (centre 136, 102; r 58), a third of the way round each. */}
      {STATIONS.map((name, k) => {
        const a = (k * 2 * Math.PI) / 3;
        return (
          <span
            key={name}
            className={s.station}
            data-k={k}
            style={{ left: r2(136 + Math.sin(a) * 58), top: r2(102 - Math.cos(a) * 58), "--k": k } as CSSProperties}
          >
            <i />
            <em data-name={name}>{name}</em>
          </span>
        );
      })}
      <span className={s.medal}>
        <Icon name="repeat" strokeWidth={1.7} />
      </span>
    </div>
  );
}

// 4. Spot opportunities: a slow sweep finds the one that matters.
// [angle from straight up, distance from the radar's centre]
const BLIPS: [number, number][] = [
  [-62, 66],
  [-44, 112],
  [-26, 84],
  [-9, 126],
  [8, 52],
  [24, 100],
  [43, 76],
  [58, 118],
  [71, 90],
];
const HOT_BLIP = 5;
const RAD_TICKS = Array.from({ length: 31 }, (_, i) => {
  const a = ((-90 + i * 6) * Math.PI) / 180;
  const r0 = i % 5 === 0 ? 120 : 124;
  return `M${r2(Math.sin(a) * r0)} ${r2(-Math.cos(a) * r0)}L${r2(Math.sin(a) * 129)} ${r2(-Math.cos(a) * 129)}`;
}).join("");
const SPOKES = [-60, -30, 0, 30, 60]
  .map((d) => {
    const a = (d * Math.PI) / 180;
    return `M0 0L${r2(Math.sin(a) * 118)} ${r2(-Math.cos(a) * 118)}`;
  })
  .join("");

function SpotVisual() {
  const [ha, hd] = BLIPS[HOT_BLIP];
  const hx = r2(136 + Math.sin((ha * Math.PI) / 180) * hd);
  const hy = r2(184 - Math.cos((ha * Math.PI) / 180) * hd);
  return (
    <div className={s.vis}>
      <svg className={s.svg} viewBox="-136 -184 272 200" aria-hidden="true">
        <path className={s.arcs} d="M-40 0A40 40 0 0 1 40 0M-80 0A80 80 0 0 1 80 0M-118 0A118 118 0 0 1 118 0" />
        <path className={s.spokes} d={SPOKES} />
        <path className={s.ticks} d={RAD_TICKS} />
        <path className={s.horizon} d="M-136 0.5H136" />
      </svg>
      <span className={s.sweep} />
      {BLIPS.map(([a, d], i) => (
        <i
          key={i}
          className={s.blip}
          style={{ left: r2(136 + Math.sin((a * Math.PI) / 180) * d), top: r2(184 - Math.cos((a * Math.PI) / 180) * d) }}
          data-hot={i === HOT_BLIP || undefined}
        />
      ))}
      <span className={s.leader} style={{ left: hx, top: 64, height: hy - 64 - 8 }} />
      <span className={`${s.chip} ${s.tag}`} style={{ left: hx }}>
        <i />
        Worth a look
        <b>+18%</b>
      </span>
    </div>
  );
}

// 5. Act with confidence: the full picture (every source in), one clear call.
const BARS = [0.42, 0.6, 0.36, 1, 0.52, 0.68];
const HOT_BAR = 3;

function ActVisual() {
  return (
    <div className={s.vis}>
      <span className={s.confidence}>
        <em>Confidence</em>
        <b>
          96<small>%</small>
        </b>
      </span>
      <span className={s.sources}>
        <span className={s.sourceDots}>
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        8 / 8 sources
      </span>
      <div className={s.bars}>
        <span className={s.target}>
          <em>Target</em>
        </span>
        {BARS.map((h, i) => (
          <span key={i} className={s.bar} style={{ "--h": h, "--i": i } as CSSProperties} data-hot={i === HOT_BAR || undefined}>
            <i />
          </span>
        ))}
        <span className={s.badge} style={{ "--i": HOT_BAR } as CSSProperties}>
          <Icon name="check" strokeWidth={2.6} />
        </span>
      </div>
    </div>
  );
}

const VISUALS: ReactNode[] = [
  <ClearVisual key="clear" />,
  <FastVisual key="fast" />,
  <AutoVisual key="auto" />,
  <SpotVisual key="spot" />,
  <ActVisual key="act" />,
];

// ---------- Hover: the light floods in from where the pointer enters ----------
// The hovered card's on-screen box and size, read once as the pointer comes in (reading
// them on every move would force a style and layout pass while the card's colours are
// turning). The display's slight turn and the 6px lift barely move it.
const CARD = { el: null as HTMLElement | null, left: 0, top: 0, w: 300, h: 372, sx: 1, sy: 1 };
function measure(card: HTMLElement) {
  const r = card.getBoundingClientRect();
  CARD.el = card;
  CARD.left = r.left;
  CARD.top = r.top;
  CARD.w = card.offsetWidth;
  CARD.h = card.offsetHeight;
  CARD.sx = r.width / CARD.w || 1;
  CARD.sy = r.height / CARD.h || 1;
}
// Where the pointer is on the card, in the card's own px.
function where(e: ReactPointerEvent<HTMLElement>) {
  if (CARD.el !== e.currentTarget) measure(e.currentTarget);
  const x = Math.min(CARD.w, Math.max(0, (e.clientX - CARD.left) / CARD.sx));
  const y = Math.min(CARD.h, Math.max(0, (e.clientY - CARD.top) / CARD.sy));
  return [Math.round(x), Math.round(y)];
}

// The flood grows from the entry point, and on leaving shrinks back to the exit point
// (it still covers the card when its centre moves there, so the move never shows).
function floodFrom(e: ReactPointerEvent<HTMLElement>) {
  const [x, y] = where(e);
  e.currentTarget.style.setProperty("--fxp", `${x}px`);
  e.currentTarget.style.setProperty("--fyp", `${y}px`);
}

// The cursor glow: a pre-drawn soft disc moved by transform (compositor only), at most
// once a frame.
let glowX = 0;
let glowY = 0;
let glowFrame = 0;
function placeGlow() {
  glowFrame = 0;
  const glow = CARD.el?.querySelector<HTMLElement>("[data-chg-glow]");
  if (glow) glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
}
function moveGlow(e: ReactPointerEvent<HTMLElement>) {
  [glowX, glowY] = where(e);
  if (!glowFrame) glowFrame = requestAnimationFrame(placeGlow);
}
function enter(e: ReactPointerEvent<HTMLElement>) {
  measure(e.currentTarget);
  floodFrom(e);
  moveGlow(e);
}
function leave(e: ReactPointerEvent<HTMLElement>) {
  floodFrom(e);
  CARD.el = null;
}

export function Changes() {
  const root = useRef<HTMLElement>(null);
  const { changes } = home;

  useGSAP(
    () => {
      const el = root.current;
      const deck = el?.querySelector<HTMLElement>("[data-deck]");
      const rig = el?.querySelector<HTMLElement>("[data-rig]");
      const reflect = el?.querySelector<HTMLElement>("[data-reflect]");
      if (!el || !deck || !rig || !reflect) return;
      const slots = gsap.utils.toArray<HTMLElement>("[data-slot]", el);
      // Distance between neighbouring cards in the row, so the deck can gather in the centre.
      const step = () => slots[1].offsetLeft - slots[0].offsetLeft;
      el.setAttribute("data-live", "");

      // The curved 3D display needs a wide screen; below 1200px the cards sit in a row to
      // swipe through, and only their visuals play.
      const WIDE = "(min-width: 1200px)";
      const NARROW = "(max-width: 1199px)";
      const mm = gsap.matchMedia();
      mm.add(`${WIDE} and ${MQ.motion}`, () => {
        gsap.set(slots, { transformOrigin: "50% 110%" });
        // Scrubbed, no pin. The deck rises in as one stack, then opens from the centre
        // outward, each card swinging past its place a touch and settling. It is fully
        // open while the heading is still clear of the header.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: deck, start: "top 96%", end: "bottom 84%", scrub: 0.8, invalidateOnRefresh: true },
        });
        slots.forEach((slot, i) => {
          const a = DECK[i];
          const b = ARC[i];
          tl.fromTo(
            slot,
            { x: () => (MID - i) * step() + a.x, y: a.y + 90, z: a.z, rotationX: a.rx + 10, rotationY: a.ry, rotation: a.rz },
            { y: a.y, rotationX: a.rx, duration: 0.24, ease: "power2.out" },
            0,
          ).to(
            slot,
            { x: b.x, y: b.y, z: b.z, rotationX: b.rx, rotationY: b.ry, rotation: b.rz, duration: 0.6, ease: "back.out(1.25)" },
            0.24 + Math.abs(i - MID) * 0.09,
          );
        });
        // Reflections only make sense once the cards stand in their places.
        tl.fromTo(reflect, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.78);

        // Visuals draw in as the display settles. Loops run only while the cards are on
        // screen.
        const play = ScrollTrigger.create({
          trigger: deck,
          start: "top 52%",
          end: "bottom 5%",
          onToggle: (st) => el.toggleAttribute("data-play", st.isActive),
        });

        // The whole display turns a touch toward the pointer.
        let move: ((e: PointerEvent) => void) | undefined;
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          const ry = gsap.quickTo(rig, "rotationY", { duration: 1.4, ease: "power3.out" });
          const rx = gsap.quickTo(rig, "rotationX", { duration: 1.4, ease: "power3.out" });
          move = (e) => {
            ry((e.clientX / window.innerWidth - 0.5) * 4);
            rx((e.clientY / window.innerHeight - 0.5) * -2);
          };
          el.addEventListener("pointermove", move);
        }
        return () => {
          play.kill();
          if (move) el.removeEventListener("pointermove", move);
          el.removeAttribute("data-play");
        };
      });
      mm.add(`${WIDE} and ${MQ.reduce}`, () => {
        slots.forEach((slot, i) => gsap.set(slot, { x: ARC[i].x, z: ARC[i].z, rotationY: ARC[i].ry }));
        gsap.set(reflect, { opacity: 1 });
        el.setAttribute("data-play", "");
      });
      mm.add(`${NARROW} and ${MQ.motion}`, () => {
        const play = ScrollTrigger.create({
          trigger: deck,
          start: "top 85%",
          end: "bottom 15%",
          onToggle: (st) => el.toggleAttribute("data-play", st.isActive),
        });
        return () => {
          play.kill();
          el.removeAttribute("data-play");
        };
      });
      mm.add(`${NARROW} and ${MQ.reduce}`, () => {
        el.setAttribute("data-play", "");
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="action" className={`section ${s.changes}`} data-header="dark">
      <div className="container">
        <div className={`section-head center ${s.head}`}>
          <p className="kicker">{changes.eyebrow}</p>
          <SplitHeading className={s.title}>
            So what changes for <em>your business?</em>
          </SplitHeading>
        </div>

        <div className={s.stage}>
          {/* The polished graphite floor the display stands on: a faint pool of light, the
              horizon line, and soft reflections and contact shadows under each card.
              Flat, outside the 3D scene. */}
          <div className={s.floor} aria-hidden="true">
            <span className={s.pool} />
            <span className={s.horizon} />
            <span className={s.reflect} data-reflect>
              {REFLECT_X.map((x, i) => (
                <i key={i} style={{ "--x": `${x}px` } as CSSProperties} />
              ))}
            </span>
          </div>
          <div className={s.rig} data-rig>
            <ol className={s.deck} data-deck>
              {changes.items.map((item, i) => (
                <li key={item.title} className={s.slot} data-slot>
                  {/* Focusable so the keyboard gets the same light turn as the pointer
                      (flooding from the top centre). */}
                  <article
                    className={s.card}
                    style={{ "--i": i } as CSSProperties}
                    onPointerEnter={enter}
                    onPointerMove={moveGlow}
                    onPointerLeave={leave}
                    tabIndex={0}
                  >
                    {/* Behind the content: the pearl flood, the cobalt glow over it. */}
                    <span className={s.flood} aria-hidden="true" />
                    <span className={s.glow} data-chg-glow aria-hidden="true" />
                    <span className={s.edge} aria-hidden="true" />
                    <div className={s.meta} aria-hidden="true">
                      <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={s.rule} />
                      <span className={s.icon}>
                        <Icon name={ICONS[i]} strokeWidth={1.7} />
                      </span>
                    </div>
                    <h3 className={s.cardTitle}>{item.title}</h3>
                    <p className={s.cardLine}>{item.line}</p>
                    {/* The window's setting in the porcelain (outside it, so the window's own
                        styles never change while the card turns). */}
                    <span className={s.wellRim} aria-hidden="true" />
                    {/* Shown at the top, but painted after the text: its loops are GPU
                        layers, and anything painted over them needs a layer too. */}
                    <div className={s.well} aria-hidden="true">
                      {VISUALS[i]}
                    </div>
                  </article>
                  {/* A soft cobalt bloom under the card while it is lit. */}
                  <span className={s.bloom} aria-hidden="true" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
