"use client";

import { useEffect, useRef } from "react";
import s from "./DotLogo.module.scss";

// The footer's wordmark as a field of dots (user, 2026-12-07, after the footer logo on
// unitedcarriers.com): the logo is sampled on a fine grid, a dot where it has ink, all in one
// gray (user, same day: "change color gray … instead of white and blue"; the colour is the
// wrapper's, in DotLogo.module.scss). As it comes into view the dots gather into the letters,
// left to right; the pointer scatters them as it passes, and they spring back. The loop runs
// only while something moves. With reduced motion the dots are drawn once, still; without JS
// (or before the dots are ready) the plain logo shows, grayed to match.

const SRC = "/brand/logo-on-dark.svg";
const SPRING = 0.045; // pull home, per frame
const DAMP = 0.8; // velocity kept per frame
const RADIUS = 78; // the pointer's reach (px)
const PUSH = 8; // its strength at the centre
const DRAG = 0.28; // how much of the pointer's own movement the dots take with them
const BUCKETS = 10; // slices, left to right, for the gathering
const STEP_MS = 55; // between one slice and the next
const FADE_MS = 420;

// The chart inside the cloud, in logo units (the SVG's 327 × 35 box), measured from the SVG.
// Its white grid is about as fine as the dot pitch, so sampling it on the dot grid dropped
// whole columns (user, 2026-12-07: "white dots not proper as in our logo"). So the chart is
// drawn from this instead: each bar a grid of dots on the logo's own columns and rows (where
// the logo has a white square or solid blue), the line a row of dots, each node a ring.
// x, dx: the first column's centre and the step (six columns); y, dy: the bottom row's
// centre and the step up; top, l, r: the bar's edges.
const BARS = [
  { x: 15.996, dx: 0.977, y: 31.728, dy: 0.9207, top: 15.0, l: 15.65, r: 21.17 },
  { x: 23.311, dx: 0.997, y: 31.728, dy: 0.9207, top: 9.45, l: 22.99, r: 28.46 },
  { x: 30.729, dx: 0.997, y: 31.725, dy: 0.927, top: 5.5, l: 30.43, r: 35.95 },
  { x: 38.034, dx: 0.976, y: 31.777, dy: 0.9007, top: 14.95, l: 37.63, r: 43.16 },
];
const NODES = [
  [16.41, 28.39],
  [21.15, 23.96],
  [26.24, 26.79],
  [31.73, 21.75],
  [36.35, 24.28],
  [41.85, 19.23],
] as const;
const CLOUD_W = 57; // the cloud's width, with room (the letters start at 62.8)
const CHART_BOTTOM = 32.05; // the grid's lower edge (the cloud's outline runs just below)
const RING = 1.13; // a node's ring of dots: its radius (the logo's ring runs 0.86 to 1.4)
const RING_DOTS = 8;
const NODE_CLEAR = 1.85; // no grid dots nearer a node's centre than this
const LINE_CLEAR = 0.85; // nor blue ones nearer the line (white ones: 0.6, as in the logo)

/** Distance from a point to the line through the nodes (logo units). */
function lineDist(u: number, v: number) {
  let best = Infinity;
  for (let i = 0; i + 1 < NODES.length; i++) {
    const [ax, ay] = NODES[i];
    const [bx, by] = NODES[i + 1];
    const ex = bx - ax;
    const ey = by - ay;
    const t = Math.max(0, Math.min(1, ((u - ax) * ex + (v - ay) * ey) / (ex * ex + ey * ey)));
    best = Math.min(best, Math.hypot(u - ax - ex * t, v - ay - ey * t));
  }
  return best;
}
const nodeDist = (u: number, v: number) => Math.min(...NODES.map(([x, y]) => Math.hypot(u - x, v - y)));
/** Whether a point belongs to the chart (drawn from the geometry, not sampled). */
const inChart = (u: number, v: number) =>
  u < 44 &&
  (BARS.some((b) => u > b.l - 0.4 && u < b.r + 0.4 && v > b.top - 0.4 && v < CHART_BOTTOM + 0.25) ||
    lineDist(u, v) < 1 ||
    nodeDist(u, v) < NODE_CLEAR);

/**
 * Thin a grid of dots to lines one dot wide, keeping them joined (Zhang–Suen), then fill the
 * corner of every diagonal step from the dots it had before, so the line reads as an even
 * stair (joined only corner to corner, it looked thin and broken on the slopes).
 */
function thin(g: Uint8Array, w: number, h: number) {
  const was = g.slice();
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : g[y * w + x]);
  for (let changed = true; changed; ) {
    changed = false;
    for (let pass = 0; pass < 2; pass++) {
      const drop: number[] = [];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (!g[y * w + x]) continue;
          // The eight neighbours, clockwise from the top.
          const p = [at(x, y - 1), at(x + 1, y - 1), at(x + 1, y), at(x + 1, y + 1), at(x, y + 1), at(x - 1, y + 1), at(x - 1, y), at(x - 1, y - 1)];
          const n = p.reduce((a, b) => a + b, 0);
          if (n < 2 || n > 6) continue;
          let turns = 0;
          for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) turns++;
          if (turns !== 1) continue;
          const [t, , r, , b, , l] = p;
          if (pass === 0 ? (t && r && b) || (r && b && l) : (t && r && l) || (t && b && l)) continue;
          drop.push(y * w + x);
        }
      }
      for (const i of drop) g[i] = 0;
      if (drop.length) changed = true;
    }
  }
  const fill: number[] = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!g[y * w + x]) continue;
      // Down-left and down-right: each diagonal pair once.
      for (const dx of [-1, 1]) {
        if (!at(x + dx, y + 1) || at(x + dx, y) || at(x, y + 1)) continue;
        const across = y * w + x + dx;
        const below = (y + 1) * w + x;
        fill.push(was[across] || !was[below] ? across : below);
      }
    }
  }
  for (const i of fill) g[i] = 1;
}

type Field = {
  n: number;
  hx: Float32Array;
  hy: Float32Array;
  x: Float32Array;
  y: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  k: Float32Array; // each dot's own response to the pointer (so they scatter unevenly)
  byBucket: number[][]; // the dots in each slice, left to right
  dot: number;
};

/**
 * Sample the logo at the size it is drawn: a dot on every grid point with ink, except in the
 * chart inside the cloud, which is drawn from its geometry (above).
 */
function sample(img: HTMLImageElement, w: number, h: number, ox: number, oy: number): Field {
  const pitch = Math.min(6, Math.max(4, w / 345));
  const c = document.createElement("canvas");
  c.width = Math.round(w);
  c.height = Math.round(h);
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0, c.width, c.height);
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const kx = c.width / 327; // px per logo unit
  const ky = c.height / 35;
  // The logo's ink at a canvas pixel: 0 none, 1 white, 2 blue (its only two inks).
  const inkAt = (x: number, y: number) => {
    const px = Math.floor(x);
    const py = Math.floor(y);
    if (px < 0 || py < 0 || px >= c.width || py >= c.height) return 0;
    const i = (py * c.width + px) * 4;
    return data[i + 3] < 140 ? 0 : data[i + 2] - data[i] > 60 ? 2 : 1;
  };
  const ink = (u: number, v: number) => inkAt(u * kx, v * ky);
  const hx: number[] = [];
  const hy: number[] = [];
  const put = (x: number, y: number) => {
    hx.push(Math.round(x + ox));
    hy.push(Math.round(y + oy));
  };

  // The letters, as sampled; the cloud's outline sampled too, then thinned to one dot so it
  // reads as an even line (as sampled it ran one or two dots thick by turns).
  const cols = Math.ceil((CLOUD_W * kx) / pitch);
  const rows = Math.ceil(c.height / pitch);
  const cloud = new Uint8Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    const y = pitch / 2 + j * pitch;
    for (let i = 0; pitch / 2 + i * pitch < c.width; i++) {
      const x = pitch / 2 + i * pitch;
      const k = inkAt(x, y);
      if (!k || (i < cols && inChart(x / kx, y / ky))) continue;
      if (i < cols && k === 1) cloud[j * cols + i] = 1;
      else put(x, y);
    }
  }
  thin(cloud, cols, rows);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) if (cloud[j * cols + i]) put(pitch / 2 + i * pitch, pitch / 2 + j * pitch);
  }

  // The chart: the bars' grids, cell by cell, as the logo has them.
  for (const b of BARS) {
    for (let i = 0; i < 6; i++) {
      const u = b.x + i * b.dx;
      for (let v = b.y; v > b.top - 0.35; v -= b.dy) {
        if (nodeDist(u, v) < NODE_CLEAR) continue;
        const d = lineDist(u, v);
        // White where the logo has a grid square here; blue where the bar is solid.
        let white = 0;
        for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) if (ink(u - 0.28 + p * 0.187, v - 0.28 + q * 0.187) === 1) white++;
        if (white >= 4 && d >= 0.6) put(u * kx, v * ky);
        else if (ink(u, Math.max(v, b.top + 0.1)) === 2 && d >= LINE_CLEAR) put(u * kx, v * ky);
      }
    }
  }
  // The line, evenly between the rings, and the rings.
  const step = pitch / kx;
  for (let i = 0; i + 1 < NODES.length; i++) {
    const [ax, ay] = NODES[i];
    const [bx, by] = NODES[i + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const from = RING + step;
    const to = len - RING - step;
    const n = Math.max(1, Math.round((to - from) / step) + 1);
    for (let j = 0; j < n; j++) {
      const t = (n === 1 ? (from + to) / 2 : from + ((to - from) * j) / (n - 1)) / len;
      put((ax + (bx - ax) * t) * kx, (ay + (by - ay) * t) * ky);
    }
  }
  for (const [nx, ny] of NODES) {
    for (let j = 0; j < RING_DOTS; j++) {
      const a = ((j + 0.5) / RING_DOTS) * Math.PI * 2;
      put((nx + Math.cos(a) * RING) * kx, (ny + Math.sin(a) * RING) * ky);
    }
  }

  const n = hx.length;
  const byBucket = Array.from({ length: BUCKETS }, () => [] as number[]);
  const k = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    byBucket[Math.max(0, Math.min(BUCKETS - 1, Math.floor(((hx[i] - ox) / w) * BUCKETS)))].push(i);
    k[i] = 0.55 + Math.random() * 0.9;
  }
  return {
    n,
    hx: Float32Array.from(hx),
    hy: Float32Array.from(hy),
    x: Float32Array.from(hx),
    y: Float32Array.from(hy),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    k,
    byBucket,
    dot: Math.max(1.6, pitch * 0.46),
  };
}

export function DotLogo({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let field: Field | null = null;
    let color = "#5c5c5c"; // the dots' colour: the wrapper's (DotLogo.module.scss)
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let introAt = -1; // when the gathering started (ms), -1 before it has
    let introDone = still;
    let inView = false;
    let dead = false;
    // The pointer, in canvas pixels; its movement per frame.
    const ptr = { x: 0, y: 0, vx: 0, vy: 0, on: false, cx: -1, cy: -1 };

    const img = new Image();
    img.decoding = "async";
    img.src = SRC;

    const build = () => {
      if (!img.complete || !img.naturalWidth) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      const cr = cv.getBoundingClientRect();
      const wr = el.getBoundingClientRect();
      if (!w || !h || !cr.width) return;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(cr.width * dpr);
      cv.height = Math.round(cr.height * dpr);
      color = getComputedStyle(el).color || color;
      field = sample(img, w, h, wr.left - cr.left, wr.top - cr.top);
      el.setAttribute("data-dots", "");
      if (introAt < 0 && !introDone) scatter();
      draw(performance.now());
    };

    // Before the gathering: every dot thrown off its place.
    const scatter = () => {
      const f = field;
      if (!f) return;
      for (let i = 0; i < f.n; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 30 + Math.random() * Math.random() * 220;
        f.x[i] = f.hx[i] + Math.cos(a) * r * 1.3;
        f.y[i] = f.hy[i] + Math.sin(a) * r * 0.7 + 30;
        f.vx[i] = 0;
        f.vy[i] = 0;
      }
    };

    const alphaOf = (b: number, t: number) => {
      if (introDone) return 1;
      if (introAt < 0) return 0;
      return Math.min(1, Math.max(0, (t - introAt - b * STEP_MS) / FADE_MS));
    };

    const draw = (t: number) => {
      const f = field;
      if (!f) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cv.width / dpr, cv.height / dpr);
      const d = f.dot;
      ctx.fillStyle = color;
      for (let b = 0; b < BUCKETS; b++) {
        const a = alphaOf(b, t);
        if (a <= 0) continue;
        ctx.globalAlpha = a;
        for (const i of f.byBucket[b]) ctx.fillRect(f.x[i] - d / 2, f.y[i] - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
    };

    // One step of the dots; returns whether anything is still moving.
    const step = (t: number, s: number) => {
      const f = field;
      if (!f) return false;
      const spring = SPRING * s;
      const damp = Math.pow(DAMP, s);
      const r2 = RADIUS * RADIUS;
      let busy = false;
      // Which slices are free to move yet (all of them once gathered).
      const free = introDone ? BUCKETS : Math.max(0, Math.floor((t - introAt) / STEP_MS) + 1);
      for (let b = 0; b < Math.min(BUCKETS, free); b++) {
        for (const i of f.byBucket[b]) {
          let vx = f.vx[i] + (f.hx[i] - f.x[i]) * spring;
          let vy = f.vy[i] + (f.hy[i] - f.y[i]) * spring;
          if (ptr.on) {
            const dx = f.x[i] - ptr.x;
            const dy = f.y[i] - ptr.y;
            const q = dx * dx + dy * dy;
            if (q < r2) {
              const dist = Math.sqrt(q) || 1;
              const near = 1 - dist / RADIUS;
              const push = near * near * PUSH * f.k[i] * s;
              vx += (dx / dist) * push + ptr.vx * near * DRAG * f.k[i];
              vy += (dy / dist) * push + ptr.vy * near * DRAG * f.k[i];
            }
          }
          vx *= damp;
          vy *= damp;
          f.x[i] += vx * s;
          f.y[i] += vy * s;
          f.vx[i] = vx;
          f.vy[i] = vy;
          if (!busy && (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02 || Math.abs(f.hx[i] - f.x[i]) > 0.1 || Math.abs(f.hy[i] - f.y[i]) > 0.1)) busy = true;
        }
      }
      ptr.vx *= 0.5;
      ptr.vy *= 0.5;
      return busy;
    };

    const settle = () => {
      const f = field;
      if (!f) return;
      f.x.set(f.hx);
      f.y.set(f.hy);
      f.vx.fill(0);
      f.vy.fill(0);
    };

    const frame = (t: number) => {
      raf = 0;
      if (dead || !field) return;
      const s = last ? Math.min(2.5, (t - last) / (1000 / 60)) : 1;
      last = t;
      if (!introDone && introAt >= 0 && t - introAt > BUCKETS * STEP_MS + FADE_MS + 900) introDone = true;
      // The pointer's place on the canvas, kept current while the page scrolls under it.
      if (ptr.cx >= 0) {
        const r = cv.getBoundingClientRect();
        const nx = ptr.cx - r.left;
        const ny = ptr.cy - r.top;
        ptr.on = nx >= 0 && ny >= 0 && nx <= r.width && ny <= r.height;
        ptr.x = nx;
        ptr.y = ny;
      }
      const busy = step(t, s);
      draw(t);
      if (busy || ptr.on || !introDone) {
        raf = requestAnimationFrame(frame);
      } else {
        settle();
        draw(t);
        last = 0;
      }
    };
    const wake = () => {
      if (!raf && !dead && inView && !still) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (ptr.cx >= 0) {
        ptr.vx = Math.max(-40, Math.min(40, e.clientX - ptr.cx));
        ptr.vy = Math.max(-40, Math.min(40, e.clientY - ptr.cy));
      }
      ptr.cx = e.clientX;
      ptr.cy = e.clientY;
      const r = cv.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) wake();
    };
    const onLeave = () => {
      ptr.on = false;
      ptr.cx = -1;
      ptr.cy = -1;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          window.addEventListener("pointermove", onMove, { passive: true });
          document.documentElement.addEventListener("pointerleave", onLeave);
          if (!still && introAt < 0 && !introDone && field) {
            introAt = performance.now();
            wake();
          }
        } else {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          onLeave();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    let builtW = -1;
    const ro = new ResizeObserver(() => {
      // A new width: sample again at it (gathered, if the gathering has been seen).
      if (el.clientWidth === builtW) return;
      builtW = el.clientWidth;
      if (introAt >= 0) introDone = true;
      build();
      if (field && introDone) {
        settle();
        draw(performance.now());
      }
    });

    img
      .decode()
      .catch(() => undefined)
      .then(() => {
        if (dead) return;
        build();
        builtW = el.clientWidth;
        io.observe(el);
        ro.observe(el);
      });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrap} className={`${s.logo} ${className ?? ""}`}>
      <img src={SRC} alt="" width={327} height={35} loading="lazy" />
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
    </div>
  );
}
