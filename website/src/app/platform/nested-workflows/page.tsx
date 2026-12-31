import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { nwScene, nwFigs } from "@/components/feature/pages/NestedWorkflows";
import { NwHandoff } from "@/components/feature/pages/NwStory";

// Nested Workflows: one place for a repeated sequence, and its handoff. (Removed 2026-12-31: machine
// or workflow, and nesting or looping, are questions in the FAQ now; explaining the larger process
// was the Workflow Designer again.)
export const metadata: Metadata = featureMeta("nested-workflows");

export default function NestedWorkflowsPage() {
  return <FeaturePage slug="nested-workflows" scene={nwScene} figs={nwFigs} own={{ 1: <NwHandoff /> }} />;
}
