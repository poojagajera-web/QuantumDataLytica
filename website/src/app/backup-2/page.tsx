import type { Metadata } from "next";
import { Hero } from "@/components/backup2/Hero";
import { Marketplace } from "@/components/backup2/Marketplace";
import { Routine } from "@/components/backup2/Routine";
import { Industries } from "@/components/backup2/Industries";
import { Difference } from "@/components/backup2/Difference";
import { Impact } from "@/components/backup2/Impact";
import { Feedback } from "@/components/backup2/Feedback";
import { Blog } from "@/components/backup2/Blog";
import { FaqSection } from "@/components/backup2/FaqSection";

// The home page as it was on 2026-12-24, kept whole with its own sections and words
// (components/backup2, content/backup2), so changes to the home page never reach it. A copy must
// never compete with the real one in search: always noindex, and no FAQ schema (the home page
// carries it). The first copy, from 2026-12-01, is at /backup/.
export const metadata: Metadata = {
  title: "Home page backup 2 | QuantumDataLytica",
  robots: { index: false, follow: false },
  alternates: { canonical: "/backup-2/" },
};

export default function BackupTwoPage() {
  return (
    <>
      {/* As on the home page: a refresh opens on the hero, whole. Runs as the page is read,
          before the browser restores the scroll position. */}
      <script dangerouslySetInnerHTML={{ __html: `try{history.scrollRestoration="manual"}catch(e){}` }} />
      {/* One scroll stage: the hero, "The reality" (01), and "Bring it together" (02). */}
      <Hero />
      <Marketplace />
      <Routine />
      <Industries />
      <Difference />
      <Impact />
      <Feedback />
      <Blog />
      <FaqSection />
    </>
  );
}
