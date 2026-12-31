// How light a picture is under a point of the screen. The header is clear glass, so its words must
// follow what lies beneath them; a section says so itself (`data-header="light"` or "dark"), but each
// picture is different, so where one is marked `data-header="picture"` the header reads the picture.
// Each is read once, on a coarse grid (about as fine as the header's blur), and remembered.

const COLS = 16;
const ROWS = 9;
// Above this, black words read better than white ones; below it, white ones.
const LIGHT = 128;

const seen = new WeakMap<HTMLImageElement, { src: string; grid: number[] }>();

function gridOf(img: HTMLImageElement): number[] | undefined {
  const had = seen.get(img);
  if (had?.src === img.currentSrc) return had.grid;
  const canvas = document.createElement("canvas");
  canvas.width = COLS;
  canvas.height = ROWS;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return undefined;
  // See-through parts count as the white the pictures stand on.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, COLS, ROWS);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, COLS, ROWS);
  const { data } = ctx.getImageData(0, 0, COLS, ROWS);
  const grid = Array.from({ length: COLS * ROWS }, (_, i) => 0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]);
  seen.set(img, { src: img.currentSrc, grid });
  return grid;
}

/**
 * "light" or "dark" where a picture lies under (x, y): the picture itself, or the top one of its
 * frame (a cover keeps a blurred copy of itself behind it). Nothing while it loads or beside it.
 */
export function pictureTone(node: Element, x: number, y: number): "light" | "dark" | undefined {
  const img = node instanceof HTMLImageElement ? node : Array.from(node.querySelectorAll("img")).pop();
  if (!img?.complete || !img.naturalWidth) return undefined;
  const box = img.getBoundingClientRect();
  if (x < box.left || x > box.right || y < box.top || y > box.bottom) return undefined;

  // The drawn picture may be larger than its box (cover) or smaller (contain); it sits in the middle.
  const fit = getComputedStyle(img).objectFit === "contain" ? Math.min : Math.max;
  const scale = fit(box.width / img.naturalWidth, box.height / img.naturalHeight);
  const across = (x - box.left - box.width / 2) / (img.naturalWidth * scale) + 0.5;
  const down = (y - box.top - box.height / 2) / (img.naturalHeight * scale) + 0.5;
  const grid = gridOf(img);
  if (!grid) return undefined;

  // A menu word is wider than one cell: read the cell under it and the one on each side.
  const clamp = (n: number, max: number) => Math.min(Math.max(Math.floor(n), 0), max - 1);
  const row = clamp(down * ROWS, ROWS) * COLS;
  const col = clamp(across * COLS, COLS);
  const cells = [col - 1, col, col + 1].filter((c) => c >= 0 && c < COLS).map((c) => grid[row + c]);
  return cells.reduce((sum, n) => sum + n, 0) / cells.length > LIGHT ? "light" : "dark";
}
