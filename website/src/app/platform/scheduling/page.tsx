import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { scScene, scFigs } from "@/components/feature/pages/Scheduling";
import { ScAccountable, ScApproaches, ScProcessFirst } from "@/components/feature/pages/ScStory";

// Scheduling & Automation: SEO/02 Platform/06 Scheduling & Automation (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("scheduling");

export default function SchedulingPage() {
  return <FeaturePage slug="scheduling" scene={scScene} figs={scFigs} own={{ 1: <ScApproaches />, 2: <ScProcessFirst />, 4: <ScAccountable /> }} />;
}
