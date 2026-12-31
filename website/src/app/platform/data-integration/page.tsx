import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { diScene } from "@/components/feature/pages/DataIntegration";
import { DiCategories, DiFits } from "@/components/feature/pages/DiStory";

// Data Integration: what you can connect, and how the platform fits together. (Removed 2026-12-31,
// as repeats or advice: the source map, scheduling and monitoring, and the handoff brief.)
export const metadata: Metadata = featureMeta("data-integration");

export default function DataIntegrationPage() {
  return <FeaturePage slug="data-integration" scene={diScene} figs={[<DiCategories key="categories" />]} own={{ 1: <DiFits /> }} />;
}
