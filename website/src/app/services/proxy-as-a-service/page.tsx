import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProxyService } from "@/components/resources/ProxyService";
import { meta, pageSchema } from "@/components/resources/parts";
import { proxyService } from "@/content/pages";
import { SITE } from "@/lib/site";

// Proxy as a Service: the old site's /services/proxy-as-a-service/, rebuilt (its words).
export const metadata: Metadata = meta(proxyService.path, proxyService.meta);

const schema = pageSchema({
  path: proxyService.path,
  name: proxyService.meta.title,
  description: proxyService.meta.description,
  trail: [{ label: "Services", href: "/services/" }, { label: "Proxy as a Service" }],
  // The FAQPage text matches the visible questions word for word (same source).
  extra: proxyService.faq?.faq
    ? [
        {
          "@type": "FAQPage",
          "@id": `${SITE.url}${proxyService.path}#faq`,
          mainEntity: proxyService.faq.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ]
    : [],
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <ProxyService />
    </>
  );
}
