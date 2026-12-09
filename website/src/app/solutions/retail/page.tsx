import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Retail & E-commerce: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("retail");

export default function RetailPage() {
  return <SolutionPage slug="retail" />;
}
