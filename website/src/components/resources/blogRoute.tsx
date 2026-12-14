import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { getArticle } from "@/content/blogPosts";
import { ORG_ID, SITE } from "@/lib/site";
import { BlogPostPage } from "./BlogPost";
import { meta, pageSchema } from "./parts";

// What every blog post route shares (they keep the old site's addresses: /blog/…/, /blogs/…/
// and one at the top level): its metadata, from the old page's own SEO title and description,
// and the page with its schema.

export function postMetadata(path: string): Metadata {
  const a = getArticle(path);
  if (!a) return {};
  const m = meta(path, { title: a.seoTitle, description: a.description });
  return {
    ...m,
    authors: [{ name: a.author }],
    openGraph: {
      ...m.openGraph,
      type: "article",
      siteName: SITE.name,
      locale: "en_US",
      publishedTime: a.date,
      modifiedTime: a.modified,
      authors: [a.author],
      section: a.category,
      images: [{ url: a.image, width: a.w, height: a.h, alt: a.title }],
    },
  };
}

export function PostRoute({ path }: { path: string }) {
  const a = getArticle(path);
  if (!a) notFound();
  const url = `${SITE.url}${path}`;
  const schema = pageSchema({
    path,
    name: a.seoTitle,
    description: a.description,
    trail: [{ label: "Blog", href: "/blog/" }, { label: a.title }],
    extra: [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: a.title,
        description: a.description,
        image: `${SITE.url}${a.image}`,
        datePublished: a.date,
        dateModified: a.modified,
        author: { "@type": "Person", name: a.author },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        articleSection: a.category,
        wordCount: a.words,
        inLanguage: "en-US",
      },
    ],
  });
  return (
    <>
      <JsonLd data={schema} />
      <BlogPostPage article={a} />
    </>
  );
}
