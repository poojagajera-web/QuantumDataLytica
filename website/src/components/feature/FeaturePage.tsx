import type { ReactNode } from "react";
import { FEATURES, type FeatureSlug } from "@/content/features";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { FeatureStory, type OwnSections } from "./FeatureStory";

/**
 * One platform feature page: the opening (its words over a window with the page's own scene),
 * the five sections with their figures, then the questions. The close (Cta) comes from the
 * layout and picks these pages' words by path.
 * A page can draw any of sections 2–5 in its own design (`own`).
 */
export function FeaturePage({ slug, scene, figs, own }: { slug: FeatureSlug; scene: ReactNode; figs: readonly ReactNode[]; own?: OwnSections }) {
  const f = FEATURES[slug];
  return (
    <>
      <JsonLd data={f.schema} />
      <PlatformHero
        copy={{
          crumbs: [{ label: "Home", href: "/" }, { label: "Platform", href: "/platform/" }, { label: f.name }],
          title: f.hero.title,
          em: f.hero.em,
          intro: f.hero.intro,
          second: { label: "Browse templates", href: "/templates/" },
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

/** The page's metadata, from its document. */
export function featureMeta(slug: FeatureSlug) {
  const f = FEATURES[slug];
  return {
    title: f.meta.title,
    description: f.meta.description,
    alternates: { canonical: f.href },
    openGraph: { title: f.meta.title, description: f.meta.description, url: f.href },
  };
}
