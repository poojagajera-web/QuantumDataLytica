import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { DemoPage } from "@/components/demo/DemoPage";
import { meta, pageSchema } from "@/components/resources/parts";
import { demo } from "@/content/requestDemo";

// Request a Demo: copy from SEO/01 Core/02 Request a Demo (content/requestDemo.ts), the form from
// the old site's page.
export const metadata: Metadata = meta("/request-demo/", demo.meta);

const base = pageSchema({ path: "/request-demo/", name: demo.meta.title, description: demo.meta.description, trail: [{ label: "Request a Demo" }] });
// The supplied schema.jsonld also names the page's language.
const schema = { ...base, "@graph": base["@graph"].map((node, i) => (i === 0 ? { ...node, inLanguage: "en-US" } : node)) };

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <DemoPage />
    </>
  );
}
