import type { ReactNode } from "react";
import { SOLUTIONS, type SolutionSlug } from "@/content/solutions";
import { SHARE_BASE, SITE } from "@/lib/site";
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
      <JsonLd data={solutionSchema(slug)} />
      <Page />
      <FaqSection
        items={p.faq}
        eyebrow="FAQ"
        title={p.faqTitle}
        button="Request a demo"
        location={`${key}-faq`}
      />
    </>
  );
}

/** The page's JSON-LD (the documents' schema.jsonld shape), its FAQ from the page's own questions. */
function solutionSchema(slug: SolutionSlug) {
  const p = SOLUTIONS[slug];
  const url = `${SITE.url}${p.href}`;
  const crumbs = [
    { name: "Home", item: `${SITE.url}/` },
    { name: "Solutions", item: `${SITE.url}/solutions/` },
    ...(slug === "hub" ? [] : [{ name: p.name, item: url }]),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: p.meta.title,
        description: p.meta.description,
        inLanguage: "en-US",
        isPartOf: { "@id": `${SITE.url}/#website` },
        about: { "@id": `${SITE.url}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: p.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
    ],
  };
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
