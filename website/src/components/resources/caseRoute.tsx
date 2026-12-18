import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { getUseCase } from "@/content/pages";
import { ORG_ID, SITE } from "@/lib/site";
import { UseCaseDetail } from "./UseCaseDetail";
import { meta, pageSchema } from "./parts";

// What every use case route shares (they keep the old site's addresses: /use-cases/…/ and one
// at /use_cases/…/): metadata from the old page's own SEO title and description (one case has
// none, so its list line stands in), and the page with its schema.

const describe = (c: NonNullable<ReturnType<typeof getUseCase>>) => c.description || c.card.line;

export function caseMetadata(path: string): Metadata {
  const c = getUseCase(path);
  if (!c) return {};
  const m = meta(path, { title: c.seoTitle || c.title, description: describe(c) });
  return {
    ...m,
    openGraph: {
      ...m.openGraph,
      type: "article",
      siteName: SITE.name,
      locale: "en_US",
      publishedTime: c.date,
      modifiedTime: c.modified,
      section: c.card.industry,
      images: [{ url: c.card.image, width: c.card.w, height: c.card.h, alt: c.title }],
    },
  };
}

export function CaseRoute({ path }: { path: string }) {
  const c = getUseCase(path);
  if (!c) notFound();
  const url = `${SITE.url}${path}`;
  const schema = pageSchema({
    path,
    name: c.seoTitle || c.title,
    description: describe(c),
    trail: [{ label: "Use Cases", href: "/use-cases/" }, { label: c.title }],
    extra: [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: c.title,
        description: describe(c),
        image: `${SITE.url}${c.card.image}`,
        datePublished: c.date,
        dateModified: c.modified,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        articleSection: c.card.industry,
        wordCount: c.words,
        inLanguage: "en-US",
      },
    ],
  });
  return (
    <>
      <JsonLd data={schema} />
      <UseCaseDetail page={c} />
    </>
  );
}
