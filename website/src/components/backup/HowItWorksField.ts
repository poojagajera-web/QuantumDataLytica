// "Distillation" for How it works: a wall of 112 small reports (every one a real kind of
// report, drawn small: bar charts, lines, tables, donuts, figures, pages, sheets,
// progress), a lens that reads them column by column, each read report giving up its one
// data point to a single trend, three reports that matter kept lit, and the trend
// condensing into one answer. Seeded, so the server's static picture and the canvas match.

function seeded(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
    return t / 4294967296;
  };
}

// Rounded so the server and the browser print identical numbers.
const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** The field's layout size at 1920 (the static SVG's viewBox): the whole stage. */
export const VIEW = { w: 1728, h: 450 };

// ---------- The wall ----------
/** 16 × 7 = 112 reports, gaps in px, the wall's height as a share of the stage. */
export const COLS = 16;
export const ROWS = 7;
export const GX = 12;
export const GY = 10;
export const WALL_H = 0.86;
export const REPORTS = COLS * ROWS;

/** The three reports that matter (column, row): sales, stock, supplier. */
export const SIG_CARDS: [number, number][] = [
  [3, 1],
  [9, 2],
  [13, 5],
];

type Kind = "bars" | "line" | "table" | "donut" | "kpi" | "doc" | "sheet" | "gauge";
const KINDS: Kind[] = ["bars", "line", "table", "donut", "kpi", "doc", "sheet", "gauge"];
const FIGS = ["2,481", "$48.2K", "62%", "4.6", "1,284", "+8.4%", "342", "98%", "$912", "7/7", "3.1K", "17.5"];

export type Card = {
  c: number;
  r: number;
  kind: Kind;
  /** Seeded values in 0–1 for the card's drawing (bars, line points, fractions). */
  v: number[];
  /** Its main mark brighter (silver) than the rest. */
  accent: boolean;
  /** A small live dot that pulses (a few cards). */
  live: boolean;
  fig: string;
};

export const CARDS: Card[] = (() => {
  const rand = seeded(23);
  const out: Card[] = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const v = Array.from({ length: 8 }, () => r3(rand()));
      const a = rand();
      const l = rand();
      const f = rand();
      let kind = KINDS[(c * 5 + r * 3 + ((c * r) % 3)) % KINDS.length];
      const sig = SIG_CARDS.findIndex(([sc, sr]) => sc === c && sr === r);
      if (sig >= 0) kind = (["line", "gauge", "table"] as Kind[])[sig];
      out.push({ c, r, kind, v, accent: a < 0.14 || sig >= 0, live: l < 0.09, fig: FIGS[Math.floor(f * FIGS.length)] });
    }
  }
  return out;
})();

/** A card's box in px for a stage of w × h. */
export function cardBox(c: number, r: number, w: number, h: number) {
  const cw = (w - (COLS - 1) * GX) / COLS;
  const ch = (h * WALL_H - (ROWS - 1) * GY) / ROWS;
  return { x: c * (cw + GX), y: r * (ch + GY), w: cw, h: ch };
}

/** A column's centre, 0–1 across the stage (near enough at any width). */
export const colAt = (c: number) => (c + 0.5) / COLS;

// ---------- The trend ----------
/** One point per report: where it settles on the trend (tx, ty in 0–1). */
export type Signal = { tx: number; ty: number; ph: number };

/** The trend the read reports settle on (y in 0–1, down), u from 0 to 1. */
const trendY = (u: number) => 0.82 - 0.6 * Math.pow(u, 1.5) + 0.035 * Math.sin(u * 11 + 0.6);

/** Report j (column-major, so the points fall within their own column) on the trend. */
export const SIGNAL: Signal[] = (() => {
  const rand = seeded(7);
  return Array.from({ length: REPORTS }, (_, j) => {
    const u = j / (REPORTS - 1);
    return { tx: r3(0.03 + 0.94 * u), ty: r3(trendY(u)), ph: r3(rand() * 6.283) };
  });
})();

/** The point everything condenses into, mid-stage: where the answer forms. */
export const INSIGHT = 56;

export const BASELINE = 0.95;
export const TICKS = 48;

/** The lens's position across the field (0–1 of its width) for a sweep value. */
export const lensAt = (lens: number) => -0.05 + lens * 1.1;

export type FieldState = {
  /** 0–1: the wall rising in as the section scrolls up. */
  appear: number;
  /** 0–1: the lens sweeping left to right. */
  lens: number;
  /** 0–1: the baseline and its ticks, drawn in behind the lens. */
  grid: number;
  /** 0–1: the wall falling away and the trend condensing into the insight. */
  condense: number;
  /** 0–1: light where the answer forms. */
  bloom: number;
};

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Ctx = CanvasRenderingContext2D;

/** One report, small: its frame, a title stub, and its kind's mark. */
function drawCard(g: Ctx, card: Card, b: { x: number; y: number; w: number; h: number }, font: string, bright: string) {
  const { x, y, w, h } = b;
  const { v } = card;
  const ink = (a: number) => `rgb(255 255 255 / ${a})`;
  const mark = card.accent ? bright : ink(0.42);
  // Frame: a faint graphite fill and a hairline.
  g.beginPath();
  g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, 6);
  g.fillStyle = ink(0.03);
  g.fill();
  g.strokeStyle = ink(0.11);
  g.lineWidth = 1;
  g.stroke();
  // Header: a title stub and a small menu dot.
  const px = x + 8;
  g.fillStyle = ink(0.34);
  g.fillRect(px, y + 8, 22 + v[7] * 22, 2.5);
  g.fillStyle = ink(0.22);
  g.beginPath();
  g.arc(x + w - 10, y + 9.25, 1.4, 0, 6.283);
  g.fill();
  const top = y + 17;
  const bottom = y + h - 7;
  const inner = w - 16;
  switch (card.kind) {
    case "bars": {
      const n = 7;
      const bw = (inner - (n - 1) * 3.5) / n;
      for (let i = 0; i < n; i++) {
        const bh = (bottom - top) * (0.25 + 0.75 * v[i]);
        g.fillStyle = i === 5 ? mark : ink(0.2);
        g.fillRect(px + i * (bw + 3.5), bottom - bh, bw, bh);
      }
      break;
    }
    case "line": {
      const pts = v.map((p, i) => [px + (i / 7) * inner, bottom - (bottom - top) * (0.15 + 0.8 * (0.5 * p + 0.5 * (i / 7)))]);
      g.beginPath();
      pts.forEach(([lx, ly], i) => (i ? g.lineTo(lx, ly) : g.moveTo(lx, ly)));
      g.lineTo(px + inner, bottom);
      g.lineTo(px, bottom);
      g.closePath();
      g.fillStyle = ink(0.05);
      g.fill();
      g.beginPath();
      pts.forEach(([lx, ly], i) => (i ? g.lineTo(lx, ly) : g.moveTo(lx, ly)));
      g.strokeStyle = card.accent ? bright : ink(0.42);
      g.lineWidth = 1.2;
      g.stroke();
      const [ex, ey] = pts[pts.length - 1];
      g.fillStyle = card.accent ? bright : ink(0.6);
      g.beginPath();
      g.arc(ex, ey, 1.8, 0, 6.283);
      g.fill();
      break;
    }
    case "table": {
      const rows = 4;
      const rh = (bottom - top) / rows;
      for (let i = 0; i < rows; i++) {
        const ry = top + i * rh + rh / 2 - 1;
        g.fillStyle = ink(i ? 0.2 : 0.32);
        g.fillRect(px, ry, inner * (0.3 + 0.1 * v[i]), 2);
        g.fillRect(px + inner * 0.5, ry, inner * 0.18, 2);
        g.fillStyle = i === 2 && card.accent ? bright : ink(i ? 0.2 : 0.32);
        g.fillRect(px + inner * 0.78, ry, inner * 0.22, 2);
        if (i) {
          g.fillStyle = ink(0.06);
          g.fillRect(px, top + i * rh, inner, 1);
        }
      }
      break;
    }
    case "donut": {
      const cy = (top + bottom) / 2 + 1;
      // (Never below 2: on short screens the report is small, and a negative radius throws.)
      const rr = Math.max(2, Math.min(11, (bottom - top) / 2));
      const cx = px + rr + 1;
      g.lineWidth = 3.5;
      g.strokeStyle = ink(0.1);
      g.beginPath();
      g.arc(cx, cy, rr - 2, 0, 6.283);
      g.stroke();
      g.strokeStyle = mark;
      g.beginPath();
      g.arc(cx, cy, rr - 2, -1.571, -1.571 + 6.283 * (0.45 + 0.4 * v[0]));
      g.stroke();
      for (let i = 0; i < 3; i++) {
        const ly = top + 3 + i * 8;
        g.fillStyle = ink(i ? 0.18 : 0.3);
        g.fillRect(cx + rr + 8, ly, 4, 2.5);
        g.fillRect(cx + rr + 16, ly, (inner - rr * 2 - 18) * (0.5 + 0.4 * v[i + 1]), 2.5);
      }
      break;
    }
    case "kpi": {
      g.fillStyle = card.accent ? bright : ink(0.62);
      g.font = `500 15px ${font}`;
      g.textAlign = "left";
      g.textBaseline = "alphabetic";
      g.fillText(card.fig, px, bottom - 6);
      g.fillStyle = ink(0.2);
      g.fillRect(px, bottom - 2, inner * 0.6, 2);
      // A small rising mark.
      g.fillStyle = ink(0.34);
      g.beginPath();
      g.moveTo(x + w - 14, bottom - 9);
      g.lineTo(x + w - 9, bottom - 15);
      g.lineTo(x + w - 4, bottom - 9);
      g.closePath();
      g.fill();
      break;
    }
    case "doc": {
      // A page with its corner folded, and lines of text beside it.
      const pw = 15;
      const ph = bottom - top;
      g.strokeStyle = ink(0.28);
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(px + 0.5, top + 0.5);
      g.lineTo(px + pw - 4.5, top + 0.5);
      g.lineTo(px + pw + 0.5, top + 5.5);
      g.lineTo(px + pw + 0.5, top + ph - 0.5);
      g.lineTo(px + 0.5, top + ph - 0.5);
      g.closePath();
      g.stroke();
      g.fillStyle = card.accent ? bright : ink(0.3);
      g.fillRect(px + 3, top + ph - 8, pw - 6, 3);
      for (let i = 0; i < 4; i++) {
        g.fillStyle = ink(0.2);
        g.fillRect(px + pw + 8, top + 2 + i * 7, (inner - pw - 8) * (0.55 + 0.45 * v[i]), 2);
      }
      break;
    }
    case "sheet": {
      const cols = 5;
      const rows = 3;
      const cw = inner / cols;
      const rh = (bottom - top) / rows;
      const hi = Math.floor(v[0] * cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const cx = px + (i % cols) * cw;
        const cy = top + Math.floor(i / cols) * rh;
        if (i === hi) {
          g.fillStyle = card.accent ? bright : ink(0.3);
          g.fillRect(cx + 1, cy + 1, cw - 2, rh - 2);
        }
      }
      g.fillStyle = ink(0.08);
      for (let i = 0; i <= cols; i++) g.fillRect(px + i * cw, top, 1, bottom - top);
      for (let i = 0; i <= rows; i++) g.fillRect(px, top + i * rh, inner, 1);
      break;
    }
    case "gauge": {
      for (let i = 0; i < 3; i++) {
        const gy = top + 3 + i * ((bottom - top - 4) / 3);
        g.fillStyle = ink(0.08);
        g.fillRect(px, gy, inner, 3);
        g.fillStyle = i === 1 ? mark : ink(0.32);
        g.fillRect(px, gy, inner * (0.2 + 0.75 * v[i]), 3);
      }
      break;
    }
  }
}

/**
 * Draws the field on one canvas. The 112 reports are drawn once, off screen, twice:
 * lit, and read (a faint outline). A frame is then a few image draws per column (lit
 * ahead of the lens, read behind it), the three reports that matter, and the points.
 * Runs a frame loop only while `watch` is on screen; scroll-driven values live in
 * `state` and are read on the next frame.
 */
export class DistillField {
  state: FieldState = { appear: 0, lens: 0, grid: 0, condense: 0, bloom: 0 };

  private ctx: Ctx;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private raf = 0;
  private px = 0;
  private py = 0;
  private tx = 0;
  private ty = 0;
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private c: { signal: string; line: string; lens: string; deep: string; teal: string; accent: string };
  private font: string;
  private lit: HTMLCanvasElement | null = null;
  private read: HTMLCanvasElement | null = null;
  private xs = new Float32Array(REPORTS);
  private ys = new Float32Array(REPORTS);
  private alive = true;

  constructor(
    private canvas: HTMLCanvasElement,
    watch: Element,
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("DistillField: no 2D context");
    this.ctx = ctx;
    const css = getComputedStyle(canvas);
    const rgb = (name: string) => `rgb(${css.getPropertyValue(name).trim()})`;
    // Graphite, silver and white; blue only for the one point the answer stands on.
    this.c = {
      signal: "rgb(232 237 245)",
      line: "rgb(200 208 222)",
      lens: "rgb(255 255 255)",
      deep: "255 255 255",
      teal: "244 247 251",
      accent: rgb("--rgb-rich-400"),
    };
    this.font = getComputedStyle(document.body).fontFamily;
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? this.start() : this.stop()));
    this.io.observe(watch);
    this.resize();
    // The figures are set in the site's font: draw the wall again once it has loaded.
    document.fonts?.ready.then(() => this.alive && this.bake());
  }

  /** Pointer position, -0.5 to 0.5 across the viewport. */
  point(nx: number, ny: number) {
    this.tx = nx;
    this.ty = ny;
  }

  destroy() {
    this.alive = false;
    this.stop();
    this.ro.disconnect();
    this.io.disconnect();
    this.lit = this.read = null;
  }

  private start() {
    if (this.raf) return;
    const loop = (now: number) => {
      this.draw(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.bake();
  }

  /** Draws the wall once, lit and read, off screen. */
  private bake() {
    const { w, h, dpr } = this;
    if (!w || !h) return;
    const make = (draw: (g: Ctx) => void) => {
      const cv = document.createElement("canvas");
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * WALL_H * dpr + 2 * dpr);
      const g = cv.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(g);
      return cv;
    };
    this.lit = make((g) => {
      for (const card of CARDS) drawCard(g, card, cardBox(card.c, card.r, w, h), this.font, this.c.line);
    });
    this.read = make((g) => {
      g.strokeStyle = "rgb(255 255 255 / 0.075)";
      g.lineWidth = 1;
      for (const card of CARDS) {
        const b = cardBox(card.c, card.r, w, h);
        g.beginPath();
        g.roundRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1, 6);
        g.stroke();
      }
    });
    this.draw(performance.now());
  }

  private draw(now: number) {
    // Moving the window to a screen with another scale: redraw at the new density.
    if (Math.min(window.devicePixelRatio || 1, 2) !== this.dpr) {
      this.resize();
      return;
    }
    const { ctx, w, h, state: st, c, dpr, lit, read } = this;
    if (!w || !h) return;
    const t = now / 1000;
    this.px += (this.tx - this.px) * 0.05;
    this.py += (this.ty - this.py) * 0.05;
    const lensX = lensAt(st.lens);
    const lx = lensX * w;
    const k = inOut(clamp(st.condense));
    // The wall falls away as the trend begins to gather: from the edges in.
    const fall = clamp(st.condense / 0.55);
    const ox = this.px * 10;
    const oy = this.py * 6;
    ctx.clearRect(0, 0, w, h);

    // The baseline and its ticks, engraved behind the lens.
    if (st.grid > 0.005) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, clamp(lensX) * w, h);
      ctx.clip();
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = 0.14 * st.grid;
      const by = Math.round(BASELINE * h);
      ctx.fillRect(0, by, w, 1);
      for (let i = 1; i < TICKS; i++) {
        const tall = i % 6 === 0;
        ctx.fillRect(Math.round((i / TICKS) * w), by - (tall ? 7 : 4), 1, tall ? 7 : 4);
      }
      ctx.restore();
    }

    // The wall, a column at a time: lit ahead of the lens, read (an outline) behind it.
    // It rises in as a wave from the left, and falls away from the edges in.
    const colState: { a: number; read: number; y: number }[] = [];
    if (lit && read) {
      const sh = lit.height;
      for (let col = 0; col < COLS; col++) {
        const b = cardBox(col, 0, w, h);
        const ap = smooth(st.appear * 1.7 - (col / (COLS - 1)) * 0.7);
        const edge = Math.abs(col - (COLS - 1) / 2) / ((COLS - 1) / 2);
        const fa = smooth(fall * 1.8 - (1 - edge) * 0.8);
        const a = ap * (1 - fa);
        const rd = smooth((lensX - colAt(col)) / 0.035 + 0.5);
        const y = (1 - ap) * 34 + fa * 26 + oy;
        colState.push({ a, read: rd, y });
        if (a < 0.004) continue;
        const sx = Math.max(0, b.x - 1);
        const sw = Math.min(w, b.x + b.w + 1) - sx;
        if (rd < 0.999) {
          ctx.globalAlpha = a * (1 - rd);
          ctx.drawImage(lit, sx * dpr, 0, sw * dpr, sh, sx + ox, y, sw, sh / dpr);
        }
        if (rd > 0.001) {
          ctx.globalAlpha = a * rd;
          ctx.drawImage(read, sx * dpr, 0, sw * dpr, sh, sx + ox, y, sw, sh / dpr);
        }
      }

      // A slow sheen across the lit reports (only where something is drawn).
      const sweep = ((t * 0.09) % 1.6) - 0.3;
      if (sweep > -0.25 && sweep < 1.25) {
        const sxp = sweep * w;
        const g = ctx.createLinearGradient(sxp - 140, 0, sxp + 140, h * 0.4);
        g.addColorStop(0, "rgb(255 255 255 / 0)");
        g.addColorStop(0.5, "rgb(255 255 255 / 0.05)");
        g.addColorStop(1, "rgb(255 255 255 / 0)");
        ctx.save();
        ctx.globalCompositeOperation = "source-atop";
        ctx.globalAlpha = st.appear * (1 - fall);
        ctx.fillStyle = g;
        ctx.fillRect(Math.max(lx, sxp - 200), 0, 400, h * WALL_H + 4);
        ctx.restore();
      }

      // The three reports that matter stay lit once read, ringed in silver.
      SIG_CARDS.forEach(([col, row]) => {
        const s = colState[col];
        if (!s || s.read < 0.01 || s.a < 0.004) return;
        const b = cardBox(col, row, w, h);
        ctx.globalAlpha = s.a * s.read;
        ctx.drawImage(lit, (b.x - 1) * dpr, b.y * dpr, (b.w + 2) * dpr, (b.h + 1) * dpr, b.x - 1 + ox, b.y + s.y, b.w + 2, b.h + 1);
        ctx.strokeStyle = c.signal;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.85 * s.a * s.read;
        ctx.beginPath();
        ctx.roundRect(b.x + 0.5 + ox, b.y + s.y + 0.5, b.w - 1, b.h - 1, 6);
        ctx.stroke();
        ctx.globalAlpha = 0.07 * s.a * s.read;
        ctx.lineWidth = 4;
        ctx.strokeStyle = `rgb(${c.deep})`;
        ctx.beginPath();
        ctx.roundRect(b.x - 1.5 + ox, b.y + s.y - 1.5, b.w + 3, b.h + 3, 8);
        ctx.stroke();
      });

      // A few reports are live: a small dot that breathes, until they are read.
      ctx.fillStyle = c.signal;
      for (const card of CARDS) {
        if (!card.live) continue;
        const s = colState[card.c];
        const a = s ? s.a * (1 - s.read) * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + card.v[3] * 6.283))) : 0;
        if (a < 0.01) continue;
        const b = cardBox(card.c, card.r, w, h);
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(b.x + b.w - 10 + ox, b.y + 9.25 + s.y, 1.9, 0, 6.283);
        ctx.fill();
      }
    }

    // Each read report gives up its point: it lifts out of the report and settles onto
    // the trend; then, as the wall falls away, the trend gathers into the insight.
    const ins = SIGNAL[INSIGHT];
    const ix = ins.tx * w;
    const iy = ins.ty * h;
    const along = (f: number) => {
      const a = SIGNAL[Math.floor(f)];
      const b = SIGNAL[Math.min(SIGNAL.length - 1, Math.ceil(f))];
      const u = f - Math.floor(f);
      return [lerp(a.tx, b.tx, u) * w, lerp(a.ty, b.ty, u) * h];
    };
    const sorted: number[] = [];
    CARDS.forEach((card, j) => {
      const s = SIGNAL[j];
      const b = cardBox(card.c, card.r, w, h);
      const sa = smooth((lensX - colAt(card.c)) / 0.05 - card.r * 0.08);
      const hx = b.x + b.w / 2 + ox;
      const hy = b.y + b.h / 2 + (colState[card.c]?.y ?? 0);
      let x = lerp(hx, s.tx * w, sa);
      let y = lerp(hy, s.ty * h, inOut(sa)) - Math.sin(Math.PI * sa) * 16;
      if (k > 0) {
        const [ax, ay] = along(lerp(j, INSIGHT, k));
        x += ax - s.tx * w;
        y += ay - s.ty * h;
      }
      this.xs[j] = x;
      this.ys[j] = y;
      sorted[j] = sa;
    });

    // Once the answer forms, the trend stays behind as a faint ghost it came from.
    const ghost = smooth((st.condense - 0.82) / 0.18) * 0.32 * st.appear;
    if (ghost > 0.005) {
      ctx.strokeStyle = c.line;
      ctx.lineWidth = 1;
      ctx.globalAlpha = ghost;
      this.curve(
        SIGNAL.map((s) => s.tx * w),
        SIGNAL.map((s) => s.ty * h),
        0,
        SIGNAL.length - 1,
      );
      ctx.stroke();
    }

    // The trend joins the points already settled: a smooth line with soft light under it.
    if (k < 0.98) {
      let first = -1;
      let last = -1;
      for (let i = 0; i < REPORTS; i++) {
        if (sorted[i] > 0.97) {
          if (first < 0) first = i;
          last = i;
        } else if (first >= 0) break;
      }
      if (last > first) {
        const a = st.appear * (1 - smooth((k - 0.6) / 0.4));
        // Its ends fade out across (no hard edge), and it fades down in a few bands.
        const x0 = this.xs[first];
        const x1 = this.xs[last];
        const fade = Math.min(0.3, 110 / Math.max(1, x1 - x0));
        const area = ctx.createLinearGradient(x0, 0, x1, 0);
        area.addColorStop(0, `rgb(${c.deep} / 0)`);
        area.addColorStop(fade, `rgb(${c.deep} / 0.05)`);
        area.addColorStop(1 - fade, `rgb(${c.deep} / 0.05)`);
        area.addColorStop(1, `rgb(${c.deep} / 0)`);
        ctx.fillStyle = area;
        const top = h * 0.12;
        const BANDS = 4;
        const band = (h * BASELINE - top) / BANDS;
        for (let bnd = 0; bnd < BANDS; bnd++) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, bnd ? top + bnd * band : 0, w, bnd ? band : top + band);
          ctx.clip();
          ctx.globalAlpha = a * (1 - bnd / BANDS);
          this.curve(this.xs, this.ys, first, last);
          ctx.lineTo(x1, h * BASELINE);
          ctx.lineTo(x0, h * BASELINE);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        const stroke = ctx.createLinearGradient(0, 0, w, 0);
        stroke.addColorStop(0, c.line);
        stroke.addColorStop(1, `rgb(${c.teal})`);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = 0.9 * st.appear;
        this.curve(this.xs, this.ys, first, last);
        ctx.stroke();
      }
    }

    // The points: lit while they travel, absorbed as they arrive at the insight.
    // Drawn in a few batches by brightness (one fill each), not one fill per point.
    const absorb = 1 - 0.9 * smooth((k - 0.8) / 0.2);
    const LEVELS = 8;
    const batches: number[][] = Array.from({ length: LEVELS }, () => []);
    for (let j = 0; j < REPORTS; j++) {
      const sa = sorted[j];
      if (sa < 0.02) continue;
      const a = st.appear * Math.min(1, sa * 3) * absorb * (0.85 + 0.15 * Math.sin(t * 1.3 + SIGNAL[j].ph));
      if (a < 0.01) continue;
      batches[Math.min(LEVELS - 1, Math.round(a * (LEVELS - 1)))].push(j);
    }
    ctx.fillStyle = c.signal;
    batches.forEach((list, level) => {
      if (!list.length) return;
      ctx.globalAlpha = Math.max(0.06, level / (LEVELS - 1));
      ctx.beginPath();
      for (const j of list) {
        const rr = lerp(2.6, 1.9, sorted[j]);
        ctx.moveTo(this.xs[j] + rr, this.ys[j]);
        ctx.arc(this.xs[j], this.ys[j], rr, 0, 6.283);
      }
      ctx.fill();
    });

    // A ring marks the insight once it is settled; as the trend gathers into it, a core
    // of light grows there and stays as the point the answer stands on.
    const ring = smooth((lensX - colAt(Math.floor(INSIGHT / ROWS))) / 0.05);
    if (ring > 0.01) {
      ctx.strokeStyle = c.signal;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.7 * ring * (1 - 0.6 * smooth((k - 0.7) / 0.3));
      ctx.beginPath();
      ctx.arc(ix, iy, 10 + 3 * Math.sin(t * 2) + 6 * k, 0, 6.283);
      ctx.stroke();
    }
    // (The one touch of blue in the field: the point the answer stands on.)
    if (k > 0.01) {
      ctx.fillStyle = c.accent;
      ctx.globalAlpha = Math.min(1, k * 1.4);
      ctx.beginPath();
      ctx.arc(ix, iy, 2.5 + 2.5 * k, 0, 6.283);
      ctx.fill();
    }

    // The lens: a fine hairline with a soft ellipse of light trailing it.
    const edge = Math.min(1, st.lens * 10, (1 - st.lens) * 10);
    if (edge > 0.01) {
      ctx.save();
      ctx.translate(lx - 40, h / 2);
      ctx.scale(1, (h * 0.62) / 120);
      const wake = ctx.createRadialGradient(0, 0, 0, 0, 0, 120);
      wake.addColorStop(0, `rgb(${c.deep} / 0.045)`);
      wake.addColorStop(0.55, `rgb(${c.deep} / 0.016)`);
      wake.addColorStop(1, `rgb(${c.deep} / 0)`);
      ctx.globalAlpha = edge;
      ctx.fillStyle = wake;
      ctx.fillRect(-120, -120, 240, 240);
      ctx.restore();
      const hair = ctx.createLinearGradient(0, 0, 0, h);
      hair.addColorStop(0, `rgb(${c.deep} / 0)`);
      hair.addColorStop(0.1, c.lens);
      hair.addColorStop(0.9, c.lens);
      hair.addColorStop(1, `rgb(${c.deep} / 0)`);
      ctx.globalAlpha = 0.75 * edge;
      ctx.fillStyle = hair;
      ctx.fillRect(lx - 0.5, 0, 1, h);
      ctx.fillStyle = c.lens;
      ctx.globalAlpha = 0.9 * edge;
      ctx.fillRect(lx - 4, 0, 9, 1);
      ctx.fillRect(lx - 4, h - 1, 9, 1);
    }

    // Light gathering where the answer forms.
    if (st.bloom > 0.01) {
      const g = ctx.createRadialGradient(ix, iy, 0, ix, iy, 190);
      g.addColorStop(0, `rgb(${c.deep} / 0.07)`);
      g.addColorStop(0.45, `rgb(${c.deep} / 0.022)`);
      g.addColorStop(1, `rgb(${c.deep} / 0)`);
      ctx.globalAlpha = st.bloom;
      ctx.fillStyle = g;
      ctx.fillRect(ix - 190, iy - 190, 380, 380);
    }
    ctx.globalAlpha = 1;
  }

  /** A smooth path through points i0..i1 (midpoint quadratics). */
  private curve(xs: ArrayLike<number>, ys: ArrayLike<number>, i0: number, i1: number) {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(xs[i0], ys[i0]);
    for (let i = i0 + 1; i < i1; i++) {
      ctx.quadraticCurveTo(xs[i], ys[i], (xs[i] + xs[i + 1]) / 2, (ys[i] + ys[i + 1]) / 2);
    }
    ctx.lineTo(xs[i1], ys[i1]);
  }
}
