import type { Post } from "./resourceLists";

// Searching the blog: one set of rules for the server (the quick tags' counts) and the browser
// (the search on /blog/). Like the old site's search, it reads the whole article, not only the
// title. Every word typed must appear; a word of three letters or more also matches longer words
// that start with it ("pipe" finds "pipelines"). Where a word appears sets the order: title,
// then headings, then topic and author, then the summary, then the article's text.

/** One post in the index (app/blog/search-index.json): address, headings, every word once. */
export type IndexDoc = { h: string; hd: string; w: string };
export type SearchIndex = { docs: IndexDoc[] };

/** A post's searchable text, each part already normalised with `norm`. */
export type Fields = { title: string; heads: string; meta: string; excerpt: string; body: string };

/** A quick tag: a search the blog answers well, with how many posts it finds. */
export type KeywordTag = { label: string; q: string; count: number };

/** Lower case, no accents or apostrophes, words separated by single spaces. */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * The words of a search, each once (at most eight). A longer word loses a plural or verb ending,
 * so "scheduling" also finds "schedule" and "webhooks" finds "webhook" (only ever shorter, so the
 * word as typed is still found).
 */
const stem = (t: string) => (t.length > 5 ? t.replace(/(ing|ed|es|s)$/, "") : t);
export const terms = (q: string) => [...new Set(norm(q).split(" ").filter(Boolean).map(stem))].slice(0, 8);

const has = (field: string, t: string) => (t.length < 3 ? ` ${field} `.includes(` ${t} `) : ` ${field}`.includes(` ${t}`));

const WEIGHT = { title: 8, heads: 4, meta: 3, excerpt: 2, body: 1 } as const;

/**
 * How well a post answers the words: 0 when one of them is missing. `inText` is true when a word
 * is found only in the article's text (the card says so, as the title may not show it).
 */
export function score(f: Fields, ts: string[]) {
  let total = 0;
  let inText = false;
  for (const t of ts) {
    const where = (Object.keys(WEIGHT) as (keyof typeof WEIGHT)[]).find((k) => has(f[k], t));
    if (!where) return { score: 0, inText: false };
    if (where === "body") inText = true;
    total += WEIGHT[where];
  }
  // The words together, in order, in the title.
  if (ts.length > 1 && ` ${f.title} `.includes(` ${ts.join(" ")}`)) total += 10;
  return { score: total, inText };
}

/** A post's fields for scoring: the list's words, plus the index's headings and text (once loaded). */
export const fieldsOf = (p: Pick<Post, "title" | "category" | "author" | "excerpt">, d?: IndexDoc): Fields => ({
  title: norm(p.title),
  heads: d?.hd ?? "",
  meta: norm(`${p.category} ${p.author}`),
  excerpt: norm(p.excerpt),
  body: d?.w ?? "",
});
