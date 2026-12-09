import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServicesPage } from "@/components/resources/Services";
import { meta, pageSchema } from "@/components/resources/parts";
import { services } from "@/content/resources";
import { ORG_ID } from "@/lib/site";

// Services: the old site's /services/, rebuilt (copy: content/resources.ts).
export const metadata: Metadata = meta("/services/", services.meta);

const schema = pageSchema({
  path: "/services/",
  name: services.meta.title,
  description: services.meta.description,
  trail: [{ label: "Services" }],
  main: {
    "@type": "Service",
    name: services.available.service.name,
    description: services.available.service.body,
    provider: { "@id": ORG_ID },
    url: services.available.service.href,
  },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <ServicesPage />
    </>
  );
}
