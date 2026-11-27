// The industries "city", drawn on one canvas: a polished glass slab, six glass pillars
// on a ring around a low hub, light pulses running in along the connectors, and a
// camera that drifts slowly and leans toward the pointer. A single canvas layer
// replaces ~60 CSS 3D faces, each of which held its own GPU layer. The labels stay
// real DOM text; this module only places them over their pillars.

type Rgb = readonly [number, number, number];
type Pt = { x: number; y: number; d: number };
type Vec = { x: number; z: number };

export type CityOptions = {
  canvas: HTMLCanvasElement;
  /** One per pillar, in node order; each is placed with its bottom centre above its pillar. */
  labels: HTMLElement[];
  /** "One clear view", above the hub. */
  hubLabel: HTMLElement | null;
  /** Starting heights, 0–1 of the tallest. */
  heights: readonly number[];
  /** The tallest each pillar ever gets (0–1), so the camera frames every industry alike. */
  tallest: readonly number[];
  /** The outcome pillar, the one lit in the brand blue. */
  hot: number;
  /** False for reduced motion: no intro, drift or pulses; one still frame per change. */
  motion: boolean;
};

export type City = {
  setHeights: (heights: readonly number[]) => void;
  /** Tilt up from flat and raise the pillars (once). */
  intro: () => void;
  /** Pointer over the scene, -0.5…0.5 each way; null when it leaves. */
  setPointer: (p: { x: number; y: number } | null) => void;
  /** Draw only while the scene is on screen. */
  setRunning: (running: boolean) => void;
  destroy: () => void;
};

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

// World units: the slab is 2 × 2 (half-size 1) with its top on y = 0.
const SLAB_R = 0.16; // corner radius
const SLAB_T = 0.06; // thickness
const RING = 0.64; // radius of the pillar ring
const HW = 0.1; // pillar half-width
const HMAX = 1.04; // tallest pillar
const HUB_R = 0.2;
const HUB_H = 0.05;
const LEADER = 0.075; // gap between a pillar top and its label
const FLOOR = 0.16; // spacing of the faint floor lines on the pillars
const PLAQUE = 0.8; // "One clear view" sits on the slab this far in front of the hub
const GAP = 6; // px kept between labels

// Camera: orbit angle and elevation (degrees), distance, and the point it looks at.
const YAW = 30;
const PITCH = 38;
const PITCH_FLAT = 14; // where the intro starts
const DIST = 5.4;
const TARGET_Y = 0.3;
const DRIFT = 4.5; // slow idle sway, degrees
const DRIFT_PERIOD = 28; // seconds
const LEAN_YAW = 10; // pointer lean, degrees
const LEAN_PITCH = 4;

const MORPH = 1100; // ms for a pillar to change height
const STAGGER = 70;
const PULSE_PERIOD = 3.4; // seconds
const PULSE_RUN = 0.62; // share of the period a pulse spends travelling

// Pillar places, clockwise from the back of the scene as the camera sees it (90 =
// right). The outcome (the last node) stands at the back right; the two front pillars
// are kept low, so they never hide the labels behind them.
const PLACE = [90, 140, 220, 270, 325, 35];

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const rgba = (c: Rgb, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${clamp01(a).toFixed(3)})`;
const mid = (a: Pt, b: Pt) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

const BACK: Vec = { x: -Math.sin(YAW * DEG), z: -Math.cos(YAW * DEG) };
const RIGHT: Vec = { x: Math.cos(YAW * DEG), z: -Math.sin(YAW * DEG) };
const along = (back: number, right: number): Vec => ({
  x: back * BACK.x + right * RIGHT.x,
  z: back * BACK.z + right * RIGHT.z,
});
const SPOTS: Vec[] = PLACE.map((a) => along(RING * Math.cos(a * DEG), RING * Math.sin(a * DEG)));
const FRONT = along(-1, 0);
// Light comes from the upper left, behind the scene.
const LIGHT = (() => {
  const v = along(0.6, -0.8);
  const n = Math.hypot(v.x, v.z);
  return { x: v.x / n, z: v.z / n };
})();

// The slab's outline: a square with rounded corners, counter-clockwise.
const OUTLINE: Vec[] = [];
for (const [sx, sz, a0] of [
  [1, 1, 0],
  [-1, 1, 90],
  [-1, -1, 180],
  [1, -1, 270],
] as const) {
  for (let i = 0; i <= 6; i++) {
    const a = (a0 + i * 15) * DEG;
    OUTLINE.push({ x: sx * (1 - SLAB_R) + SLAB_R * Math.cos(a), z: sz * (1 - SLAB_R) + SLAB_R * Math.sin(a) });
  }
}

// Pillar corners and side faces: face i runs from corner i to corner i + 1.
const CORNERS = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
] as const;
const NORMALS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
] as const;

/** World → screen for a camera orbiting the scene centre. */
function projector(yaw: number, pitch: number, f: number, cx: number, cy: number) {
  const cy_ = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return (x: number, y: number, z: number): Pt => {
    const y0 = y - TARGET_Y;
    const x1 = x * cy_ - z * sy;
    const z1 = x * sy + z * cy_;
    const y2 = y0 * cp - z1 * sp;
    const z2 = y0 * sp + z1 * cp;
    const d = DIST - z2;
    const k = f / d;
    return { x: cx + x1 * k, y: cy - y2 * k, d };
  };
}

/** Indices of the outline edges that face the camera, as one run (the shape is convex). */
function frontRun(visible: boolean[]) {
  const n = visible.length;
  let start = visible.findIndex((v, i) => v && !visible[(i - 1 + n) % n]);
  if (start < 0) start = 0;
  const run: number[] = [];
  for (let i = 0; i < n && visible[(start + i) % n]; i++) run.push((start + i) % n);
  return run;
}

export function createCity(o: CityOptions): City {
  const { canvas, labels, hubLabel, hot, motion } = o;
  const ctx = canvas.getContext("2d");
  const noop: City = { setHeights() {}, intro() {}, setPointer() {}, setRunning() {}, destroy() {} };
  if (!ctx) return noop;

  const root = getComputedStyle(document.documentElement);
  const tone = (name: string, fallback: Rgb): Rgb => {
    const v = root.getPropertyValue(name).trim().split(/\s+/).map(Number);
    return v.length === 3 && v.every(Number.isFinite) ? [v[0], v[1], v[2]] : fallback;
  };
  // Minimal blue: the city is silver glass on graphite; only the outcome pillar (hot)
  // carries the brand blue.
  const RICH: Rgb = [196, 201, 210];
  const R100: Rgb = [242, 244, 247];
  const R300: Rgb = [210, 214, 221];
  const R400: Rgb = [170, 175, 185];
  const R700: Rgb = [88, 92, 100];
  const R900: Rgb = [30, 32, 37];
  const HRICH = tone("--rgb-rich", [61, 126, 255]);
  const H100 = tone("--rgb-rich-100", [214, 228, 255]);
  const H300 = tone("--rgb-rich-300", [150, 186, 255]);
  const H400 = tone("--rgb-rich-400", [92, 146, 255]);
  const WHITE: Rgb = [255, 255, 255];
  const BLACK: Rgb = [0, 0, 0];
  const SLAB: Rgb = [17, 18, 21];

  let W = 0;
  let H = 0;
  let dpr = 1;
  let F = 1;
  let CX = 0;
  let CY = 0;

  // Heights morph from `from` to `to`, each pillar starting a little after the last.
  const to = [...o.heights];
  const from = [...o.heights];
  const startAt = o.heights.map(() => -Infinity);
  // -Infinity: no intro (reduced motion); Infinity: waiting to start.
  let introAt = motion ? Infinity : -Infinity;

  let running = false;
  let raf = 0;
  let last = 0;
  let lean = { x: 0, y: 0 };
  let leanTo = { x: 0, y: 0 };
  let flash = 0;
  const lastPhase = o.heights.map(() => 0);
  const written = new Map<HTMLElement, string>();
  // Label sizes (measured when their text changes) and how far each is lifted to clear
  // its neighbours.
  let sizes = labels.map(() => ({ w: 0, h: 0 }));
  let hubSize = { w: 0, h: 0 };
  const lift = labels.map(() => 0);
  const measure = () => {
    sizes = labels.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
    hubSize = { w: hubLabel?.offsetWidth ?? 0, h: hubLabel?.offsetHeight ?? 0 };
  };

  const morph = (k: number, now: number) =>
    from[k] + (to[k] - from[k]) * easeInOut(clamp01((now - startAt[k]) / MORPH));
  const rise = (k: number, now: number) =>
    introAt === -Infinity ? 1 : introAt === Infinity ? 0 : easeOut(clamp01((now - introAt - 350 - k * 90) / 1250));
  const introProgress = (now: number) =>
    introAt === -Infinity ? 1 : introAt === Infinity ? 0 : clamp01((now - introAt) / 1600);

  /** Move a label's anchor (set in CSS: a pillar label's bottom centre, the plaque's centre) to a screen point. */
  const place = (el: HTMLElement | null, p: { x: number; y: number }, opacity: number) => {
    if (!el) return;
    const style = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)|${opacity.toFixed(2)}`;
    if (written.get(el) === style) return;
    written.set(el, style);
    el.style.transform = `translate3d(${Math.round(p.x)}px, ${Math.round(p.y)}px, 0)`;
    el.style.opacity = opacity.toFixed(2);
  };

  // Fit the scene's extremes, seen from the resting camera, into the panel with room
  // above for the labels.
  const fit = () => {
    const P = projector(YAW * DEG, PITCH * DEG, 1, 0, 0);
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    const add = (p: Pt) => {
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    };
    for (const v of OUTLINE) {
      add(P(v.x, 0, v.z));
      add(P(v.x, -SLAB_T, v.z));
    }
    SPOTS.forEach((s, k) => add(P(s.x, HMAX * o.tallest[k] + LEADER, s.z)));
    add(P(FRONT.x * (PLAQUE + 0.12), 0, FRONT.z * (PLAQUE + 0.12)));
    const left = W * 0.07;
    const right = W * 0.88;
    const top = Math.max(72, H * 0.13);
    const bottom = H * 0.86;
    F = Math.min((right - left) / (x1 - x0), (bottom - top) / (y1 - y0));
    CX = (left + right) / 2 - ((x0 + x1) / 2) * F;
    CY = (top + bottom) / 2 - ((y0 + y1) / 2) * F;
  };

  const resize = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    fit();
    measure();
  };

  const draw = (now: number, dt: number) => {
    if (!W || !H) return;
    const t = now / 1000;
    const intro = introProgress(now);
    const k0 = 1 - Math.exp(-dt / 350);
    lean = { x: lean.x + (leanTo.x - lean.x) * k0, y: lean.y + (leanTo.y - lean.y) * k0 };
    const yaw = (YAW + (motion ? DRIFT * Math.sin((t / DRIFT_PERIOD) * TAU) : 0) + lean.x) * DEG;
    const pitch = (PITCH_FLAT + (PITCH - PITCH_FLAT) * easeOut(intro) + lean.y) * DEG;
    const P = projector(yaw, pitch, F, CX, CY);
    const cam = { x: DIST * Math.cos(pitch) * Math.sin(yaw), z: DIST * Math.cos(pitch) * Math.cos(yaw) };
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const heights = SPOTS.map((_, k) => HMAX * morph(k, now) * rise(k, now));
    const grown = SPOTS.map((_, k) => rise(k, now));

    // Labels stand above their pillars. Where two would overlap, the higher one is
    // lifted clear of the other (eased, so labels glide rather than jump) and its pin
    // stretches to follow.
    const anchors = SPOTS.map((s, k) => P(s.x, heights[k] + LEADER, s.z));
    const plaque = P(FRONT.x * PLAQUE, 0, FRONT.z * PLAQUE);
    const boxes: { x0: number; x1: number; y0: number; y1: number }[] = [];
    if (hubSize.w) {
      boxes.push({
        x0: plaque.x - hubSize.w / 2,
        x1: plaque.x + hubSize.w / 2,
        y0: plaque.y - hubSize.h / 2,
        y1: plaque.y + hubSize.h / 2,
      });
    }
    const clear = anchors.map(() => 0);
    // Lowest labels are placed first and stay put. A label already lifted keeps giving
    // way until it is clearly lower, so two labels never swap places back and forth as
    // the camera sways.
    const rank = (k: number) => anchors[k].y - (lift[k] > 0.5 ? 40 : 0);
    [...anchors.keys()]
      .filter((k) => grown[k] > 0.05)
      .sort((a, b) => rank(b) - rank(a))
      .forEach((k) => {
        const { w, h } = sizes[k];
        const x0 = anchors[k].x - w / 2 - GAP;
        const x1 = anchors[k].x + w / 2 + GAP;
        let y = anchors[k].y;
        for (let moved = true; moved; ) {
          moved = false;
          for (const b of boxes) {
            if (x1 > b.x0 && x0 < b.x1 && y + GAP > b.y0 && y - h - GAP < b.y1) {
              y = b.y0 - GAP;
              moved = true;
            }
          }
        }
        boxes.push({ x0: x0 + GAP, x1: x1 - GAP, y0: y - h, y1: y });
        clear[k] = anchors[k].y - y;
      });
    const glide = motion ? 1 - Math.exp(-dt / 180) : 1;
    clear.forEach((v, k) => (lift[k] += (v - lift[k]) * glide));
    const pins = anchors.map((a, k) => ({ x: a.x, y: a.y - lift[k] }));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const path = (pts: { x: number; y: number }[]) => {
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath();
    };
    const line = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
    };
    // A soft round light (or shadow) lying on a horizontal plane.
    const pool = (x: number, y: number, z: number, r: number, stops: [number, string][]) => {
      const c = P(x, y, z);
      const a = P(x + r * cosY, y, z - r * sinY);
      const b = P(x + r * sinY, y, z + r * cosY);
      const rx = Math.max(1, Math.abs(a.x - c.x));
      const ry = Math.max(1, Math.abs(b.y - c.y));
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      stops.forEach(([at, col]) => g.addColorStop(at, col));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.restore();
    };

    // ---- The slab ----
    // A dark shadow and a faint graphite glow under it, on the panel.
    pool(0, -SLAB_T - 0.02, 0.12, 1.55, [
      [0, rgba(BLACK, 0.62)],
      [0.55, rgba(R900, 0.16)],
      [1, rgba(R900, 0)],
    ]);

    const top = OUTLINE.map((v) => P(v.x, 0, v.z));
    const bottom = OUTLINE.map((v) => P(v.x, -SLAB_T, v.z));
    const n = OUTLINE.length;
    const lit: number[] = [];
    const facing = OUTLINE.map((a, i) => {
      const b = OUTLINE[(i + 1) % n];
      const nx = b.z - a.z;
      const nz = -(b.x - a.x);
      const len = Math.hypot(nx, nz);
      lit[i] = 0.35 + 0.65 * Math.max(0, (nx * LIGHT.x + nz * LIGHT.z) / len);
      return nx * (cam.x - (a.x + b.x) / 2) + nz * (cam.z - (a.z + b.z) / 2) > 0;
    });
    const run = frontRun(facing);
    if (run.length) {
      // The edge facing us, as one band shaded by the light along its length.
      const tops = [...run.map((i) => top[i]), top[(run[run.length - 1] + 1) % n]];
      const bots = [...run.map((i) => bottom[i]), bottom[(run[run.length - 1] + 1) % n]];
      path([...tops, ...bots.reverse()]);
      const xs = tops.map((p) => p.x);
      const lo = Math.min(...xs);
      const hi = Math.max(...xs);
      const g = ctx.createLinearGradient(lo, 0, hi, 0);
      run.forEach((i, j) => {
        const at = hi > lo ? clamp01((tops[j].x - lo) / (hi - lo)) : 0;
        g.addColorStop(at, rgba(R700, 0.1 + 0.3 * lit[i]));
      });
      ctx.fillStyle = g;
      ctx.fill();
      ctx.beginPath();
      tops.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.strokeStyle = rgba(R300, 0.55);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      bots.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.strokeStyle = rgba(R700, 0.35);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // The polished top.
    path(top);
    ctx.fillStyle = rgba(SLAB, 0.95);
    ctx.fill();
    ctx.save();
    ctx.clip();

    pool(0, 0, 0, 1.15, [
      [0, rgba(RICH, 0.07)],
      [0.5, rgba(R900, 0.13)],
      [1, rgba(R900, 0)],
    ]);
    const sheenFrom = P(...xz(along(0.95, -0.95)));
    const sheenTo = P(...xz(along(-0.95, 0.95)));
    const sheen = ctx.createLinearGradient(sheenFrom.x, sheenFrom.y, sheenTo.x, sheenTo.y);
    sheen.addColorStop(0, rgba(WHITE, 0.075));
    sheen.addColorStop(0.42, rgba(WHITE, 0.012));
    sheen.addColorStop(1, rgba(R300, 0.05));
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);

    // Reflections of the pillars in the polished glass, fading with depth.
    SPOTS.forEach((s, k) => {
      const h = heights[k];
      if (h < 0.01) return;
      const isHot = k === hot;
      NORMALS.forEach(([nx, nz], i) => {
        const mx = s.x + nx * HW;
        const mz = s.z + nz * HW;
        if (nx * (cam.x - mx) + nz * (cam.z - mz) <= 0) return;
        const j = (i + 1) % 4;
        const a = P(s.x + CORNERS[i][0] * HW, 0, s.z + CORNERS[i][1] * HW);
        const b = P(s.x + CORNERS[j][0] * HW, 0, s.z + CORNERS[j][1] * HW);
        const depth = Math.min(h, 0.7);
        const a2 = P(s.x + CORNERS[i][0] * HW, -depth, s.z + CORNERS[i][1] * HW);
        const b2 = P(s.x + CORNERS[j][0] * HW, -depth, s.z + CORNERS[j][1] * HW);
        const g = ctx.createLinearGradient(mid(a, b).x, mid(a, b).y, mid(a2, b2).x, mid(a2, b2).y);
        g.addColorStop(0, rgba(isHot ? HRICH : R400, isHot ? 0.24 : 0.08));
        g.addColorStop(1, rgba(R400, 0));
        ctx.fillStyle = g;
        path([a, b, b2, a2]);
        ctx.fill();
      });
    });

    // A fine grid, brightest at the centre.
    const buckets: [Pt, Pt][][] = [[], [], [], [], []];
    for (let gi = -4; gi <= 4; gi++) {
      const c = gi * 0.2;
      for (let si = 0; si < 10; si++) {
        const u0 = -1 + si * 0.2;
        const u1 = u0 + 0.2;
        for (const [ax, az, bx, bz] of [
          [u0, c, u1, c],
          [c, u0, c, u1],
        ]) {
          const r = Math.hypot((ax + bx) / 2, (az + bz) / 2);
          const fade = 1 - r / 1.05;
          if (fade <= 0.04) continue;
          buckets[Math.min(4, Math.floor(fade * 5))].push([P(ax, 0, az), P(bx, 0, bz)]);
        }
      }
    }
    ctx.lineWidth = 1;
    buckets.forEach((segs, b) => {
      ctx.beginPath();
      segs.forEach(([p, q]) => {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
      });
      ctx.strokeStyle = rgba(R300, 0.02 + 0.026 * b);
      ctx.stroke();
    });

    const ring = (r: number) => {
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * TAU;
        const p = P(r * Math.cos(a), 0, r * Math.sin(a));
        if (i) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
      }
    };
    ring(0.92);
    ctx.strokeStyle = rgba(WHITE, 0.045);
    ctx.stroke();
    ring(RING);
    ctx.setLineDash([2, 7]);
    ctx.strokeStyle = rgba(WHITE, 0.13);
    ctx.stroke();
    ctx.setLineDash([]);
    ring(HUB_R + 0.11);
    ctx.strokeStyle = rgba(R300, 0.22 * intro);
    ctx.stroke();

    // Light pooled round the hub; contact shadows and spilled light at each pillar.
    pool(0, 0, 0, 0.56, [
      [0, rgba(RICH, (0.12 + 0.1 * flash) * intro)],
      [0.55, rgba(R900, 0.14 * intro)],
      [1, rgba(R900, 0)],
    ]);
    SPOTS.forEach((s, k) => {
      const isHot = k === hot;
      const level = heights[k] / HMAX;
      pool(s.x, 0, s.z, 0.24, [
        [0, rgba(BLACK, 0.5 * grown[k])],
        [1, rgba(BLACK, 0)],
      ]);
      pool(s.x, 0, s.z, isHot ? 0.5 : 0.3, [
        [0, rgba(isHot ? HRICH : RICH, (isHot ? 0.3 : 0.07) * level)],
        [0.6, rgba(R900, (isHot ? 0.13 : 0.05) * level)],
        [1, rgba(R900, 0)],
      ]);
    });

    // Connectors into the hub, and the light pulses running along them.
    const ends = SPOTS.map((s) => {
      const len = Math.hypot(s.x, s.z);
      const ux = s.x / len;
      const uz = s.z / len;
      return {
        a: { x: s.x - ux * HW * 1.4, z: s.z - uz * HW * 1.4 },
        b: { x: ux * (HUB_R + 0.04), z: uz * (HUB_R + 0.04) },
      };
    });
    ends.forEach(({ a, b }, k) => {
      const isHot = k === hot;
      const pa = P(a.x, 0, a.z);
      const pb = P(b.x, 0, b.z);
      const g = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
      g.addColorStop(0, rgba(isHot ? H400 : R400, (isHot ? 0.3 : 0.1) * grown[k]));
      g.addColorStop(1, rgba(isHot ? H300 : R300, (isHot ? 0.72 : 0.36) * grown[k]));
      ctx.strokeStyle = g;
      ctx.lineWidth = isHot ? 1.6 : 1.1;
      line(pa, pb);
      ctx.stroke();
    });
    // A line out to the "One clear view" plaque in front of the hub.
    const plaqueFrom = P(FRONT.x * (HUB_R + 0.04), 0, FRONT.z * (HUB_R + 0.04));
    const plaqueLine = ctx.createLinearGradient(plaqueFrom.x, plaqueFrom.y, plaque.x, plaque.y);
    plaqueLine.addColorStop(0, rgba(R300, 0.55 * intro));
    plaqueLine.addColorStop(1, rgba(R400, 0.18 * intro));
    ctx.strokeStyle = plaqueLine;
    ctx.lineWidth = 1;
    line(plaqueFrom, plaque);
    ctx.stroke();
    if (motion && intro >= 1) {
      ctx.globalCompositeOperation = "lighter";
      ends.forEach(({ a, b }, k) => {
        const phase = (((t + k * 0.57) % PULSE_PERIOD) + PULSE_PERIOD) % PULSE_PERIOD / PULSE_PERIOD;
        if (lastPhase[k] < PULSE_RUN && phase >= PULSE_RUN) flash = Math.max(flash, k === hot ? 1 : 0.55);
        lastPhase[k] = phase;
        if (phase >= PULSE_RUN || heights[k] < 0.05) return;
        const u = easeInOut(phase / PULSE_RUN);
        const fade = Math.sin(Math.PI * (phase / PULSE_RUN));
        const head = P(a.x + (b.x - a.x) * u, 0, a.z + (b.z - a.z) * u);
        const tu = Math.max(0, u - 0.24);
        const tail = P(a.x + (b.x - a.x) * tu, 0, a.z + (b.z - a.z) * tu);
        const g = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        g.addColorStop(0, rgba(R400, 0));
        g.addColorStop(1, rgba(R300, 0.8 * fade));
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        line(tail, head);
        ctx.stroke();
        const glow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 8);
        glow.addColorStop(0, rgba(R300, 0.85 * fade));
        glow.addColorStop(0.4, rgba(R400, 0.35 * fade));
        glow.addColorStop(1, rgba(RICH, 0));
        ctx.fillStyle = glow;
        ctx.fillRect(head.x - 8, head.y - 8, 16, 16);
      });
      ctx.globalCompositeOperation = "source-over";
    }
    flash *= Math.exp(-dt / 650);
    ctx.restore();

    // The top's rim.
    path(top);
    ctx.strokeStyle = rgba(WHITE, 0.09);
    ctx.lineWidth = 1;
    ctx.stroke();

    // ---- Pillars and the hub, far to near ----
    const drawPillar = (k: number) => {
      const s = SPOTS[k];
      const h = heights[k];
      if (h < 0.004) return;
      const isHot = k === hot;
      const base = CORNERS.map(([sx, sz]) => P(s.x + sx * HW, 0, s.z + sz * HW));
      const head = CORNERS.map(([sx, sz]) => P(s.x + sx * HW, h, s.z + sz * HW));
      const faces = NORMALS.map(([nx, nz], i) => ({
        i,
        facing: nx * (cam.x - (s.x + nx * HW)) + nz * (cam.z - (s.z + nz * HW)) > 0,
        lit: 0.55 + 0.45 * Math.max(0, nx * LIGHT.x + nz * LIGHT.z),
      }));

      const face = (i: number, strength: number) => {
        const j = (i + 1) % 4;
        const mb = mid(base[i], base[j]);
        const mt = mid(head[i], head[j]);
        const g = ctx.createLinearGradient(mb.x, mb.y, mt.x, mt.y);
        if (isHot) {
          g.addColorStop(0, rgba(HRICH, 0.52 * strength));
          g.addColorStop(0.68, rgba(H400, 0.28 * strength));
          g.addColorStop(1, rgba(H300, 0.46 * strength));
        } else {
          g.addColorStop(0, rgba(R700, 0.34 * strength));
          g.addColorStop(0.72, rgba(R300, 0.09 * strength));
          g.addColorStop(1, rgba(WHITE, 0.2 * strength));
        }
        ctx.fillStyle = g;
        path([base[i], base[j], head[j], head[i]]);
        ctx.fill();
      };

      // Glass: the far sides first, then the light inside, then the near sides.
      faces.filter((f) => !f.facing).forEach((f) => face(f.i, 0.42 * f.lit));

      const c0 = P(s.x, 0.03, s.z);
      const c1 = P(s.x, Math.max(0.03, h - 0.035), s.z);
      const width = Math.hypot(base[0].x - base[2].x, base[0].y - base[2].y);
      ctx.globalCompositeOperation = "lighter";
      const halo = ctx.createLinearGradient(c0.x, c0.y, c1.x, c1.y);
      halo.addColorStop(0, rgba(RICH, 0));
      halo.addColorStop(1, rgba(isHot ? HRICH : RICH, isHot ? 0.34 : 0.08));
      ctx.strokeStyle = halo;
      ctx.lineWidth = Math.max(3, width * 0.32);
      line(c0, c1);
      ctx.stroke();
      const core = ctx.createLinearGradient(c0.x, c0.y, c1.x, c1.y);
      core.addColorStop(0, rgba(R400, 0.08));
      core.addColorStop(1, rgba(isHot ? H100 : R300, isHot ? 0.9 : 0.5));
      ctx.strokeStyle = core;
      ctx.lineWidth = isHot ? 1.8 : 1.3;
      line(c0, c1);
      ctx.stroke();
      ctx.globalCompositeOperation = "source-over";

      faces.filter((f) => f.facing).forEach((f) => face(f.i, f.lit));

      // Faint floor lines on the near sides, so heights can be read and compared.
      ctx.beginPath();
      faces
        .filter((f) => f.facing)
        .forEach(({ i }) => {
          const j = (i + 1) % 4;
          for (let y = FLOOR; y < h - 0.05; y += FLOOR) {
            const p = P(s.x + CORNERS[i][0] * HW, y, s.z + CORNERS[i][1] * HW);
            const q = P(s.x + CORNERS[j][0] * HW, y, s.z + CORNERS[j][1] * HW);
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
          }
        });
      ctx.strokeStyle = rgba(isHot ? H100 : WHITE, isHot ? 0.12 : 0.055);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Vertical edges: the near corner brightest, the outline next, the far ones faint.
      CORNERS.forEach((_, c) => {
        const near = faces[c].facing;
        const prev = faces[(c + 3) % 4].facing;
        const lift = near && prev ? 0.6 : near || prev ? 0.36 : 0.1;
        const g = ctx.createLinearGradient(base[c].x, base[c].y, head[c].x, head[c].y);
        g.addColorStop(0, rgba(isHot ? H300 : WHITE, 0.05));
        g.addColorStop(1, rgba(isHot ? H100 : WHITE, lift));
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        line(base[c], head[c]);
        ctx.stroke();
      });

      // The cap catches the light.
      const far = head.reduce((a, b) => (b.d > a.d ? b : a));
      const near = head.reduce((a, b) => (b.d < a.d ? b : a));
      const cap = ctx.createLinearGradient(far.x, far.y, near.x, near.y);
      cap.addColorStop(0, rgba(isHot ? H100 : WHITE, isHot ? 0.6 : 0.3));
      cap.addColorStop(1, rgba(isHot ? H300 : R300, isHot ? 0.32 : 0.1));
      ctx.fillStyle = cap;
      path(head);
      ctx.fill();
      ctx.strokeStyle = rgba(isHot ? H100 : WHITE, isHot ? 0.85 : 0.55);
      ctx.lineWidth = 1.15;
      ctx.stroke();
      if (isHot) {
        const c = P(s.x, h, s.z);
        ctx.globalCompositeOperation = "lighter";
        const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, width * 0.9);
        glow.addColorStop(0, rgba(HRICH, 0.34));
        glow.addColorStop(1, rgba(HRICH, 0));
        ctx.fillStyle = glow;
        ctx.fillRect(c.x - width, c.y - width, width * 2, width * 2);
        ctx.globalCompositeOperation = "source-over";
      }

      // A pin up to the label.
      ctx.strokeStyle = rgba(isHot ? H300 : WHITE, 0.38 * grown[k]);
      ctx.lineWidth = 1;
      line(P(s.x, h, s.z), pins[k]);
      ctx.stroke();
    };

    const drawHub = () => {
      const N = 48;
      const ringAt = (y: number, r: number) =>
        Array.from({ length: N }, (_, i) => {
          const a = (i / N) * TAU;
          return P(r * Math.cos(a), y, r * Math.sin(a));
        });
      const upper = ringAt(HUB_H, HUB_R);
      const lower = ringAt(0, HUB_R);
      const sides = upper.map((_, i) => {
        const a = ((i + 0.5) / N) * TAU;
        const nx = Math.cos(a);
        const nz = Math.sin(a);
        return nx * (cam.x - HUB_R * nx) + nz * (cam.z - HUB_R * nz) > 0;
      });
      const run = frontRun(sides);
      if (run.length) {
        const tops = [...run.map((i) => upper[i]), upper[(run[run.length - 1] + 1) % N]];
        const bots = [...run.map((i) => lower[i]), lower[(run[run.length - 1] + 1) % N]];
        path([...tops, ...bots.reverse()]);
        ctx.fillStyle = rgba(R700, 0.62 * intro);
        ctx.fill();
      }
      const c = P(0, HUB_H, 0);
      const xs = upper.map((p) => p.x);
      const ys = upper.map((p) => p.y);
      const rx = (Math.max(...xs) - Math.min(...xs)) / 2;
      const ry = (Math.max(...ys) - Math.min(...ys)) / 2;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, rgba(R300, (0.34 + 0.2 * flash) * intro));
      g.addColorStop(0.55, rgba(RICH, (0.2 + 0.1 * flash) * intro));
      g.addColorStop(1, rgba(R700, 0.42 * intro));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.fill();
      ctx.lineWidth = 1.2 / Math.max(0.2, ry / rx);
      ctx.strokeStyle = rgba(R300, 0.7 * intro);
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = rgba(R100, 0.3 * intro);
      ctx.beginPath();
      ctx.arc(0, 0, rx * 0.55, 0, TAU);
      ctx.stroke();
      ctx.restore();
    };

    const order = [
      ...SPOTS.map((s, k) => ({ k, d: P(s.x, 0, s.z).d })),
      { k: -1, d: P(0, 0, 0).d },
    ].sort((a, b) => b.d - a.d);
    order.forEach(({ k }) => (k < 0 ? drawHub() : drawPillar(k)));

    // ---- Labels ----
    labels.forEach((el, k) => place(el, pins[k], clamp01((grown[k] - 0.55) / 0.45)));
    place(hubLabel, plaque, clamp01((intro - 0.55) / 0.45));
  };

  const tick = (now: number) => {
    raf = running ? requestAnimationFrame(tick) : 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    draw(now, dt);
  };

  const redraw = () => {
    if (motion && running) return; // the loop is drawing anyway
    draw(performance.now(), 16);
  };

  let alive = true;
  resize();
  const observer = new ResizeObserver(() => {
    resize();
    redraw();
  });
  observer.observe(canvas);
  // Labels change size once the web fonts arrive.
  void document.fonts?.ready.then(() => {
    if (!alive) return;
    measure();
    redraw();
  });
  // Re-render at the new pixel ratio when the window moves to a screen with another scale.
  let ratio: MediaQueryList | null = null;
  const onRatio = () => {
    resize();
    redraw();
    watchRatio();
  };
  const watchRatio = () => {
    ratio?.removeEventListener("change", onRatio);
    ratio = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    ratio.addEventListener("change", onRatio);
  };
  watchRatio();

  return {
    setHeights(heights) {
      const now = performance.now();
      heights.forEach((v, k) => {
        from[k] = motion ? morph(k, now) : v;
        to[k] = v;
        startAt[k] = motion ? now + k * STAGGER : -Infinity;
      });
      measure(); // the labels have new text
      redraw();
    },
    intro() {
      if (introAt === Infinity) introAt = performance.now();
    },
    setPointer(p) {
      leanTo = p && motion ? { x: p.x * LEAN_YAW, y: -p.y * LEAN_PITCH } : { x: 0, y: 0 };
    },
    setRunning(on) {
      if (on === running) return;
      running = on;
      if (!on) {
        cancelAnimationFrame(raf);
        raf = 0;
        return;
      }
      last = 0;
      if (motion) raf = requestAnimationFrame(tick);
      else draw(performance.now(), 16);
    },
    destroy() {
      alive = false;
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      ratio?.removeEventListener("change", onRatio);
      [...labels, hubLabel].forEach((el) => {
        el?.style.removeProperty("transform");
        el?.style.removeProperty("opacity");
      });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

function xz(v: Vec): [number, number, number] {
  return [v.x, 0, v.z];
}
