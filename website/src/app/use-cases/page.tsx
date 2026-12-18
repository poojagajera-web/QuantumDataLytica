import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { UseCasesPage } from "@/components/resources/UseCases";
import { meta, pageSchema } from "@/components/resources/parts";
import { useCases } from "@/content/resources";
import { SITE } from "@/lib/site";
import { USE_CASES } from "@/content/resourceLists";

// Use Cases: the old site's /use-cases/, rebuilt (copy: content/resources.ts).
export const metadata: Metadata = meta("/use-cases/", useCases.meta);

const schema = pageSchema({
  path: "/use-cases/",
  type: "CollectionPage",
  name: useCases.meta.title,
  description: useCases.meta.description,
  trail: [{ label: "Use Cases" }],
  main: {
    "@type": "ItemList",
    itemListElement: USE_CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${SITE.url}${c.href}` })),
  },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <UseCasesPage />
    </>
  );
}
