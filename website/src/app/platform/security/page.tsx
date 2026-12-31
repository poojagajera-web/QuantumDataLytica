import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { seScene, seFigs } from "@/components/feature/pages/Security";
import { SeDataStays } from "@/components/feature/pages/SeStory";

// Security & Compliance: roles, and a section of its own (user, 2026-12-11): your data is not stored
// in QuantumDataLytica. (Removed 2026-12-31: encryption, which the opening already shows, and what to
// bring to a review, a question in the FAQ now. The audit trail and the data path were hidden by the
// user on 2026-12-11.)
export const metadata: Metadata = featureMeta("security");

export default function SecurityPage() {
  return <FeaturePage slug="security" scene={seScene} figs={seFigs} own={{ 1: <SeDataStays /> }} />;
}
