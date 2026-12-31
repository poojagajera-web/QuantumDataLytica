import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { moScene, moFigs } from "@/components/feature/pages/Monitoring";

// Real-Time Monitoring: the failed run, the alerts and the history. (Removed 2026-12-31: the
// operating routine and the question for a demo, both advice.)
export const metadata: Metadata = featureMeta("monitoring");

export default function MonitoringPage() {
  return <FeaturePage slug="monitoring" scene={moScene} figs={moFigs} />;
}
