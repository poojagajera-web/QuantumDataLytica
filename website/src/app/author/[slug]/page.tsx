import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchiveRoute, archiveMetadata } from "@/components/resources/archiveRoute";
import { AUTHORS, getArchive } from "@/content/archives";

// The old blog's author archives, at their old addresses (content/archives.ts).
export const dynamicParams = false;

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return archiveMetadata("author", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getArchive("author", slug)) notFound();
  return <ArchiveRoute kind="author" slug={slug} />;
}
