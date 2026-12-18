import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchiveRoute, archiveMetadata } from "@/components/resources/archiveRoute";
import { CATEGORIES, getArchive } from "@/content/archives";

// The old blog's topic archives, at their old addresses (content/archives.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return archiveMetadata("category", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getArchive("category", slug)) notFound();
  return <ArchiveRoute kind="category" slug={slug} />;
}
