import type { Metadata } from "next";
import { platform, platformSchema } from "@/content/platform";
import { SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { Designer } from "@/components/platform/Designer";
import { Machines } from "@/components/platform/Machines";
import { Automation } from "@/components/platform/Automation";
import { Monitoring } from "@/components/platform/Monitoring";
import { Integrations } from "@/components/platform/Integrations";
import { Proof } from "@/components/platform/Proof";
import { Trust } from "@/components/platform/Trust";

const { meta } = platform;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/platform/" },
  openGraph: { ...SHARE_BASE, title: meta.ogTitle, description: meta.ogDescription, url: "/platform/" },
};

// The product in one page: each feature once, with a link to its own page. Removed 2026-12-31 (user:
// "remove unnecessary sections … just product site pages"; in git at 84df833): the four Pillars
// cards (the sections below say the same), How it works (it is on the home page), Templates (it is
// on the Workflow Designer page, and in the FAQ) and Built for (it is in the FAQ).
export default function PlatformPage() {
  return (
    <>
      <JsonLd data={platformSchema} />
      <PlatformHero />
      <Designer />
      <Machines />
      <Automation />
      <Monitoring />
      <Integrations />
      <Proof />
      <Trust />
      <FaqSection items={platform.faq.items} eyebrow={platform.faq.eyebrow} title={platform.faq.title} button="Request a demo" location="platform-faq" />
    </>
  );
}
