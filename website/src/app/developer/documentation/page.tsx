import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { DocsPage } from "@/components/resources/Docs";
import { meta, pageSchema } from "@/components/resources/parts";
import { DOCS_META } from "@/content/docs";
import { ORG_ID } from "@/lib/site";

// Developer Documentation: the old site's /developer/documentation/, rebuilt (content/docs.ts).
export const metadata: Metadata = meta("/developer/documentation/", DOCS_META);

const schema = pageSchema({
  path: "/developer/documentation/",
  name: DOCS_META.title,
  description: DOCS_META.description,
  trail: [{ label: "Developer", href: "/developer/" }, { label: "Documentation" }],
  main: { "@type": "TechArticle", headline: "Build, test and publish Quantum Machines", description: DOCS_META.description, publisher: { "@id": ORG_ID }, inLanguage: "en-US" },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <DocsPage />
    </>
  );
}
