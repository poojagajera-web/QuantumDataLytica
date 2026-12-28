import type { Metadata } from "next";
import { home } from "@/content/home";
import { SHARE_BASE, SITE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Marketplace } from "@/components/home/Marketplace";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Industries } from "@/components/home/Industries";
import { Capabilities } from "@/components/home/Capabilities";
import { Feedback } from "@/components/home/Feedback";
import { Blog } from "@/components/home/Blog";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
  openGraph: { ...SHARE_BASE, title: home.meta.ogTitle, description: home.meta.description, url: "/" },
};

// FAQPage text must match the visible FAQ word for word, so both read from the same source.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE.url}/#faq`,
  mainEntity: home.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      {/* A refresh opens on the hero, whole (user, 2026-12-02). The browser would put the
          page back where it was, but it does so before the scroll story is set up, against a
          page half as long, and lands off (163px down from the top). A link to a section
          (#solve) still goes there. Runs as the page is read, before the browser restores. */}
      <script dangerouslySetInnerHTML={{ __html: `try{history.scrollRestoration="manual"}catch(e){}` }} />
      {/* One scroll stage: the hero, Integrations (user, 2026-12-28), "What you can solve" (01),
          and "Without / With QuantumDataLytica" with the bill (02). */}
      <Hero />
      <Marketplace />
      {/* (In the place of "Routine, rethought": user, 2026-12-24.) */}
      <HowItWorks />
      <Industries />
      {/* (In the place of "From moving information to using it" and Impact: user, 2026-12-24.) */}
      <Capabilities />
      <Feedback />
      <Blog />
      {/* Five of the ten questions at first, then "Show all" (user, 2026-12-24). */}
      <FaqSection title={home.faq.title} initial={5} />
    </>
  );
}
