import type { Metadata } from "next";
import { PostRoute, postMetadata } from "@/components/resources/blogRoute";
import { keysUnder } from "@/content/blogPosts";

// The old site's earliest posts live under /blogs/ (with an s): their pages keep that address.
export const dynamicParams = false;

export function generateStaticParams() {
  return keysUnder("/blogs/").map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return postMetadata(`/blogs/${slug}/`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <PostRoute path={`/blogs/${slug}/`} />;
}
