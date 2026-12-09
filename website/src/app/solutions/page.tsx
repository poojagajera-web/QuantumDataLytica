import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// The Solutions hub: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("hub");

export default function SolutionsPage() {
  return <SolutionPage slug="hub" />;
}
