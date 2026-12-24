import type { MetadataRoute } from "next";
import { BUILT_ROUTES, SITE } from "@/lib/site";

// /sitemap.xml, from the site's own list of built pages (SEO/12 Utility/01 XML Sitemap): the
// canonical, indexable pages only, at their production addresses. Left out: the thank-you page
// (noindex). The frozen /backup/ copy, the 404 and the redirected addresses are not in the list.
// No lastmod: the pages' change dates are not tracked.
const LEFT_OUT = new Set(["/thank-you/"]);

export default function sitemap(): MetadataRoute.Sitemap {
  return [...BUILT_ROUTES].filter((path) => !LEFT_OUT.has(path)).map((path) => ({ url: `${SITE.url}${path}` }));
}
