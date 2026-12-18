import { SOLUTIONS, type SolutionSlug } from "@/content/solutions";
import { MAIN_NAV, isGroup } from "@/lib/site";
import type { IconName } from "@/components/feature/icons";
import type { RelatedCard } from "./Related";

/** Each industry's mark. */
export const INDUSTRY_ICON: Record<Exclude<SolutionSlug, "hub">, IconName> = {
  hospitality: "pin",
  healthcare: "pulse",
  retail: "table",
  "financial-services": "trend",
  education: "users",
  manufacturing: "machine",
};

// What each related link says under its name: the platform pages' menu lines, the industry
// pages' own highlights, and for the case study the words the Solutions pages already use.
// (The template cards were removed: there are no template pages yet, user 2026-12-18.)
const NAV_TEXT = new Map(MAIN_NAV.flatMap((i) => (isGroup(i) ? i.links : [])).map((l) => [l.href, l.description ?? ""]));
const OTHER_TEXT: Record<string, string> = {
  "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/": "51% lower cloud costs across 160+ properties.",
};
const KIND_ICON: Record<string, IconName> = { Template: "template", "Case study": "report", Platform: "machine" };
const PLATFORM_ICON: Record<string, IconName> = {
  "/platform/quantumloop/": "loop",
  "/platform/security/": "shield",
  "/platform/workflow-designer/": "canvas",
  "/platform/data-integration/": "integrate",
  "/platform/monitoring/": "pulse",
  "/platform/scheduling/": "calendar",
  "/platform/nested-workflows/": "nest",
};

const industryOf = (href: string) => Object.values(SOLUTIONS).find((p) => p.href === href);

/** A page's "Explore …" links, with an icon and a line each. */
export function relatedCards(links: readonly { label: string; href: string; kind: string }[]): RelatedCard[] {
  return links.map((link) => {
    const page = link.kind === "Industry" ? industryOf(link.href) : undefined;
    return {
      ...link,
      icon: page && page.slug !== "hub" ? INDUSTRY_ICON[page.slug] : (PLATFORM_ICON[link.href] ?? KIND_ICON[link.kind] ?? "arrow"),
      text: page ? page.hero.highlights.join(" · ") : (OTHER_TEXT[link.href] ?? NAV_TEXT.get(link.href) ?? ""),
    };
  });
}
