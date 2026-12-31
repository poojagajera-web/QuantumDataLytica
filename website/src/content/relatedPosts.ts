import { getArticle, plain, type Inline, type List } from "./blogPosts";
import { searchIndex } from "./blogSearchIndex";
import { norm } from "./blogSearch";
import { POSTS, type Post } from "./resourceLists";

// "Keep reading" under each post: the three posts closest to it in subject, worked out on the
// server from the posts' own words. (It used to be the newest three of the same topic, so most
// posts showed the same three: user, 2026-12-31, "remove repeated sections".)
// Two posts are close when they share words that few other posts use; words in a title count most,
// then those in headings. Every post is suggested by at least one other, so none is left without
// a link to it now that the "previous / next article" cards are gone.
// Some posts end with their own "Related Reading" list, right above these cards: the cards leave
// out what it names, so no post is offered twice.

const PICKS = 3;

const linksIn = (run: Inline[]): string[] =>
  run.flatMap((x) => {
    if (typeof x === "string" || "code" in x || "br" in x) return [];
    if ("a" in x) return [x.a, ...linksIn(x.c)];
    return linksIn("b" in x ? x.b : x.i);
  });

const linksOf = (l: List): string[] =>
  l.items.flatMap((it, i) => [...linksIn(it), ...(l.nest?.[i] ? linksOf(l.nest[i]!) : [])]);

/** The addresses a post's own words list under a heading that starts with "Related". */
function ownList(href: string): Set<string> {
  const out = new Set<string>();
  let inside = false;
  for (const b of getArticle(href)?.body ?? []) {
    if (b.t === "h2" || b.t === "h3" || b.t === "h4") inside = /^related\b/i.test(plain(b.c).trim());
    else if (inside && b.t === "p") linksIn(b.c).forEach((h) => out.add(h));
    else if (inside && (b.t === "ul" || b.t === "ol")) linksOf(b).forEach((h) => out.add(h));
  }
  return out;
}

function build(): Map<string, Post[]> {
  const docs = new Map(searchIndex().docs.map((d) => [d.h, d]));
  const words = POSTS.map((p) => {
    const d = docs.get(p.href);
    const w = new Map<string, number>();
    for (const t of (d?.w ?? "").split(" ")) if (t.length > 2) w.set(t, 1);
    for (const t of new Set((d?.hd ?? "").split(" "))) if (w.has(t)) w.set(t, 2);
    for (const t of new Set(norm(p.title).split(" "))) if (t.length > 2) w.set(t, 4);
    return w;
  });
  // How rare each word is: a word every post uses says nothing about the subject.
  const used = new Map<string, number>();
  for (const w of words) for (const t of w.keys()) used.set(t, (used.get(t) ?? 0) + 1);
  const vectors = words.map((w) => new Map([...w].map(([t, k]) => [t, k * Math.log(POSTS.length / (used.get(t) ?? 1))])));
  const size = vectors.map((v) => Math.sqrt([...v.values()].reduce((n, x) => n + x * x, 0)) || 1);
  const near = (a: number, b: number) => {
    let n = 0;
    for (const [t, x] of vectors[a]) n += x * (vectors[b].get(t) ?? 0);
    return n / (size[a] * size[b]);
  };

  // The other posts, closest first (POSTS is newest first, so the newer one leads when equal).
  const own = POSTS.map((p) => ownList(p.href));
  const free = (a: number, b: number) => b !== a && !own[a].has(POSTS[b].href);
  const ranked = POSTS.map((_, a) =>
    POSTS.map((__, b) => b)
      .filter((b) => free(a, b))
      .map((b) => ({ b, n: near(a, b) }))
      .sort((x, y) => y.n - x.n || x.b - y.b),
  );
  const picks = ranked.map((r) => r.slice(0, PICKS).map((x) => x.b));

  // A post nobody suggests takes the last place under the post closest to it, unless that would
  // leave the one it replaces with no suggestion.
  const count = new Map<number, number>();
  for (const p of picks) for (const b of p) count.set(b, (count.get(b) ?? 0) + 1);
  POSTS.forEach((_, lone) => {
    if (count.get(lone)) return;
    const host = ranked[lone].map((x) => x.b).find((a) => free(a, lone) && (count.get(picks[a][PICKS - 1]) ?? 0) > 1);
    if (host === undefined) return;
    const out = picks[host][PICKS - 1];
    picks[host][PICKS - 1] = lone;
    count.set(out, (count.get(out) ?? 1) - 1);
    count.set(lone, 1);
  });

  return new Map(POSTS.map((p, a) => [p.href, picks[a].map((b) => POSTS[b])]));
}

let cached: Map<string, Post[]> | null = null;

/** The three posts closest in subject to the one at this address. */
export const relatedPosts = (href: string): Post[] => (cached ??= build()).get(href) ?? [];
