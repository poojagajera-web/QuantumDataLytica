import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { LegalPage } from "@/components/resources/Legal";
import { meta, pageSchema } from "@/components/resources/parts";
import { LEGAL } from "@/content/pages";

// The old site's /terms-and-conditions/, word for word (content/pages/legal.json).
const PATH = "/terms-and-conditions/";
const doc = LEGAL[PATH];

export const metadata: Metadata = meta(PATH, doc.meta);

const schema = pageSchema({ path: PATH, name: doc.meta.title, description: doc.meta.description, trail: [{ label: doc.title }] });

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <LegalPage path={PATH} />
    </>
  );
}
