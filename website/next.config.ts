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
};

export default nextConfig;
