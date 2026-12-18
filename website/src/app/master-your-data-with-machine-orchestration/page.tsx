import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { OrchestrationPage } from "@/components/resources/Orchestration";
import { meta, pageSchema } from "@/components/resources/parts";
import { orchestration } from "@/content/orchestration";

// The old site's /master-your-data-with-machine-orchestration/, rebuilt (content/orchestration.ts).
const m = meta(orchestration.path, orchestration.meta);
export const metadata: Metadata = {
  ...m,
  openGraph: { ...m.openGraph, images: [{ url: orchestration.evolution.image.src, width: 900, height: 500, alt: orchestration.evolution.image.alt }] },
};

const schema = pageSchema({
  path: orchestration.path,
  name: orchestration.meta.title,
  description: orchestration.meta.description,
  trail: [{ label: "Machine Orchestration" }],
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <OrchestrationPage />
    </>
  );
}
