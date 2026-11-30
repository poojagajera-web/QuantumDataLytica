import type { Metadata } from "next";
import { platform, platformSchema } from "@/content/platform";
import { JsonLd } from "@/components/ui/JsonLd";
import { Marquee } from "@/components/ui/Marquee";
import { FaqSection } from "@/components/home/FaqSection";
import { PlatformHero } from "@/components/platform/PlatformHero";
import { Pillars } from "@/components/platform/Pillars";
import { How } from "@/components/platform/How";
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
  openGraph: { title: meta.ogTitle, description: meta.ogDescription, url: "/platform/" },
};

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={platformSchema} />
      <PlatformHero />
      <Marquee items={[...platform.marquee]} tone="dim" />
      <Pillars />
      <How />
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
