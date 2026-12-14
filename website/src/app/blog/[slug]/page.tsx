import type { Metadata } from "next";
import { PostRoute, postMetadata } from "@/components/resources/blogRoute";
import { keysUnder } from "@/content/blogPosts";

// One page per blog post, at the old site's address (/blog/<slug>/).
export const dynamicParams = false;

export function generateStaticParams() {
  return keysUnder("/blog/").map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return postMetadata(`/blog/${slug}/`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <PostRoute path={`/blog/${slug}/`} />;
}
