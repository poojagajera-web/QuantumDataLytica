import type { Metadata } from "next";
import { wd, wdFaq, wdSchema } from "@/content/workflowDesigner";
import { SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { WdHeroPortal } from "@/components/platform/WdHeroPortal";
import { WdHow } from "@/components/platform/WdHow";
import { WdTemplates } from "@/components/platform/WdSections";

// Workflow Designer, as a plain product page (user, 2026-12-31): the real portal in the hero, how
// it works in three stacked cards, templates, three questions, and the shared close (its words by
// path). Removed that day (in git at 84df833): the separate canvas section, Quantum Machines (it has
// its own page) and the four tiles about scheduling, QuantumLoop, nesting and monitoring (each has
// its own page, and /platform/ introduces them).
export const metadata: Metadata = {
  title: wd.meta.title,
  description: wd.meta.description,
  alternates: { canonical: "/platform/workflow-designer/" },
  openGraph: { ...SHARE_BASE, title: wd.meta.title, description: wd.meta.description, url: "/platform/workflow-designer/" },
};

export default function WorkflowDesignerPage() {
  return (
    <>
      <JsonLd data={wdSchema} />
      <PlatformHero copy={wd.hero} visual={<WdHeroPortal />} />
      <WdHow />
      <WdTemplates />
      <FaqSection items={wdFaq} eyebrow={wd.faq.eyebrow} title={wd.faq.title} button="Request a demo" location="workflow-designer-faq" />
    </>
  );
}
