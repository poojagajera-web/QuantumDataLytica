import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { BlogPage } from "@/components/resources/Blog";
import { meta, pageSchema } from "@/components/resources/parts";
import { blog } from "@/content/resources";
import { POSTS } from "@/content/resourceLists";
import { ORG_ID, SITE } from "@/lib/site";

// The Blog: the old site's /blog/, rebuilt as its main page (copy: content/resources.ts).
export const metadata: Metadata = meta("/blog/", blog.meta);

const schema = pageSchema({
  path: "/blog/",
  type: "CollectionPage",
  name: blog.meta.title,
  description: blog.meta.description,
  trail: [{ label: "Blog" }],
  main: {
    "@type": "Blog",
    name: `${SITE.name} Blog`,
    publisher: { "@id": ORG_ID },
    blogPost: POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}${p.href}`,
      datePublished: p.date,
      image: `${SITE.url}${p.image}`,
      author: { "@type": "Person", name: p.author },
    })),
  },
});

export default function Page() {
  return (
    <>
      <JsonLd data={schema} />
      <BlogPage />
    </>
  );
}
