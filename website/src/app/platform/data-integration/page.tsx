import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { diScene, diFigs } from "@/components/feature/pages/DataIntegration";
import { DiCategories, DiFits, DiHandoff } from "@/components/feature/pages/DiStory";

// Data Integration: SEO/02 Platform/02 Data Integration (draft copy, 14 October 2026).
// Sections 2, 3 and 5 are drawn in their own designs (DiStory).
export const metadata: Metadata = featureMeta("data-integration");

export default function DataIntegrationPage() {
  return <FeaturePage slug="data-integration" scene={diScene} figs={diFigs} own={{ 1: <DiFits />, 2: <DiCategories />, 4: <DiHandoff /> }} />;
}
