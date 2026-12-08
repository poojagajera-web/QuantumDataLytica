/**
 * One gradient per line, not per word (user, 2026-12-04: "dont use… this type of wording
 * gradient, use line wise gradient"). Accent words are split into their own boxes so they can
 * rise or dim one by one, and a gradient on each box starts again at every word. This groups the
 * words by the line they sit on and gives each its stretch of that line's sweep: `--g0`/`--g1`,
 * the word's left and right edges as a share of the line. The CSS paints
 * `linear-gradient(100deg, mix(var(--g0)), mix(var(--g1)))` on each word.
 * Layout offsets are used, so words in mid-animation (transforms) measure where they will rest.
 */
export function sweepLines(words: HTMLElement[]) {
  const lines: { top: number; h: number; ws: HTMLElement[] }[] = [];
  for (const w of words) {
    const top = w.offsetTop;
    const line = lines.find((l) => Math.abs(l.top - top) < l.h / 2);
    if (line) line.ws.push(w);
    else lines.push({ top, h: w.offsetHeight || 1, ws: [w] });
  }
  for (const { ws } of lines) {
    const left = Math.min(...ws.map((w) => w.offsetLeft));
    const right = Math.max(...ws.map((w) => w.offsetLeft + w.offsetWidth));
    const span = Math.max(1, right - left);
    for (const w of ws) {
      w.style.setProperty("--g0", `${(((w.offsetLeft - left) / span) * 100).toFixed(1)}%`);
      w.style.setProperty("--g1", `${(((w.offsetLeft + w.offsetWidth - left) / span) * 100).toFixed(1)}%`);
    }
  }
}

/** Sweeps now, again when the box changes size or the fonts arrive; returns the stop. */
export function watchLineSweep(box: HTMLElement, words: () => HTMLElement[]) {
  const run = () => sweepLines(words());
  run();
  const ro = new ResizeObserver(run);
  ro.observe(box);
  document.fonts?.ready.then(run);
  return () => ro.disconnect();
}
