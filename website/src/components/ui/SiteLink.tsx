import NextLink from "next/link";
import type { ComponentProps } from "react";
import { isBuilt } from "@/lib/site";

type SiteLinkProps = ComponentProps<typeof NextLink>;

/**
 * next/link that only prefetches routes which exist. Prefetches for routes that
 * are not built yet are left pending by the router and hold browser connections.
 */
export default function SiteLink({ prefetch, href, ...props }: SiteLinkProps) {
  const path = typeof href === "string" ? href : (href.pathname ?? "");
  return <NextLink href={href} prefetch={isBuilt(path) ? prefetch : false} {...props} />;
}
