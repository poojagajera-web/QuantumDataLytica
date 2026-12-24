import type { ReactNode } from "react";
import { SOLUTIONS, type SolutionSlug } from "@/content/solutions";
import { SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { HubPage } from "./Hub";
import { HospitalityPage } from "./Hospitality";
import { HealthcarePage } from "./Healthcare";
import { RetailPage } from "./Retail";
import { FinancialPage } from "./Financial";
import { EducationPage } from "./Education";
import { ManufacturingPage } from "./Manufacturing";

// Each page has its own design (the user, 2026-12-09: not the platform pages' layout, and no two
// alike), except the opening: all seven share one hero (./Hero, the user, 2026-12-10), with only
// the words and the picture changing. Beyond that they share the small parts in ./parts, the
// questions and the close.
const PAGES: Record<SolutionSlug, () => ReactNode> = {
  hub: HubPage,
  hospitality: HospitalityPage,
  healthcare: HealthcarePage,
  retail: RetailPage,
  "financial-services": FinancialPage,
  education: EducationPage,
  manufacturing: ManufacturingPage,
};

/**
 * The Solutions hub or an industry page: its own sections, then the questions. The close (Cta)
 * comes from the layout and picks these pages' words by path.
 */
export function SolutionPage({ slug }: { slug: SolutionSlug }) {
  const p = SOLUTIONS[slug];
  const key = slug === "hub" ? "solutions" : slug;
  const Page = PAGES[slug];
  return (
    <>
      <JsonLd data={p.schema} />
      <Page />
      <FaqSection
        items={p.faq}
        eyebrow="FAQ"
        title={slug === "hub" ? ["Questions about", "solutions by industry."] : [p.name, "questions."]}
        button="Request a demo"
        location={`${key}-faq`}
      />
    </>
  );
}

/** The page's metadata, from its document. */
export function solutionMeta(slug: SolutionSlug) {
  const p = SOLUTIONS[slug];
  return {
    title: p.meta.title,
    description: p.meta.description,
    alternates: { canonical: p.href },
    openGraph: {
      ...SHARE_BASE,
      title: p.meta.title,
      description: p.meta.description,
      url: p.href,
    },
  };
}
