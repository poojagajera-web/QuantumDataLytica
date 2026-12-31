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
// - Its saving is $3,000 to $850, 72% less (user, 2026-12-31): the case study's 51%, $5,390 and $2,700
//   were changed to it, also inside its two pictures.
// - "Terms & Condition" headings read "Terms & Conditions".
// - The workflow templates and the Proxy service were cut to one telling of each fact (user,
//   2026-12-31): what the page does, its steps, what it needs, the questions left open. Their old
//   "why", case story, figures and "more templates" said the same again and must not come back.
//   The CRM template says Google Drive everywhere, like its picture (its old words mixed in Sheets).
// Links to the old site's pages point at their new pages here.

type Meta = { title: string; description: string };

type Step = { title: string; body: string };
type Faq = { q: string; a: string }[];

// ---- Workflow templates ----

export type WorkflowPage = {
  id: string;
  path: string;
  meta: Meta;
  hero: { eyebrow: string; title: string[]; lead: string; chips: string[]; image: { src: string; w: number; h: number } };
  /** What it saves you from: the line and the sentence over its steps. */
  overview: { title: string; lead: string };
  steps: Step[];
  spec: { label: string; value: string }[];
  practices: string[];
  faq: Faq;
};

export const WORKFLOW_PAGES: WorkflowPage[] = workflowData;
export const getWorkflowPage = (id: string) => WORKFLOW_PAGES.find((w) => w.id === id);

// ---- The Proxy service ----

type ProxyPage = {
  path: string;
  meta: Meta;
  hero: { eyebrow: string; title: string[]; lead: string };
  how: { title: string; steps: Step[]; done: string };
  problem: { eyebrow: string; title: string; lead: string; body: string };
  who: { title: string; sub: string; cards: Step[] };
  faq: Faq;
};
export const proxyService: ProxyPage = proxyData;

// ---- Legal pages ----

type LegalPart = { title?: string; effective: string; blocks: Block[] };
type LegalDoc = { meta: Meta; title: string; parts: LegalPart[] };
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
