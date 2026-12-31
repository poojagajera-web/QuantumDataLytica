import { ALSO_FOUND_BY, CATALOG, PUBLISHERS, type Block } from "@/content/catalog";
import { SHELVES } from "@/content/marketplace";

// The marketplace's machines and categories, ready for the page: counts, search text, the map.

export type Machine = {
  id: number;
  name: string;
  cat: number;
  pub: string;
  price: number;
  blocks: readonly Block[];
  /** The first paragraph, for the card. */
  line: string;
  /** Everything searchable, lower case. */
  hay: string;
  order: number;
};

const first = (b: readonly Block[]) => {
  const x = b[0];
  return typeof x === "string" ? x : x ? x[0] : "";
};

export const MACHINES: Machine[] = CATALOG.map(([id, name, cat, pub, price, blocks], order) => ({
  id,
  name,
  cat,
  pub: PUBLISHERS[pub],
  price,
  blocks,
  line: first(blocks),
  hay: [name, SHELVES[cat].label, PUBLISHERS[pub], ALSO_FOUND_BY[id] ?? "", ...blocks.flat()].join(" ").toLowerCase(),
  order,
}));

export const BY_ID = new Map(MACHINES.map((m) => [m.id, m]));

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const CATS = SHELVES.map((s, i) => ({
  label: s.label,
  icon: s.icon,
  slug: slug(s.label),
  count: MACHINES.filter((m) => m.cat === i).length,
}));

export const FREE_COUNT = MACHINES.filter((m) => !m.price).length;
export const PUBLISHER_COUNT = PUBLISHERS.length;

export const words = (q: string) => q.toLowerCase().split(/\s+/).filter(Boolean);
export const matches = (m: Machine, w: string[]) => w.every((x) => m.hay.includes(x));
/** How well a machine's name answers the words: 2 starts with them, 1 contains them, 0 not. */
export const nameRank = (m: Machine, w: string[]) => {
  const n = m.name.toLowerCase();
  if (!w.length) return 0;
  if (n.startsWith(w[0]) && w.every((x) => n.includes(x))) return 2;
  return w.every((x) => n.includes(x)) ? 1 : 0;
};

/**
 * The map: the categories as a squarified treemap on a w × h stage, each tile's area growing
 * with its count (count^0.45, so the smallest still hold their name: on 860 × 600 no tile is
 * under about 100px a side). Plain arithmetic on fixed data, so server and browser lay it out
 * the same. Returned in percent of the stage.
 */
export function treemap(w: number, h: number) {
  type Item = { i: number; a: number };
  const vals = CATS.map((c, i) => ({ i, v: Math.pow(c.count, 0.45) })).sort((a, b) => b.v - a.v);
  const total = vals.reduce((t, x) => t + x.v, 0);
  const items: Item[] = vals.map((x) => ({ i: x.i, a: (x.v * w * h) / total }));
  const out: { i: number; x: number; y: number; w: number; h: number }[] = [];
  let x = 0;
  let y = 0;
  let W = w;
  let H = h;
  const sum = (r: Item[]) => r.reduce((t, c) => t + c.a, 0);
  const worst = (r: Item[], side: number) => {
    const s = sum(r);
    const max = Math.max(...r.map((c) => c.a));
    const min = Math.min(...r.map((c) => c.a));
    return Math.max((side * side * max) / (s * s), (s * s) / (side * side * min));
  };
  const place = (r: Item[]) => {
    const s = sum(r);
    if (W >= H) {
      const cw = s / H;
      let cy = y;
      for (const c of r) {
        const ch = c.a / cw;
        out.push({ i: c.i, x, y: cy, w: cw, h: ch });
        cy += ch;
      }
      x += cw;
      W -= cw;
    } else {
      const rh = s / W;
      let cx = x;
      for (const c of r) {
        const cw = c.a / rh;
        out.push({ i: c.i, x: cx, y, w: cw, h: rh });
        cx += cw;
      }
      y += rh;
      H -= rh;
    }
  };
  let row: Item[] = [];
  const rest = [...items];
  while (rest.length) {
    const side = Math.min(W, H);
    if (!row.length || worst([...row, rest[0]], side) <= worst(row, side)) row.push(rest.shift()!);
    else {
      place(row);
      row = [];
    }
  }
  if (row.length) place(row);
  const pct = (v: number, of: number) => Math.round((v / of) * 100000) / 1000;
  return out.map((r) => ({
    i: r.i,
    left: pct(r.x, w),
    top: pct(r.y, h),
    width: pct(r.w, w),
    height: pct(r.h, h),
    // Room for a few machine names (in stage pixels).
    rich: r.w >= 240 && r.h >= 300,
    small: r.w < 150 || r.h < 150,
  }));
}
