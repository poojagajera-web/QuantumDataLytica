import type { Metadata } from "next";
import { wd, wdFaq, wdSchema } from "@/content/workflowDesigner";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { Designer } from "@/components/platform/Designer";
import { WdSteps, WdBlocks } from "@/components/platform/WdSections";

// Workflow Designer: SEO/02 Platform/01 Workflow Designer (copy final v1, 14 October 2026),
// built from the /platform/ parts: its hero (with this page's words), the draggable canvas,
// four steps, three text sections, the FAQ, and the shared close (its words by path).
export const metadata: Metadata = {
  title: wd.meta.title,
  description: wd.meta.description,
  alternates: { canonical: "/platform/workflow-designer/" },
  openGraph: { title: wd.meta.title, description: wd.meta.description, url: "/platform/workflow-designer/" },
};

export default function WorkflowDesignerPage() {
  return (
    <>
      <JsonLd data={wdSchema} />
      <PlatformHero copy={wd.hero} />
      <Designer copy={wd.see} />
      <WdSteps />
      <WdBlocks />
      <FaqSection items={wdFaq} eyebrow={wd.faq.eyebrow} title={wd.faq.title} button="Request a demo" location="workflow-designer-faq" />
    </>
  );
}
