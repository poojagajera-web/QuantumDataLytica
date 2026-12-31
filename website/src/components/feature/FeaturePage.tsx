import type { ReactNode } from "react";
import { FEATURES, type Feature, type FeatureSlug } from "@/content/features";
import { SHARE_BASE, SITE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { FeatureStory, type OwnSections } from "./FeatureStory";

/**
 * One platform feature page: the opening (its words over a window with the page's own scene),
 * the page's sections with their figures, then the questions. The close (Cta) comes from the
 * layout and picks these pages' words by path.
 * A page can draw any section after the first in its own design (`own`).
 */
export function FeaturePage({ slug, scene, figs, own }: { slug: FeatureSlug; scene: ReactNode; figs: readonly ReactNode[]; own?: OwnSections }) {
  const f = FEATURES[slug];
  return (
    <>
      <JsonLd data={featureSchema(f)} />
      <PlatformHero
        copy={{
          crumbs: [{ label: "Home", href: "/" }, { label: "Platform", href: "/platform/" }, { label: f.name }],
          title: f.hero.title,
          em: f.hero.em,
          intro: f.hero.intro,
          highlights: f.hero.highlights,
          location: `${slug}-hero`,
        }}
        visual={scene}
      />
      <FeatureStory f={f} figs={figs} own={own} />
      <FaqSection items={f.faq} eyebrow="FAQ" title={[f.name, "questions."]} button="Request a demo" location={`${slug}-faq`} />
    </>
  );
}

/** The page's metadata. */
export function featureMeta(slug: FeatureSlug) {
  const f = FEATURES[slug];
  return {
    title: f.meta.title,
    description: f.meta.description,
    alternates: { canonical: f.href },
    openGraph: { ...SHARE_BASE, title: f.meta.title, description: f.meta.description, url: f.href },
  };
}

/** The page's JSON-LD (the documents' schema.jsonld shape), its FAQ from the page's own questions. */
function featureSchema(f: Feature) {
  const url = `${SITE.url}${f.href}`;
  const crumbs = [
    { name: "Home", item: `${SITE.url}/` },
    { name: "Platform", item: `${SITE.url}/platform/` },
    { name: f.name, item: url },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: f.meta.title,
        description: f.meta.description,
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
        mainEntity: f.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      },
    ],
  };
}
