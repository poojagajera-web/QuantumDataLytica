import type { Metadata } from "next";
import { SolutionPage, solutionMeta } from "@/components/solution/SolutionPage";

// Education: SEO/03 Solutions (draft copy, 14 October 2026).
export const metadata: Metadata = solutionMeta("education");

export default function EducationPage() {
  return <SolutionPage slug="education" />;
}
