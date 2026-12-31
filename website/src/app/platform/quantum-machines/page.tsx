import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qmScene, qmFigs } from "@/components/feature/pages/QuantumMachines";
import { QmPython } from "@/components/feature/pages/QmStory";

// Quantum Machines: one clear job each, and custom machines in Python. (Removed 2026-12-31: building
// on the canvas is the Workflow Designer page's, reusing a process is Nested Workflows', and planning
// from the result was advice.)
export const metadata: Metadata = featureMeta("quantum-machines");

export default function QuantumMachinesPage() {
  return <FeaturePage slug="quantum-machines" scene={qmScene} figs={qmFigs} own={{ 1: <QmPython /> }} />;
}
