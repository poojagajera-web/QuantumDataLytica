// Engraved line work, as on banknotes and bank statements (the Financial Services page's
// ornament). Worked out once when the page is built; kept small so the markup stays light.

const f = (n: number) => Math.round(n * 10) / 10;

/** A rosette: `n` circles of radius `r` whose centres sit on a ring of radius `ring`. */
export function rosette(n: number, ring: number, r: number): { cx: number; cy: number; r: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { cx: f(Math.cos(a) * ring), cy: f(Math.sin(a) * ring), r };
  });
}

/**
 * One period of interlaced waves, `w` wide and `h` tall, for a repeating pattern tile: `lines`
 * waves, each shifted in phase, with a slower wave folded in so the band looks engraved.
 */
export function wavePeriod(w: number, h: number, lines: number, steps = 24): string[] {
  return Array.from({ length: lines }, (_, n) => {
    const ph = (n / lines) * Math.PI * 2;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const y = h / 2 + Math.sin(t + ph) * h * 0.3 + Math.sin(2 * t + ph * 2) * h * 0.12;
      d += `${i ? "L" : "M"}${f((i / steps) * w)} ${f(y)}`;
    }
    return d;
  });
}
