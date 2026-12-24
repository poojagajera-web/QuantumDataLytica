import type { Metadata } from "next";
import { developer } from "@/content/developer";
import { SITE, ORG_ID, WEBSITE_ID, SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { DevHero } from "@/components/developer/DevHero";
import { DevMachine, DevStart, DevLifecycle, DevResources, DevReview, DevPractices } from "@/components/developer/DevSections";
import { DevWhy } from "@/components/developer/DevWhy";

// Developer Hub: the old site's /developer/ page (and its documentation's commands and machine
// lifecycle), rebuilt in the new design, in the old page's order. Copy: content/developer.ts.
const URL = `${SITE.url}/developer/`;

export const metadata: Metadata = {
  title: developer.meta.title,
  description: developer.meta.description,
  alternates: { canonical: "/developer/" },
  openGraph: { ...SHARE_BASE, title: developer.meta.title, description: developer.meta.description, url: "/developer/" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: developer.meta.title,
      description: developer.meta.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Developer", item: URL },
      ],
    },
  ],
};

export default function DeveloperPage() {
  return (
    <>
      <JsonLd data={schema} />
      <DevHero />
      <DevMachine />
      <DevWhy />
      <DevStart />
      <DevLifecycle />
      <DevResources />
      <DevReview />
      <DevPractices />
    </>
  );
}
