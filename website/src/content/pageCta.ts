import { SIGN_UP } from "./resources";

// The closes of the old site's inner pages rebuilt here (2026-12-18), by exact address (no
// trailing slash), checked before the section closes in the site-wide Cta. Kept apart from the
// pages' own data so the Cta, which runs in the browser, stays small. Words: each old page's own
// closing call to action, split over the close's two lines.

type Close = {
  eyebrow: string;
  line1: string;
  line2: string;
  body: string;
  location: string;
  primary: string;
  primaryHref: string;
  second: { label: string; href: string };
};

const BODY = "Assemble this workflow from reusable Quantum Machines in the visual Workflow Designer. Pay-as-you-go, no infrastructure to manage.";
// "Build <template> in minutes - no code" (each template's own close).
const template = (id: string, what: string): [string, Close] => [
  `/workflows/${id}`,
  {
    eyebrow: "Get started",
    line1: `Build ${what}`,
    line2: "in minutes - no code.",
    body: BODY,
    location: "workflow-template-final-cta",
    primary: "Start free",
    primaryHref: SIGN_UP,
    second: { label: "Request a demo", href: "/request-demo/" },
  },
];

export const PAGE_CTA: Record<string, Close> = Object.fromEntries([
  template("crm-data-sync-workflow", "sync CRM to Google Drive"),
  template("crypto-data-collection-workflow", "scheduled API data collection"),
  template("email-to-drive-import-workflow", "save email attachments to Google Drive"),
  template("news-digest-automation-workflow", "daily news digest email"),
  template("rateshop-automation-workflow", "hotel rate intelligence"),
  template("clinical-data-pipeline-workflow", "clinical data pipeline"),
  [
    "/services/proxy-as-a-service",
    {
      eyebrow: "Get started",
      line1: "Ship data workflows without",
      line2: "owning the proxy layer.",
      body: "Try Proxy as a Service in Quantum DataFactory. No infrastructure to manage, no code changes to existing Quantum Machines.",
      location: "proxy-final-cta",
      primary: "Start free",
      primaryHref: SIGN_UP,
      second: { label: "Talk to us", href: "/request-demo/" },
    },
  ],
  [
    "/master-your-data-with-machine-orchestration",
    {
      eyebrow: "Get started",
      line1: "Data is powerful.",
      line2: "Orchestrate it with precision.",
      body: "Take control of your data management workflows with QuantumDataLytica’s Machine Orchestration. Say goodbye to manual processes and inefficiencies — embrace a future where data tasks run seamlessly, automatically, and with complete control.",
      location: "orchestration-final-cta",
      primary: "Request a demo",
      primaryHref: "/request-demo/",
      second: { label: "Explore the platform", href: "/platform/" },
    },
  ],
]);
