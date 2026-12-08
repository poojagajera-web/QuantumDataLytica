import type { Metadata } from "next";
import { FeaturePage, featureMeta } from "@/components/feature/FeaturePage";
import { qmScene, qmFigs } from "@/components/feature/pages/QuantumMachines";

// Quantum Machines: SEO/02 Platform/03 Quantum Machines (draft copy, 14 October 2026).
export const metadata: Metadata = featureMeta("quantum-machines");

export default function QuantumMachinesPage() {
  return <FeaturePage slug="quantum-machines" scene={qmScene} figs={qmFigs} />;
}
