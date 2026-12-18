import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Local checks only: lets two production builds sit side by side (default ".next").
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  // Every page URL in the approved sitemap ends with a slash.
  trailingSlash: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src/styles")],
  },
  // Old-site addresses with no page of their own (user approved, 2026-12-18): the marketplace
  // app screens go to /marketplace/, and /blogs/ (the old blog's other address) to /blog/.
  // The query comes along, so /blogs/?author=hari-patel opens the blog filtered to that author.
  async redirects() {
    return [
      {
        source: "/:page(market-detail|marketplace-detail-new|marketplace-listing-new|marketplace-developer|profile)",
        destination: "/marketplace/",
        permanent: true,
      },
      { source: "/blogs", destination: "/blog/", permanent: true },
    ];
  },
};

export default nextConfig;
