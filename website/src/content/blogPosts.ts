import data from "./blog/posts.json";
import { POSTS, type Post } from "./resourceLists";

// The blog posts in full, for their own pages. Their words come from the old site's WordPress
// feed (read 2026-12-14) by scratchpad blog/convert.js, unchanged: only the markup is simplified
// to the blocks below, inline images are copied to public/images/posts/<key>/, and links to
// pages this site has are pointed at them (the rest still go to the old site). The title, date,
// author, topic and cover are the list's (resourceLists.ts), so the two never disagree.

/** Words in a block: text, bold, italic, a link (ext: opens elsewhere), code or a line break. */
export type Inline = string | { b: Inline[] } | { i: Inline[] } | { a: string; ext?: 1; c: Inline[] } | { code: string } | { br: 1 };

/** A list; `nest` holds the list inside each item, if it has one (the legal pages). */
export type List = { t: "ul" | "ol"; items: Inline[][]; nest?: (List | null)[] };

export type Block =
  | { t: "p"; c: Inline[] }
  | { t: "h2" | "h3"; c: Inline[]; id: string }
  | { t: "h4"; c: Inline[] }
  | List
  | { t: "img"; src: string; alt: string; w: number; h: number; cap?: Inline[] }
  | { t: "table"; head?: Inline[][]; rows: Inline[][][] }
  | { t: "pre"; code: string }
  | { t: "quote"; c: Inline[] };

type Body = {
  path: string;
  key: string;
  /** The old page's own SEO title and description (Yoast), word for word. */
  seoTitle: string;
  description: string;
  modified: string;
  words: number;
  minutes: number;
  body: Block[];
};

export type Article = Post & Omit<Body, "description"> & { description: string };

const BODIES = new Map((data as unknown as Body[]).map((b) => [b.path, b]));

/** A post with its words, by its address ("/blog/…/"). */
export function getArticle(path: string): Article | undefined {
  const post = POSTS.find((p) => p.href === path);
  const body = BODIES.get(path);
  if (!post || !body) return undefined;
  // One old post has no description of its own: its opening line stands in.
  return { ...post, ...body, description: body.description || post.excerpt };
}

/** The last part of each post address under a folder ("/blog/" or "/blogs/"), for its route. */
export function keysUnder(folder: "/blog/" | "/blogs/") {
  return POSTS.filter((p) => p.href.startsWith(folder) && p.href.split("/").length === 4).map((p) => p.href.slice(folder.length, -1));
}

/** Three more to read: the same topic first (newest first), then the newest of the rest. */
export function related(a: Article, n = 3) {
  const others = POSTS.filter((p) => p.href !== a.href);
  const same = others.filter((p) => p.category === a.category);
  return [...same, ...others.filter((p) => p.category !== a.category)].slice(0, n);
}

/** The posts either side in time: the one before (older) and the one after (newer). */
export function neighbours(a: Article) {
  const i = POSTS.findIndex((p) => p.href === a.href);
  return { older: POSTS[i + 1], newer: i > 0 ? POSTS[i - 1] : undefined };
}

/** A run of words as plain text. */
export function plain(run: Inline[]): string {
  return run.map((x) => (typeof x === "string" ? x : "code" in x ? x.code : "br" in x ? " " : plain("b" in x ? x.b : "i" in x ? x.i : x.c))).join("");
}
