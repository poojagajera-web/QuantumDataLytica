import Link from "@/components/ui/SiteLink";
import { SITE, ORG_ID, WEBSITE_ID, SHARE_BASE } from "@/lib/site";
import s from "./parts.module.scss";

// Small parts the Resources pages share: the breadcrumb, each page's schema, and a date format
// that reads the same on the server and in the browser (no time zones involved).

type Crumb = { label: string; href?: string };

export function Crumbs({ trail, light, className }: { trail: Crumb[]; light?: boolean; className?: string }) {
  const items: Crumb[] = [{ label: "Home", href: "/" }, ...trail];
  return (
    <nav className={[s.crumbs, className].filter(Boolean).join(" ")} data-light={light ? "" : undefined} aria-label="Breadcrumb">
      <ol>
        {items.map((c) =>
          c.href ? (
            <li key={c.label}>
              <Link href={c.href}>{c.label}</Link>
            </li>
          ) : (
            <li key={c.label} aria-current="page">
              {c.label}
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-09-29" → "Sep 29, 2026". */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** A page's WebPage (or a subtype) and its breadcrumb, plus any extra nodes. */
export function pageSchema({
  path,
  name,
  description,
  type = "WebPage",
  trail,
  extra = [],
  main,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  trail: Crumb[];
  extra?: object[];
  main?: object;
}) {
  const url = `${SITE.url}${path}`;
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        ...(main ? { mainEntity: main } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: c.href ? `${SITE.url}${c.href}` : url,
        })),
      },
      ...extra,
    ],
  };
}

/** A page's metadata from its old title and description. */
export function meta(path: string, m: { title: string; description: string }) {
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: path },
    openGraph: { ...SHARE_BASE, title: m.title, description: m.description, url: path },
  };
}
