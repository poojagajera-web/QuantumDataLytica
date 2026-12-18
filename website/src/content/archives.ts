import { POSTS, type Post } from "./resourceLists";

// The old blog's archive pages, rebuilt on 2026-12-18 at their old addresses: six topics
// (/category/<slug>/) and two authors (/author/<slug>/). Names and slugs are the old site's;
// the page titles are its titles, word for word. On the old site every archive showed all
// posts; here each lists its own (the topic and author on each post in resourceLists.ts).

export type ArchiveKind = "category" | "author";
export type ArchiveEntry = { kind: ArchiveKind; slug: string; name: string; path: string; title: string; description: string };

const TOPICS = [
  { slug: "data-management-innovations", name: "Data Management Innovations" },
  { slug: "data-marketplace-innovation", name: "Data Marketplace Innovation" },
  { slug: "efficient-data-management-solutions", name: "Efficient Data Management Solutions" },
  { slug: "expert-insights-solutions", name: "Expert Insights & Solutions" },
  { slug: "personalized-learning", name: "Personalized Learning" },
  { slug: "workflow-automation", name: "Workflow Automation" },
];

const WRITERS = [
  { slug: "nitin-suvagiya", name: "Nitin Suvagiya" },
  { slug: "hari-patel", name: "Harikrishna Patel" },
];

export const CATEGORIES: ArchiveEntry[] = TOPICS.map((t) => ({
  kind: "category",
  ...t,
  path: `/category/${t.slug}/`,
  title: `${t.name} Archives - Quantumdatalytica`,
  description: `Articles on ${t.name} from the QuantumDataLytica blog, newest first.`,
}));

export const AUTHORS: ArchiveEntry[] = WRITERS.map((w) => ({
  kind: "author",
  ...w,
  path: `/author/${w.slug}/`,
  title: `${w.name}, Author at Quantumdatalytica`,
  description: `Articles by ${w.name} on the QuantumDataLytica blog, newest first.`,
}));

export const ARCHIVE_ROUTES = [...CATEGORIES, ...AUTHORS].map((a) => a.path);

export const getArchive = (kind: ArchiveKind, slug: string) =>
  (kind === "category" ? CATEGORIES : AUTHORS).find((a) => a.slug === slug);

/** The archive page for a post's topic or author, if there is one. */
export const categoryHref = (name: string) => CATEGORIES.find((c) => c.name === name)?.path;
export const authorHref = (name: string) => AUTHORS.find((a) => a.name === name)?.path;

/** The posts in an archive, newest first (POSTS is already newest first). */
export const postsIn = (a: ArchiveEntry): Post[] => POSTS.filter((p) => (a.kind === "category" ? p.category : p.author) === a.name);

export const countIn = (a: ArchiveEntry) => postsIn(a).length;
