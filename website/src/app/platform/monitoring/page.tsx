import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { moScene, moFigs } from "@/components/feature/pages/Monitoring";

// Real-Time Monitoring: SEO/02 Platform/05 Real-Time Monitoring (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("monitoring");

export default function MonitoringPage() {
  return <FeaturePage slug="monitoring" scene={moScene} figs={moFigs} />;
}
