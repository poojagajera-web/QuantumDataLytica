import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { seScene, seFigs } from "@/components/feature/pages/Security";

// Security & Compliance: SEO/02 Platform/08 Security & Compliance (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("security");

export default function SecurityPage() {
  return <FeaturePage slug="security" scene={seScene} figs={seFigs} />;
}
