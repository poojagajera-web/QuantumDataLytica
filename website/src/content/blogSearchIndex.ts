import { getArticle, plain, type Block, type List } from "./blogPosts";
import { fieldsOf, norm, score, terms, type IndexDoc, type KeywordTag, type SearchIndex } from "./blogSearch";
import { POSTS } from "./resourceLists";

// The blog's search index, built on the server from the posts' full text (posts.json) and served
// once as app/blog/search-index.json, so the browser loads it only when someone searches.

const listText = (l: List): string =>
  l.items.map((it, i) => `${plain(it)} ${l.nest?.[i] ? listText(l.nest[i]!) : ""}`).join(" ");

function blockText(b: Block): string {
  switch (b.t) {
    case "ul":
    case "ol":
      return listText(b);
    case "img":
      return `${b.alt} ${b.cap ? plain(b.cap) : ""}`;
    case "table":
      return [...(b.head ?? []), ...b.rows.flat()].map(plain).join(" ");
    case "pre":
      return b.code;
    default:
      return plain(b.c);
  }
}

const unique = (s: string) => [...new Set(norm(s).split(" ").filter(Boolean))].join(" ");

function docFor(href: string): IndexDoc {
  const a = getArticle(href);
  const body = a?.body ?? [];
  const heads = body.filter((b) => b.t === "h2" || b.t === "h3" || b.t === "h4").map(blockText).join(" ");
  return { h: href, hd: norm(heads), w: unique(body.map(blockText).join(" ")) };
}

let cached: SearchIndex | null = null;

export function searchIndex(): SearchIndex {
  cached ??= { docs: POSTS.map((p) => docFor(p.href)) };
  return cached;
}

// The quick tags under the blog's search: subjects the posts return to (counted, not claimed).
const TAGS = [
  { label: "ETL", q: "etl" },
  { label: "Webhooks", q: "webhooks" },
  { label: "CRM", q: "crm" },
  { label: "Scheduling", q: "scheduling" },
  { label: "Hotels", q: "hotels" },
  { label: "Healthcare", q: "healthcare" },
  { label: "Data storage", q: "data storage" },
  { label: "Python", q: "python" },
  { label: "Proxy", q: "proxy" },
];

/** The quick tags with how many posts each finds, by the same rules as the search. */
export function keywordTags(): KeywordTag[] {
  const docs = new Map(searchIndex().docs.map((d) => [d.h, d]));
  return TAGS.map((t) => ({
    ...t,
    count: POSTS.filter((p) => score(fieldsOf(p, docs.get(p.href)), terms(t.q)).score > 0).length,
  })).filter((t) => t.count > 0);
}
