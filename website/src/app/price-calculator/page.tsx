import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { PriceCalculatorPage } from "@/components/resources/PriceCalculator";
import { meta, pageSchema } from "@/components/resources/parts";
import { priceCalculator } from "@/content/priceCalculator";
import { SITE } from "@/lib/site";

// Price Calculator (Resources menu; user, 2026-12-11). Copy: content/priceCalculator.ts.
export const metadata: Metadata = meta("/price-calculator/", priceCalculator.meta);

const schema = pageSchema({
  path: "/price-calculator/",
  name: priceCalculator.meta.title,
  description: priceCalculator.meta.description,
  trail: [{ label: "Price Calculator" }],
  // The FAQPage text matches the visible questions word for word (same source).
  extra: [
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/price-calculator/#faq`,
      mainEntity: priceCalculator.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <PriceCalculatorPage />
    </>
  );
}
