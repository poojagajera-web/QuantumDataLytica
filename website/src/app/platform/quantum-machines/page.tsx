import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qmScene, qmFigs } from "@/components/feature/pages/QuantumMachines";
import { QmBuild, QmPlan, QmPython, QmReuse } from "@/components/feature/pages/QmStory";

// Quantum Machines: SEO/02 Platform/03 Quantum Machines (draft copy, 14 October 2026).
// Sections 2–5 have this page's own designs (QmStory); the first stays on the shared stage.
export const metadata: Metadata = featureMeta("quantum-machines");

export default function QuantumMachinesPage() {
  return <FeaturePage slug="quantum-machines" scene={qmScene} figs={qmFigs} own={{ 1: <QmBuild />, 2: <QmPython />, 3: <QmReuse />, 4: <QmPlan /> }} />;
}
