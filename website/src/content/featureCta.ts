// The close shared by the seven platform feature pages (SEO/02 Platform/<page>/02 Content.md,
// [FINAL CTA], the same on each): kept apart from features.ts so the site-wide Cta stays small.
export const FEATURE_CTA = {
  eyebrow: "Get started",
  line1: "See your process",
  line2: "in a working workflow.",
  body: "Bring a recurring data task to a demo and review the steps your team needs.",
} as const;

export const FEATURE_PATHS = [
  "/platform/data-integration/",
  "/platform/quantum-machines/",
  "/platform/quantumloop/",
  "/platform/monitoring/",
  "/platform/scheduling/",
  "/platform/nested-workflows/",
  "/platform/security/",
] as const;
