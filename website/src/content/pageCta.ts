import { SIGN_UP } from "./resources";

// The closes of single pages, by exact address (no trailing slash), checked before the section
// closes in the site-wide Cta. Kept apart from the pages' own data so the Cta, which runs in the
// browser, stays small. The old site's inner pages (2026-12-18) keep the words of their own closing
// call to action, split over the close's two lines; the templates', the Marketplace's and the price
// calculator's are new (2026-12-31; the last two used to repeat the home page's).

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
// Each template's close, in words that read as a sentence (the old ones did not: "Build sync CRM to …").
const template = (id: string, line1: string, line2 = "without writing code."): [string, Close] => [
  `/workflows/${id}`,
  {
    eyebrow: "Get started",
    line1,
    line2,
    body: BODY,
    location: "workflow-template-final-cta",
    primary: "Start free",
    primaryHref: SIGN_UP,
    second: { label: "Request a demo", href: "/request-demo/" },
  },
];

export const PAGE_CTA: Record<string, Close> = Object.fromEntries([
  [
    "/marketplace",
    {
      eyebrow: "Next step",
      line1: "Found the machines you need?",
      line2: "Put them to work.",
      body: "Connect them in the Workflow Designer, or bring your process to a demo. If a machine is missing, you can build it in Python.",
      location: "marketplace-final-cta",
      primary: "Request a demo",
      primaryHref: "/request-demo/",
      second: { label: "Build a machine", href: "/developer/" },
    },
  ],
  [
    "/price-calculator",
    {
      eyebrow: "Next step",
      line1: "Ready for your",
      line2: "exact price?",
      body: "Bring these numbers to a demo and ask us for your rate.",
      location: "price-calculator-final-cta",
      primary: "Request a demo",
      primaryHref: "/request-demo/",
      second: { label: "Explore the platform", href: "/platform/" },
    },
  ],
  template("crm-data-sync-workflow", "Sync your CRM to Google Drive"),
  template("crypto-data-collection-workflow", "Collect API data on a schedule"),
  template("email-to-drive-import-workflow", "File email attachments"),
  template("news-digest-automation-workflow", "Send a daily news digest"),
  template("rateshop-automation-workflow", "Track competitor hotel rates"),
  template("clinical-data-pipeline-workflow", "Build a clinical data pipeline"),
  [
    "/services/proxy-as-a-service",
    {
      eyebrow: "Get started",
      line1: "Ship data workflows without",
      line2: "owning the proxy layer.",
      body: "Turn it on for one Quantum Machine and run a workflow you already have.",
      location: "proxy-final-cta",
      primary: "Start free",
      primaryHref: SIGN_UP,
      second: { label: "Request a demo", href: "/request-demo/" },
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
