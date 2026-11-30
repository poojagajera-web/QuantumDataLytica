import { isBuilt } from "@/lib/site";

// Where a platform feature is introduced on /platform/ itself.
const ON_PLATFORM: Record<string, string> = {
  "/platform/workflow-designer/": "#designer",
  "/platform/quantum-machines/": "#machines",
  "/platform/scheduling/": "#automation",
  "/platform/quantumloop/": "#automation",
  "/platform/nested-workflows/": "#automation",
  "/platform/monitoring/": "#monitoring",
  "/platform/data-integration/": "#integrations",
  "/platform/security/": "#trust",
  "/templates/": "#templates",
  "/integrations/": "#integrations",
  "/pricing/": "#trust",
};

/**
 * The handoff's rule: a link to a page that isn't built yet goes to its hub for now. Cards on
 * /platform/ go to the section about that feature; once the page is in BUILT_ROUTES they go
 * to the page itself.
 */
export const orSection = (href: string) => (isBuilt(href) ? href : (ON_PLATFORM[href] ?? href));
