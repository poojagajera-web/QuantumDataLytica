import type { Metadata } from "next";
import { platform, platformSchema } from "@/content/platform";
import { SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { Pillars } from "@/components/platform/Pillars";
import { Designer } from "@/components/platform/Designer";
import { Machines } from "@/components/platform/Machines";
import { Automation } from "@/components/platform/Automation";
import { Monitoring } from "@/components/platform/Monitoring";
import { Integrations } from "@/components/platform/Integrations";
import { Templates } from "@/components/platform/Templates";
import { Proof } from "@/components/platform/Proof";
import { Teams } from "@/components/platform/Teams";
import { Trust } from "@/components/platform/Trust";

const { meta } = platform;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/platform/" },
  openGraph: { ...SHARE_BASE, title: meta.ogTitle, description: meta.ogDescription, url: "/platform/" },
};

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={platformSchema} />
      <PlatformHero />
      <Pillars />
      {/* (How it works was here: removed 2026-12-31. It repeated the Pillars cards just above and
          the home page's How it works, so it now lives on the home page only.) */}
      <Designer />
      <Machines />
      <Automation />
      <Monitoring />
      <Integrations />
      <Templates />
      <Proof />
      <Teams />
      <Trust />
      <FaqSection items={platform.faq.items} eyebrow={platform.faq.eyebrow} title={platform.faq.title} button="Request a demo" location="platform-faq" />
    </>
  );
}
