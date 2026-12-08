import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { diScene, diFigs } from "@/components/feature/pages/DataIntegration";

// Data Integration: SEO/02 Platform/02 Data Integration (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("data-integration");

export default function DataIntegrationPage() {
  return <FeaturePage slug="data-integration" scene={diScene} figs={diFigs} />;
}
