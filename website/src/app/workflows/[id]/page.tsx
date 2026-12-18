import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/ui/JsonLd";
import { WorkflowTemplate } from "@/components/resources/WorkflowTemplate";
import { meta, pageSchema } from "@/components/resources/parts";
import { WORKFLOW_PAGES, getWorkflowPage } from "@/content/pages";
import { SITE } from "@/lib/site";

// One page per workflow template, at the old site's address (/workflows/<id>/), its words.
export const dynamicParams = false;

export function generateStaticParams() {
  return WORKFLOW_PAGES.map((w) => ({ id: w.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const w = getWorkflowPage(id);
  if (!w) return {};
  const m = meta(w.path, w.meta);
  const img = w.hero.image;
  return img ? { ...m, openGraph: { ...m.openGraph, images: [{ url: img.src, width: img.w, height: img.h, alt: w.meta.title }] } } : m;
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const w = getWorkflowPage(id);
  if (!w) notFound();
  const name = `${w.hero.title[0]} ${w.hero.title[1]}`;
  const schema = pageSchema({
    path: w.path,
    name: w.meta.title,
    description: w.meta.description,
    trail: [{ label: "Workflows", href: "/workflows/" }, { label: name }],
    // The FAQPage text matches the visible questions word for word (same source).
    extra: w.faq?.faq
      ? [
          {
            "@type": "FAQPage",
            "@id": `${SITE.url}${w.path}#faq`,
            mainEntity: w.faq.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]
      : [],
  });
  return (
    <>
      <JsonLd data={schema} />
      <WorkflowTemplate page={w} />
    </>
  );
}
