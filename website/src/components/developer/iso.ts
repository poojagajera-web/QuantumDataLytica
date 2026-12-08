// Isometric drawing for the Developer Hub's machines. A point (x, y, z) in the scene lands at
// X = ox + (x − y)·cos30°, Y = oy + (x + y)·sin30° − z: +x runs down to the right, +y down to
// the left, z straight up. Plain arithmetic, rounded to one decimal, so server and browser
// write the same SVG.

export const C = 0.8660254;

export type Origin = readonly [number, number];
type Pt = readonly [number, number];

const r1 = (n: number) => Math.round(n * 10) / 10;

export const iso = (x: number, y: number, z: number, o: Origin): Pt => [r1(o[0] + (x - y) * C), r1(o[1] + (x + y) * 0.5 - z)];

export const pts = (list: readonly Pt[]) => list.map((p) => `${p[0]},${p[1]}`).join(" ");

/** The three faces seen of a box from (x, y, z), w along x, d along y, h up. */
export function box(x: number, y: number, z: number, w: number, d: number, h: number, o: Origin) {
  const P = (a: number, b: number, c: number) => iso(a, b, c, o);
  return {
    top: pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)]),
    // The face toward the lower left (y + d).
    left: pts([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)]),
    // The face toward the lower right (x + w).
    right: pts([P(x + w, y + d, z), P(x + w, y, z), P(x + w, y, z + h), P(x + w, y + d, z + h)]),
  };
}

/**
 * SVG transforms that lay flat drawing onto a face of a box, its top-left corner at the given
 * point: on the top, u runs along +x and v along +y; on the left face u along +x and v down;
 * on the right face u along −y (left to right on screen) and v down.
 */
export const onTop = (at: Pt) => `matrix(${C} 0.5 ${-C} 0.5 ${at[0]} ${at[1]})`;
export const onLeft = (at: Pt) => `matrix(${C} 0.5 0 1 ${at[0]} ${at[1]})`;
export const onRight = (at: Pt) => `matrix(${C} -0.5 0 1 ${at[0]} ${at[1]})`;
