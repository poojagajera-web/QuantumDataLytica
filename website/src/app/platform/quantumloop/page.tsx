import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qlScene, qlFigs } from "@/components/feature/pages/QuantumLoop";
import { QlTiming, QlVisual, QlWhere } from "@/components/feature/pages/QlStory";

// QuantumLoop: SEO/02 Platform/04 QuantumLoop (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("quantumloop");

// Section 5 (Review the process before expanding it) removed by the user, 2026-12-11: `4: null`.
export default function QuantumLoopPage() {
  return <FeaturePage slug="quantumloop" scene={qlScene} figs={qlFigs} own={{ 1: <QlWhere />, 2: <QlVisual />, 3: <QlTiming />, 4: null }} />;
}
