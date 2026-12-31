import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qlScene, qlFigs } from "@/components/feature/pages/QuantumLoop";
import { QlWhere } from "@/components/feature/pages/QlStory";

// QuantumLoop: one set of steps, and where it helps. (Removed 2026-12-31: building the steps on the
// canvas is the Workflow Designer page's; loop or schedule is a question in the FAQ now.)
export const metadata: Metadata = featureMeta("quantumloop");

export default function QuantumLoopPage() {
  return <FeaturePage slug="quantumloop" scene={qlScene} figs={qlFigs} own={{ 1: <QlWhere /> }} />;
}
