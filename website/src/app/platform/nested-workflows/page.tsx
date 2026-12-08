import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { nwScene, nwFigs } from "@/components/feature/pages/NestedWorkflows";

// Nested Workflows: SEO/02 Platform/07 Nested Workflows (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("nested-workflows");

export default function NestedWorkflowsPage() {
  return <FeaturePage slug="nested-workflows" scene={nwScene} figs={nwFigs} />;
}
