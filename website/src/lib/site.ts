// Approved business facts (SEO/00 Reference/Fact Sheet.md). Keep these identical
// everywhere they appear: footer, contact page and schema.
export const SITE = {
  name: "QuantumDataLytica",
  url: "https://www.quantumdatalytica.com",
  tagline: "Turning business information into meaningful action.",
  email: "info@quantumdatalytica.com",
  phone: "+1 (512) 733-3085",
  phoneHref: "tel:+15127333085",
  address: {
    street: "2451 W Grapevine Mills Cir #547",
    city: "Grapevine",
    region: "TX",
    postalCode: "76051",
    country: "US",
  },
  demoPath: "/request-demo/",
} as const;

// Routes that exist in this build. Add each page here as it is built so links
// to it start prefetching (see components/ui/SiteLink.tsx).
const BUILT_ROUTES = new Set(["/", "/platform/"]);

export const isBuilt = (path: string) => BUILT_ROUTES.has(path.split(/[?#]/)[0] || "/");

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; links: NavLink[]; feature?: NavLink & { eyebrow: string; stat?: string } };
export type NavItem = NavLink | NavGroup;

export const isGroup = (item: NavItem): item is NavGroup => "links" in item;

export const MAIN_NAV: NavItem[] = [
  {
    label: "Platform",
    href: "/platform/",
    links: [
      { label: "Platform overview", href: "/platform/", description: "How the no-code data pipeline platform fits together." },
      { label: "Workflow Designer", href: "/platform/workflow-designer/", description: "Build pipelines visually on a drag-and-drop canvas." },
      { label: "Quantum Machines", href: "/platform/quantum-machines/", description: "Reusable building blocks for every data task." },
      { label: "Data Integration", href: "/platform/data-integration/", description: "Connect databases, SaaS tools, storage and files." },
      { label: "Scheduling & Automation", href: "/platform/scheduling/", description: "Run on a timetable, an event or another workflow." },
      { label: "QuantumLoop", href: "/platform/quantumloop/", description: "Repeat steps across records, files or locations." },
      { label: "Nested Workflows", href: "/platform/nested-workflows/", description: "Reuse proven workflows inside others." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", description: "Live status, alerts and run history." },
      { label: "Security & Compliance", href: "/platform/security/", description: "Encryption, role-based access and audit trails." },
    ],
    feature: {
      eyebrow: "Hotel Switchboard",
      stat: "51%",
      label: "Lower cloud costs across more than 500 properties.",
      href: "/case-studies/hotel-switchboard/",
    },
  },
  {
    label: "Solutions",
    href: "/solutions/",
    links: [
      { label: "Hospitality", href: "/solutions/hospitality/", description: "See what’s driving every property’s revenue." },
      { label: "Healthcare", href: "/solutions/healthcare/", description: "Every location’s operations, one clear view." },
      { label: "Retail & E-commerce", href: "/solutions/retail/", description: "Connect what customers buy with every store." },
      { label: "Financial Services", href: "/solutions/financial-services/", description: "Clear understanding across every branch." },
      { label: "Manufacturing", href: "/solutions/manufacturing/", description: "See how each part shapes the whole." },
      { label: "Education", href: "/solutions/education/", description: "Operational reports your team understands." },
    ],
    feature: {
      eyebrow: "Templates Hub",
      label: "Start from a ready-to-run pipeline instead of a blank canvas.",
      href: "/templates/",
    },
  },
  { label: "Templates", href: "/templates/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Pricing", href: "/pricing/" },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Overview", href: "/platform/" },
      { label: "Workflow Designer", href: "/platform/workflow-designer/" },
      { label: "Quantum Machines", href: "/platform/quantum-machines/" },
      { label: "Data Integration", href: "/platform/data-integration/" },
      { label: "Monitoring", href: "/platform/monitoring/" },
      { label: "Security", href: "/platform/security/" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Hospitality", href: "/solutions/hospitality/" },
      { label: "Healthcare", href: "/solutions/healthcare/" },
      { label: "Retail", href: "/solutions/retail/" },
      { label: "Financial Services", href: "/solutions/financial-services/" },
      { label: "Manufacturing", href: "/solutions/manufacturing/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Templates Hub", href: "/templates/" },
      { label: "Integrations", href: "/integrations/" },
      { label: "Case Studies", href: "/case-studies/" },
      { label: "Blog", href: "/blog/" },
      { label: "Developer Hub", href: "/developer/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Contact", href: "/contact-us/" },
      { label: "Request a demo", href: "/request-demo/" },
    ],
  },
];

export const LEGAL_NAV: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-condition/" },
];
