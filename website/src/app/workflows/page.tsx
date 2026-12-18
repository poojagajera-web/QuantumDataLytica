import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { WorkflowsPage } from "@/components/resources/Workflows";
import { meta, pageSchema } from "@/components/resources/parts";
import { workflows } from "@/content/resources";
import { SITE } from "@/lib/site";

// Workflows: the old site's /workflows/, rebuilt (copy: content/resources.ts).
export const metadata: Metadata = meta("/workflows/", workflows.meta);

const schema = pageSchema({
  path: "/workflows/",
  type: "CollectionPage",
  name: workflows.meta.title,
  description: workflows.meta.description,
  trail: [{ label: "Workflows" }],
  main: {
    "@type": "ItemList",
    itemListElement: workflows.items.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `${SITE.url}/workflows/${t.id}/` })),
  },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <WorkflowsPage />
    </>
  );
}
