import type { Metadata } from "next";
import { marketPage } from "@/content/marketplacePage";
import { SITE, ORG_ID, WEBSITE_ID, SHARE_BASE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { Marketplace } from "@/components/marketplace/Marketplace";
import { BuildBand } from "@/components/marketplace/BuildBand";
import { CATS, MACHINES } from "@/components/marketplace/data";

// Marketplace: the old site's /marketplace/ page rebuilt in the new design, the main page only
// (user, 2026-12-07: no pages of its own for each machine; a machine opens in a quick view on
// this page). Copy: content/marketplacePage.ts; machines: content/catalog.ts.
const URL = `${SITE.url}/marketplace/`;

export const metadata: Metadata = {
  title: marketPage.meta.title,
  description: marketPage.meta.description,
  alternates: { canonical: "/marketplace/" },
  openGraph: { ...SHARE_BASE, title: marketPage.meta.title, description: marketPage.meta.description, url: "/marketplace/" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: marketPage.meta.title,
      description: marketPage.meta.description,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#machines` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Marketplace", item: URL },
      ],
    },
    {
      // The machines, by name and category: they have no pages of their own, so no URLs.
      "@type": "ItemList",
      "@id": `${URL}#machines`,
      name: "Quantum Machines",
      numberOfItems: MACHINES.length,
      itemListElement: MACHINES.map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.name,
        description: `${CATS[m.cat].label}. ${m.line}`,
      })),
    },
  ],
};

export default function MarketplacePage() {
  return (
    <>
      <JsonLd data={schema} />
      <Marketplace>
        <BuildBand />
      </Marketplace>
    </>
  );
}
