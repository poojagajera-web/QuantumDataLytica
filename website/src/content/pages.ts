import workflowData from "./pages/workflowPages.json";
import proxyData from "./pages/proxyService.json";
import legalData from "./pages/legal.json";
import caseData from "./pages/useCasePages.json";
import type { Block, Inline } from "./blogPosts";
import { USE_CASES, type UseCase } from "./resourceLists";

// The old site's inner pages, rebuilt (2026-12-18): the six workflow templates, the Proxy service,
// the seven use cases and the three legal pages. Their words come from the old pages (read
// 2026-12-18) by scratchpad old/gen-lp.js and old/gen-articles.js, unchanged except where flagged:
// - Hotel Switchboard's property count is 160+ (user, 2026-12-11): its case study's title, SEO title,
//   description and one "500+ properties" line say so.
// - "Terms & Condition" headings read "Terms & Conditions".
// Links to the old site's pages point at their new pages here.

type Meta = { title: string; description: string };

export type LpHero = {
  eyebrow: string;
  title: string[];
  lead: string;
  buttons: { label: string; href: string }[];
  chips: string[];
  stats: { value: string; label: string }[];
  image?: { src: string; alt: string; w: number; h: number };
  card?: { title: string; steps: { name: string; sub: string }[] };
};

/** One section of the old landing-page kit; each holds some of these parts. */
export type LpSection = {
  eyebrow: string;
  title: string;
  kind?: "cta";
  sub?: string;
  lead?: Inline[];
  quote?: string;
  body?: Inline[][] | string;
  paras?: Inline[][];
  cards?: { title: string; body: string }[];
  stages?: string[];
  steps?: { title: string; body: string }[];
  spec?: { label: string; value: string }[];
  checklist?: string[];
  outcome?: { title: string; body: string };
  faq?: { q: string; a: string }[];
  links?: { label: string; href: string }[];
};

type LpPage = { path: string; meta: Meta; hero: LpHero; sections: LpSection[] };

const find = (p: LpPage, test: (s: LpSection) => boolean, nth = 0) => p.sections.filter(test)[nth];
const paras = (s?: LpSection) => (s && Array.isArray(s.body) ? s.body : []);

// ---- Workflow templates ----

export type WorkflowPage = ReturnType<typeof workflowPage>;

function workflowPage(p: LpPage & { id: string }) {
  const overview = find(p, (s) => !!s.lead);
  const cta = find(p, (s) => s.kind === "cta");
  return {
    id: p.id,
    path: p.path,
    meta: p.meta,
    hero: p.hero,
    overview: { ...overview, body: paras(overview) },
    why: find(p, (s) => !!s.cards),
    pipeline: find(p, (s) => !!s.steps),
    spec: find(p, (s) => !!s.spec),
    practices: find(p, (s) => !!s.checklist),
    story: find(p, (s) => !!s.outcome),
    faq: find(p, (s) => !!s.faq),
    cta: { title: cta?.title ?? "", body: typeof cta?.body === "string" ? cta.body : "" },
    more: find(p, (s) => !!s.links),
  };
}

export const WORKFLOW_PAGES = (workflowData as unknown as (LpPage & { id: string })[]).map(workflowPage);
export const getWorkflowPage = (id: string) => WORKFLOW_PAGES.find((w) => w.id === id);

// ---- The Proxy service ----

const proxyRaw = proxyData as unknown as LpPage;
const problem = find(proxyRaw, (s) => !!s.lead);
const proxyCta = find(proxyRaw, (s) => s.kind === "cta");
export const proxyService = {
  path: proxyRaw.path,
  meta: proxyRaw.meta,
  hero: proxyRaw.hero,
  problem: { ...problem, body: paras(problem) },
  approach: find(proxyRaw, (s) => !!s.paras && !s.outcome),
  changes: find(proxyRaw, (s) => !!s.cards),
  pipeline: find(proxyRaw, (s) => !!s.steps),
  who: find(proxyRaw, (s) => !!s.cards, 1),
  why: find(proxyRaw, (s) => !!s.outcome),
  faq: find(proxyRaw, (s) => !!s.faq),
  cta: { title: proxyCta?.title ?? "", body: typeof proxyCta?.body === "string" ? proxyCta.body : "" },
  related: find(proxyRaw, (s) => !!s.links),
};

// ---- Legal pages ----

export type LegalPart = { title?: string; effective: string; blocks: Block[] };
export type LegalDoc = { meta: Meta; title: string; parts: LegalPart[] };
export const LEGAL = legalData as unknown as Record<string, LegalDoc>;
/** The three documents, in the order the switcher shows them. */
export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
  { label: "Purchase Terms", href: "/purchase-terms-and-condition/" },
] as const;

// ---- Use cases ----

type CaseBody = {
  path: string;
  key: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  modified: string;
  words: number;
  minutes: number;
  /** The old page's quote under the article, with its own heading ("Client Testimonial" …). */
  testimonial: { label: string; quote: string; by: string } | null;
  /** The old template's closing note, on some cases. */
  conclusion: { title: string; paras: Inline[][] } | null;
  body: Block[];
};
export type UseCasePage = CaseBody & { card: UseCase };

const slash = (p: string) => (p.endsWith("/") ? p : `${p}/`);
const CASES = (caseData as unknown as CaseBody[]).map((c) => {
  const card = USE_CASES.find((u) => slash(u.href) === c.path);
  if (!card) throw new Error(`No list entry for ${c.path}`);
  // The list's title (it carries the approved figures) and the case's own words.
  return { ...c, title: card.title, card } satisfies UseCasePage;
});
export const getUseCase = (path: string) => CASES.find((c) => c.path === path);
/** The last part of each use case's address under a folder ("/use-cases/" or "/use_cases/"). */
export const caseKeysUnder = (folder: "/use-cases/" | "/use_cases/") => CASES.filter((c) => c.path.startsWith(folder)).map((c) => c.path.slice(folder.length, -1));
/** Other use cases to read next: the same industry first, then the newest. */
export function moreCases(c: UseCasePage, n = 3) {
  const others = USE_CASES.filter((u) => slash(u.href) !== c.path);
  const same = others.filter((u) => u.industry === c.card.industry);
  return [...same, ...others.filter((u) => u.industry !== c.card.industry)].slice(0, n);
}
