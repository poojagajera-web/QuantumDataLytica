import type { Metadata } from "next";
import { wd, wdFaq, wdSchema } from "@/content/workflowDesigner";
import { SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { Designer } from "@/components/platform/Designer";
import { WdBlocks } from "@/components/platform/WdSections";
import { WdHow } from "@/components/platform/WdHow";
import { WdMachines } from "@/components/platform/WdMachines";

// Workflow Designer: SEO/02 Platform/01 Workflow Designer (copy final v1, 14 October 2026),
// built from the /platform/ parts: its hero (with this page's words), the draggable canvas,
// How it works as four stacked cards (WdHow), Quantum Machines as an isometric line (WdMachines),
// the remaining text sections, the FAQ, and the shared close (its words by path).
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
      <PlatformHero copy={wd.hero} />
      <Designer copy={wd.see} />
      <WdHow />
      <WdMachines />
      <WdBlocks />
      <FaqSection items={wdFaq} eyebrow={wd.faq.eyebrow} title={wd.faq.title} button="Request a demo" location="workflow-designer-faq" />
    </>
  );
}
