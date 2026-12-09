import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Manufacturing: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("manufacturing");

export default function ManufacturingPage() {
  return <SolutionPage slug="manufacturing" />;
}
