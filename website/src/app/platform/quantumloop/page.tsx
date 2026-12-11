import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qlScene, qlFigs } from "@/components/feature/pages/QuantumLoop";
import { QlReview, QlTiming, QlVisual, QlWhere } from "@/components/feature/pages/QlStory";

// QuantumLoop: SEO/02 Platform/04 QuantumLoop (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("quantumloop");

export default function QuantumLoopPage() {
  return <FeaturePage slug="quantumloop" scene={qlScene} figs={qlFigs} own={{ 1: <QlWhere />, 2: <QlVisual />, 3: <QlTiming />, 4: <QlReview /> }} />;
}
