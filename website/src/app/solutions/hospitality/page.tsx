import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Hospitality: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("hospitality");

export default function HospitalityPage() {
  return <SolutionPage slug="hospitality" />;
}
