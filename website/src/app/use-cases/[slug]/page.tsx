import type { Metadata } from "next";
import { CaseRoute, caseMetadata } from "@/components/resources/caseRoute";
import { caseKeysUnder } from "@/content/pages";

// One page per use case, at the old site's address (/use-cases/<slug>/).
export const dynamicParams = false;

export function generateStaticParams() {
  return caseKeysUnder("/use-cases/").map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return caseMetadata(`/use-cases/${slug}/`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <CaseRoute path={`/use-cases/${slug}/`} />;
}
