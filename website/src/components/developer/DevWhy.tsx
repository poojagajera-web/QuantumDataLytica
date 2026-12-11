"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useLive } from "@/components/platform/useLive";
import { developer } from "@/content/developer";
import { Head, MiniCube } from "./DevSections";
import s from "./DevWhy.module.scss";

/**
 * Why build Quantum Machines (redesigned 2026-12-11, user: "change this design in premium
 * way"): five graphite cards, each with its own scene. Global reach is a turning globe of
 * dots drawn on a canvas, with places linked by arcs and data running along them; the others
 * are CSS scenes (a Marketplace listing switching between its two models, one machine landing
 * in four places, versions moving on while a workflow keeps running, people circling one
 * machine). Every scene is finished by default; with motion each plays once its card is in
 * view. A soft light follows the pointer across each card.
 */

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// ---------- Global reach: a globe of dots on a canvas ----------
type V3 = [number, number, number];
const fromLatLon = (lat: number, lon: number): V3 => {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
};
// Soft "land": a few waves over the sphere, so the dots gather into continent-like shapes.
const land = ([x, y, z]: V3) => {
  const lat = Math.asin(y);
  const lon = Math.atan2(z, x);
  const f =
    Math.sin(lon * 2 + 0.6) * Math.cos(lat * 3 - 0.4) +
    0.6 * Math.sin(lon * 3 - lat * 2 + 1.3) +
    0.35 * Math.cos(lon * 5 + lat * 4);
  return f > 0.22 && lat < 1.25 && lat > -1.1;
};
const HUBS: V3[] = [
  [40, -18],
  [54, 12],
  [30, 48],
  [12, 26],
  [20, -70],
  [46, 100],
  [36, 140],
  [24, -110],
  [58, -40],
].map(([a, b]) => fromLatLon(a, b));
const LINKS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 5],
  [5, 6],
  [0, 4],
  [1, 3],
  [4, 7],
  [8, 0],
  [6, 7],
];
const STEPS = 56;
const slerp = (a: V3, b: V3, t: number): V3 => {
  const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d);
  if (w < 1e-4) return a;
  const k1 = Math.sin((1 - t) * w) / Math.sin(w);
  const k2 = Math.sin(t * w) / Math.sin(w);
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
};

function makeGlobe() {
  const dots: { p: V3; land: boolean }[] = [];
  const N = 3400;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const p: V3 = [Math.cos(th) * r, y, Math.sin(th) * r];
    dots.push({ p, land: land(p) });
  }
  // Each arc: points along the great circle, lifted off the surface towards its middle.
  const arcs = LINKS.map(([a, b]) => {
    const A = HUBS[a];
    const B = HUBS[b];
    const span = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]));
    const pts: { p: V3; k: number }[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      pts.push({ p: slerp(A, B, t), k: 1 + Math.sin(Math.PI * t) * 0.18 * Math.min(1.4, span) });
    }
    return { pts, to: b };
  });
  return { dots, arcs };
}

const TILT = 0.36;

function GlobeCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const { dots, arcs } = makeGlobe();
    const size = { w: 0, h: 0, dpr: 1 };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const draw = (time: number, moving: boolean) => {
      const { w, h, dpr } = size;
      if (!w || !h) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      // The top half of the globe, rising out of the card's lower edge.
      const R = Math.min(w * 0.36, h * 0.8);
      const cx = w / 2;
      const cy = h * 0.16 + R;
      const a = 0.9 + time * 0.00009;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const cb = Math.cos(TILT);
      const sb = Math.sin(TILT);
      // Rotate about the poles, tilt the north towards us, project straight on.
      const proj = (p: V3, k = 1): V3 => {
        const x1 = p[0] * ca + p[2] * sa;
        const z1 = -p[0] * sa + p[2] * ca;
        const y2 = p[1] * cb - z1 * sb;
        const z2 = p[1] * sb + z1 * cb;
        return [cx + R * k * x1, cy - R * k * y2, z2];
      };

      // The air around the globe, the globe, its rim.
      const air = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.28);
      air.addColorStop(0, "rgba(72, 112, 255, 0.24)");
      air.addColorStop(1, "rgba(72, 112, 255, 0)");
      ctx.fillStyle = air;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.28, 0, Math.PI * 2);
      ctx.fill();
      const body = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.62, R * 0.08, cx, cy, R);
      body.addColorStop(0, "#1b2b58");
      body.addColorStop(0.55, "#0c1226");
      body.addColorStop(1, "#06080f");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(140, 172, 255, 0.38)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // The dots: land bright, sea faint, both fading towards the edge.
      for (const d of dots) {
        const [x, y, z] = proj(d.p);
        if (z <= 0.02 || y > h + 2) continue;
        if (d.land) {
          ctx.fillStyle = `rgba(165, 192, 255, ${0.2 + 0.75 * z})`;
          ctx.fillRect(x - 1.1, y - 1.1, 2.2, 2.2);
        } else {
          ctx.fillStyle = `rgba(150, 178, 255, ${0.06 + 0.14 * z})`;
          ctx.fillRect(x - 0.65, y - 0.65, 1.3, 1.3);
        }
      }

      // The arcs, drawn only on the near side.
      const seen = (q: V3) => q[2] > 0.02;
      ctx.lineWidth = 1.1;
      arcs.forEach((arc) => {
        const pts = arc.pts.map(({ p, k }) => proj(p, k));
        ctx.strokeStyle = "rgba(124, 160, 255, 0.5)";
        ctx.beginPath();
        let open = false;
        pts.forEach((q) => {
          if (seen(q)) {
            if (open) ctx.lineTo(q[0], q[1]);
            else ctx.moveTo(q[0], q[1]);
            open = true;
          } else open = false;
        });
        ctx.stroke();
      });

      // Data running along each arc, and a ring where it lands.
      if (moving) {
        arcs.forEach((arc, i) => {
          const pts = arc.pts.map(({ p, k }) => proj(p, k));
          const phase = (time * 0.00016 + i * 0.29) % 1.45;
          if (phase <= 1) {
            const head = Math.round(phase * STEPS);
            for (let j = Math.max(0, head - 10); j <= head; j++) {
              const q = pts[j];
              if (!seen(q)) continue;
              const f = 1 - (head - j) / 11;
              ctx.fillStyle = `rgba(223, 233, 255, ${0.75 * f * f})`;
              ctx.beginPath();
              ctx.arc(q[0], q[1], 0.6 + 1.6 * f, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            const q = proj(HUBS[arc.to]);
            if (q[2] > 0) {
              const g = (phase - 1) / 0.45;
              ctx.strokeStyle = `rgba(160, 190, 255, ${0.8 * (1 - g)})`;
              ctx.beginPath();
              ctx.arc(q[0], q[1], 4 + g * 16, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
        });
      }

      // The places themselves.
      HUBS.forEach((p) => {
        const [x, y, z] = proj(p);
        if (z <= 0.04) return;
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 11);
        halo.addColorStop(0, `rgba(110, 150, 255, ${0.55 * z})`);
        halo.addColorStop(1, "rgba(110, 150, 255, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(240, 245, 255, ${0.35 + 0.6 * z})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    let raf = 0;
    let running = false;
    let visible = false;
    const t0 = performance.now();
    const tick = (now: number) => {
      draw(now - t0, true);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (running || reduce.matches || !visible) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const still = () => draw(0, false);

    const ro = new ResizeObserver(() => {
      const r = cv.getBoundingClientRect();
      size.w = r.width;
      size.h = r.height;
      size.dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(r.width * size.dpr);
      cv.height = Math.round(r.height * size.dpr);
      if (!running) still();
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(cv);
    const onReduce = () => {
      if (reduce.matches) {
        stop();
        still();
      } else start();
    };
    reduce.addEventListener("change", onReduce);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      reduce.removeEventListener("change", onReduce);
    };
  }, []);

  return <canvas ref={ref} className={s.globe} aria-hidden="true" />;
}

// ---------- Small line icons, 24 × 24 ----------
const ENV_ICON: ReactNode[] = [
  // Locally: a laptop.
  <path key="l" d="M5 6.5h14v9H5zM3 18.5h18" />,
  // Docker: a shipping container.
  <path key="d" d="M3.5 8.5h17v10h-17zM7.5 8.5v10M12 8.5v10M16.5 8.5v10M6 8.5l1.5-3h9l1.5 3" />,
  // Cloud-native: a cloud.
  <path key="c" d="M7.2 18.5a4.2 4.2 0 0 1-.6-8.36A6 6 0 0 1 18 10a4.25 4.25 0 0 1-.4 8.5z" />,
  // Quantum Workflows: two steps, joined.
  <path key="w" d="M3.5 5.5h6v6h-6zM14.5 12.5h6v6h-6zM9.5 8.5h3a2 2 0 0 1 2 2v2" />,
];
const KEY_ICON = <path d="M14.5 4.5a5 5 0 1 1-4.9 6L3.5 16.6V20h3.4v-2h2v-2h2l1.6-1.6a5 5 0 0 1 2-9.9zM16.5 7.5h.01" />;
const RUNS_ICON = <path d="M4 19V5M4 19h16M7.5 15l3.5-4 3 2.5 5-6" />;
const PERSON = <path d="M12 12.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2zM5 20c.6-3.6 3.4-5.6 7-5.6s6.4 2 7 5.6" />;

const Ico = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

// ---------- Monetize: the Marketplace listing ----------
function Earn() {
  const a = developer.why.art;
  const L = a.listing;
  return (
    <div className={s.earn}>
      <div className={s.listing}>
        <div className={s.listHead}>
          <span className={s.cubeTile}>
            <MiniCube />
          </span>
          <span className={s.listName}>
            <b>{developer.hero.scene.machine}</b>
            <small>{L.kind}</small>
          </span>
          <span className={s.listed}>
            <i /> {L.status}
          </span>
        </div>
        <div className={s.toggle}>
          <i className={s.thumb} />
          <span data-k="a">{a.earn[0]}</span>
          <span data-k="b">{a.earn[1]}</span>
        </div>
        <div className={s.models}>
          <div className={s.model} data-k="a">
            <p className={s.modelHead}>
              <Ico>{KEY_ICON}</Ico>
              {L.key}
            </p>
            <p className={s.key}>
              <code>{L.keyValue}</code>
            </p>
            <p className={s.active}>
              <i /> {L.active}
            </p>
          </div>
          <div className={s.model} data-k="b">
            <p className={s.modelHead}>
              <Ico>{RUNS_ICON}</Ico>
              {L.runs}
            </p>
            <svg className={s.chart} viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="dw-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#6f9cff" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#6f9cff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className={s.area} d="M0 56 C 24 54 34 48 56 46 S 92 40 112 32 S 150 26 170 14 S 192 8 200 6 V64 H0z" />
              <path className={s.trend} d="M0 56 C 24 54 34 48 56 46 S 92 40 112 32 S 150 26 170 14 S 192 8 200 6" pathLength={1} />
            </svg>
            <i className={s.trendEnd} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- Reusable: one machine, four places (a 504 × 196 stage) ----------
const ENV_Y = [29, 75, 121, 167];
const envWire = (y: number) => `M72 98 C 170 98 170 ${y} 262 ${y}`;

function Reuse() {
  const a = developer.why.art;
  return (
    <div className={s.stage} style={vars({ "--sw": "504px", "--sh": "196px" })}>
      <div className={s.source}>
        <span className={s.sourceTile}>
          <MiniCube />
        </span>
        <small>{developer.hero.scene.machine}</small>
      </div>
      <svg className={s.envWires} viewBox="0 0 504 196" aria-hidden="true">
        {ENV_Y.map((y) => (
          <path key={y} d={envWire(y)} />
        ))}
      </svg>
      {ENV_Y.map((y, i) => (
        <i key={y} className={s.packet} style={vars({ offsetPath: `path("${envWire(y)}")`, "--i": i })} />
      ))}
      <ul className={s.envs}>
        {a.reuse.map((name, i) => (
          <li key={name} style={vars({ top: ENV_Y[i] - 19, "--i": i })}>
            <Ico className={s.envIcon}>{ENV_ICON[i]}</Ico>
            <span className={s.envName}>{name}</span>
            <span className={s.envCube}>
              <MiniCube />
            </span>
            <i className={s.envOk} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Upgradable: versions move on, the workflow keeps running (504 × 210) ----------
function Versions() {
  const a = developer.why.art;
  const W = a.workflow;
  return (
    <div className={s.stage} style={vars({ "--sw": "504px", "--sh": "210px" })}>
      <div className={s.rail}>
        <i className={s.railFill} />
        <i className={s.railNow} />
        {a.versions.map((v, i) => (
          <span key={v} className={s.tag} data-v={i} style={vars({ left: 52 + i * 200 })}>
            <b>{v}</b>
            <small>{a.notes[i]}</small>
          </span>
        ))}
      </div>
      <div className={s.flowBox}>
        <p className={s.flowHead}>
          <span>{W.label}</span>
          <span className={s.running}>
            <i /> {W.status}
          </span>
        </p>
        <div className={s.flowRow}>
          <span className={s.step}>{W.steps[0]}</span>
          <i className={s.pipe} />
          <span className={s.mNode}>
            <MiniCube />
            <b>{developer.hero.scene.machine}</b>
            <span className={s.ver}>
              {a.versions.map((v, i) => (
                <em key={v} data-v={i}>
                  {v}
                </em>
              ))}
            </span>
          </span>
          <i className={s.pipe} />
          <span className={s.step}>{W.steps[1]}</span>
        </div>
      </div>
    </div>
  );
}

// ---------- Collaborative: people circling one machine (504 × 220) ----------
const ORBIT = "M462 88 A210 54 0 0 1 42 88 A210 54 0 0 1 462 88";

function Together() {
  const a = developer.why.art;
  return (
    <div className={s.stage} style={vars({ "--sw": "504px", "--sh": "220px" })}>
      <svg className={s.orbits} viewBox="0 0 504 220" aria-hidden="true">
        <defs>
          <linearGradient id="dw-orbit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7ea2ff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#7ea2ff" stopOpacity="0.6" />
          </linearGradient>
        </defs>
        <ellipse className={s.orbitOuter} cx="252" cy="88" rx="210" ry="54" />
        <ellipse className={s.orbitInner} cx="252" cy="88" rx="140" ry="34" />
      </svg>
      <span className={s.hubTile}>
        <MiniCube />
      </span>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={s.person} data-tone={i % 3} style={vars({ offsetPath: `path("${ORBIT}")`, "--i": i })}>
          <Ico>{PERSON}</Ico>
        </span>
      ))}
      <p className={s.roles}>
        {a.together.map((x, i) => (
          <span key={x} data-tone={i}>
            <i />
            {x}
          </span>
        ))}
      </p>
    </div>
  );
}

const ART: Record<string, () => ReactNode> = {
  reach: () => <GlobeCanvas />,
  earn: Earn,
  reuse: Reuse,
  versions: Versions,
  together: Together,
};

// The light that follows the pointer.
const spot = (e: ReactPointerEvent<HTMLElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
  el.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
};

export function DevWhy() {
  const root = useRef<HTMLElement>(null);
  const W = developer.why;
  useLive(root);
  return (
    <section ref={root} id="why" className={s.section} data-header="dark">
      <div className="container">
        <Head eyebrow={W.eyebrow} title={W.title} center />
        <Reveal as="ul" className={s.grid} stagger={0.08} y={44} rotateX={0}>
          {W.cards.map((card) => {
            const Art = ART[card.key];
            return (
              <li key={card.key} className={s.card} data-key={card.key} data-io="top 85%" onPointerMove={spot}>
                <div className={s.art} role="img" aria-label={W.alt[card.key as keyof typeof W.alt]}>
                  <Art />
                </div>
                <div className={s.body}>
                  <h3 className={s.title}>{card.title}</h3>
                  <p className={s.line}>{card.line}</p>
                </div>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
