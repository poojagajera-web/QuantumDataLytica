import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// /robots.txt (SEO/12 Utility/02 Robots.txt): crawling is allowed and the sitemap is named at its
// production address. Staging is kept out of search by the noindex tag (app/layout.tsx), not by a
// Disallow here: a crawler cannot read the noindex of a page it is not allowed to fetch.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
