import type { Metadata } from "next";
import { home } from "@/content/backup";
import { Marquee, MarqueePhrase } from "@/components/ui/Marquee";
import { Hero } from "@/components/backup/Hero";
import { HowItWorks } from "@/components/backup/HowItWorks";
import { Changes } from "@/components/backup/Changes";
import { Routine } from "@/components/backup/Routine";
import { Signal } from "@/components/backup/Signal";
import { Industries } from "@/components/backup/Industries";
import { Difference } from "@/components/backup/Difference";
import { Impact } from "@/components/backup/Impact";
import { Uses } from "@/components/backup/Uses";
import { Blog } from "@/components/backup/Blog";
import { FaqSection } from "@/components/backup/FaqSection";

// The first home page as it was on 2026-12-01, kept whole with its own sections and words
// (components/backup, content/backup), so changes to the home page never reach it. A copy must
// never compete with the real one in search: always noindex, and no FAQ schema (the home page
// carries it).
export const metadata: Metadata = {
  title: "Home page backup | QuantumDataLytica",
  robots: { index: false, follow: false },
  alternates: { canonical: "/backup/" },
};

export default function BackupPage() {
  return (
    <>
      {/* One scroll stage: the hero, "The reality" (01), and "Bring it together" (02). */}
      <Hero />
      <Marquee items={[<MarqueePhrase key="phrase" {...home.hero.marquee} />]} tone="dim" />
      <HowItWorks />
      <Changes />
      <Routine />
      <Signal />
      <Industries />
      <Difference />
      <Impact />
      <Uses />
      <Blog />
      <FaqSection />
    </>
  );
}
