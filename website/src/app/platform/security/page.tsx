import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { seScene, seFigs } from "@/components/feature/pages/Security";
import { SeDataStays } from "@/components/feature/pages/SeStory";

// Security & Compliance: SEO/02 Platform/08 Security & Compliance (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("security");

// Sections 3 (Keep activity reviewable) and 4 (Map the complete data path) hidden by the user,
// 2026-12-11 (null); in their place, a section of its own: your data is not stored in QuantumDataLytica.
export default function SecurityPage() {
  return <FeaturePage slug="security" scene={seScene} figs={seFigs} own={{ 2: null, 3: <SeDataStays /> }} />;
}
