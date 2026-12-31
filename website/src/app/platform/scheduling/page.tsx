import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { scScene, scFigs } from "@/components/feature/pages/Scheduling";
import { ScApproaches } from "@/components/feature/pages/ScStory";

// Scheduling & Automation: the start rule, and its three kinds. (Removed 2026-12-31: building the
// process first and loops are questions in the FAQ now; nesting has its own page, and following
// the runs is the Monitoring page's.)
export const metadata: Metadata = featureMeta("scheduling");

export default function SchedulingPage() {
  return <FeaturePage slug="scheduling" scene={scScene} figs={scFigs} own={{ 1: <ScApproaches /> }} />;
}
