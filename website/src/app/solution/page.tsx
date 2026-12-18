import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { SolutionPage } from "@/components/resources/Solution";
import { meta, pageSchema } from "@/components/resources/parts";
import { dataSolution as d } from "@/content/dataSolution";

// The old site's /solution/ ("Revolutionizing Data Management"), rebuilt at its own address
// (content/dataSolution.ts). The industry pages live at /solutions/.
export const metadata: Metadata = meta(d.path, d.meta);

const schema = pageSchema({
  path: d.path,
  name: d.meta.title,
  description: d.meta.description,
  trail: [{ label: "Solution" }],
  main: {
    "@type": "ItemList",
    name: `${d.components.title[0]} ${d.components.title[1]}`,
    itemListElement: d.components.items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name })),
  },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <SolutionPage />
    </>
  );
}
