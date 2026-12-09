import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Financial Services: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("financial-services");

export default function FinancialServicesPage() {
  return <SolutionPage slug="financial-services" />;
}
