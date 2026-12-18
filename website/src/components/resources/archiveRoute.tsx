import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { getArchive, postsIn, type ArchiveKind } from "@/content/archives";
import { AUTHOR_PROFILES } from "@/content/authors";
import { SITE } from "@/lib/site";
import { ArchivePage } from "./Archive";
import { meta, pageSchema } from "./parts";

// Shared by app/category/[slug] and app/author/[slug]: the archive's metadata and page.

export function archiveMetadata(kind: ArchiveKind, slug: string): Metadata {
  const a = getArchive(kind, slug);
  return a ? meta(a.path, { title: a.title, description: a.description }) : {};
}

export function ArchiveRoute({ kind, slug }: { kind: ArchiveKind; slug: string }) {
  const a = getArchive(kind, slug);
  if (!a) return null;
  const posts = postsIn(a);
  const profile = kind === "author" ? AUTHOR_PROFILES[slug] : undefined;
  const schema = pageSchema({
    path: a.path,
    type: kind === "author" ? "ProfilePage" : "CollectionPage",
    name: a.title,
    description: a.description,
    trail: [{ label: "Blog", href: "/blog/" }, { label: a.name }],
    main:
      kind === "author"
        ? {
            "@type": "Person",
            name: a.name,
            url: `${SITE.url}${a.path}`,
            ...(profile && {
              jobTitle: profile.role,
              image: `${SITE.url}${profile.photo}`,
              description: profile.bio[0].replaceAll("**", ""),
              sameAs: [profile.linkedin, profile.x],
            }),
          }
        : {
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}${p.href}`, name: p.title })),
          },
  });
  return (
    <>
      <JsonLd data={schema} />
      <ArchivePage archive={a} />
    </>
  );
}
