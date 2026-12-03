import type { Metadata } from "next";
import { home } from "@/content/home";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { Marquee, MarqueePhrase } from "@/components/ui/Marquee";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Changes } from "@/components/home/Changes";
import { Routine } from "@/components/home/Routine";
import { Industries } from "@/components/home/Industries";
import { Difference } from "@/components/home/Difference";
import { Impact } from "@/components/home/Impact";
import { Uses } from "@/components/home/Uses";
import { Feedback } from "@/components/home/Feedback";
import { Blog } from "@/components/home/Blog";
import { FaqSection } from "@/components/home/FaqSection";

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: "/" },
  openGraph: { title: home.meta.ogTitle, description: home.meta.description, url: "/" },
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
          (#problem) still goes there. Runs as the page is read, before the browser restores. */}
      <script dangerouslySetInnerHTML={{ __html: `try{history.scrollRestoration="manual"}catch(e){}` }} />
      {/* One scroll stage: the hero, "The reality" (01), and "Bring it together" (02). */}
      <Hero />
      <Marquee items={[<MarqueePhrase key="phrase" {...home.hero.marquee} />]} tone="dim" />
      <HowItWorks />
      <Changes />
      <Routine />
      <Industries />
      <Difference />
      <Impact />
      <Uses />
      <Feedback />
      <Blog />
      <FaqSection />
    </>
  );
}
