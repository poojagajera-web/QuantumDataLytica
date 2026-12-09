import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Healthcare: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("healthcare");

export default function HealthcarePage() {
  return <SolutionPage slug="healthcare" />;
}
