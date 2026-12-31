import { BLOG_ROUTES } from "@/content/blog/routes";
import { PAGE_ROUTES } from "@/content/pageRoutes";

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

// What every page's share card carries (the preview a link gets in chat apps and social feeds).
// Next.js replaces the whole `openGraph` object when a page sets its own, so each page spreads
// this in; left to the root layout alone, these were dropped on every page with its own title.
// The picture (1200 x 630, public/brand/share-card.png) is the default, for pages without one
// of their own. It shows the hero headline: draw it again if that headline changes.
export const SHARE_BASE = {
  siteName: SITE.name,
  locale: "en_US",
  type: "website" as const,
  images: [
    {
      url: "/brand/share-card.png",
      width: 1200,
      height: 630,
      alt: "QuantumDataLytica: Turn Data Complexity Into Automated Intelligence.",
    },
  ],
};

// Routes that exist in this build. Add each page here as it is built so links
// to it start prefetching (see components/ui/SiteLink.tsx).
export const BUILT_ROUTES = new Set([
  "/",
  "/platform/",
  "/platform/workflow-designer/",
  "/platform/data-integration/",
  "/platform/quantum-machines/",
  "/platform/quantumloop/",
  "/platform/monitoring/",
  "/platform/scheduling/",
  "/platform/nested-workflows/",
  "/platform/security/",
  "/developer/",
  "/marketplace/",
  "/solutions/",
  "/solutions/hospitality/",
  "/solutions/healthcare/",
  "/solutions/retail/",
  "/solutions/financial-services/",
  "/solutions/education/",
  "/solutions/manufacturing/",
  "/about-us/",
  "/services/",
  "/workflows/",
  "/use-cases/",
  "/developer/documentation/",
  "/blog/",
  "/request-demo/",
  "/contact-us/",
  "/price-calculator/",
  ...BLOG_ROUTES,
  ...PAGE_ROUTES,
]);

export const isBuilt = (path: string) => BUILT_ROUTES.has(path.split(/[?#]/)[0] || "/");

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export type NavLink = { label: string; href: string; description?: string };
// A menu's feature card and its drawing: a saving (stat: two bars), a terminal (code: "$ " lines are
// commands, the rest what they print), a calculator (calc) or three machines (apps: their logos).
export type NavCalc = { rows: [string, string][]; total: [string, string]; note: string; caption: string; ticks: number };
type NavFeature = NavLink & { eyebrow: string; stat?: string; code?: string[]; calc?: NavCalc; apps?: string[] };
export type NavGroup = {
  label: string;
  // The group's own page, where its left card goes. Resources has none (as on the old site).
  href?: string;
  // The left card's title.
  title: string;
  // The left card's little window: a chart of the pages (default), or a browser showing the page
  // (Resources, so the three menus differ: user, 2026-12-04).
  peek?: "browser";
  links: NavLink[];
  feature?: NavFeature;
};
export type NavItem = NavLink | NavGroup;

export const isGroup = (item: NavItem): item is NavGroup => "links" in item;

// The header menu (user, 2026-12-04): the old site's menu (Solution, Developer, Marketplace,
// Resources, then Request a Demo and Portal), with this site's Platform and Solutions mega menus
// kept as they were. The old site's addresses are kept. (Its "Home" was left out at the user's
// word, the same day: the logo goes home.)
export const MAIN_NAV: NavItem[] = [
  {
    label: "Platform",
    href: "/platform/",
    title: "Explore the platform",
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
    // Was the Hotel Switchboard card, which the Solutions menu shows too (2026-12-31).
    feature: {
      eyebrow: "Marketplace",
      apps: ["/brand/apps/gmail.svg", "/brand/apps/google-drive.svg", "/brand/apps/booking-com.svg"],
      label: "Ready-made Quantum Machines for the tools you already use.",
      href: "/marketplace/",
    },
  },
  {
    label: "Solutions",
    href: "/solutions/",
    title: "All industries",
    links: [
      { label: "Hospitality", href: "/solutions/hospitality/", description: "See what’s driving every property’s revenue." },
      // Pharmacy added, merged with Healthcare so the menu keeps its six (user, 2026-12-04: "add
      // pharmacy industry… you can merge any 2 industry if any relatable").
      { label: "Healthcare & Pharmacy", href: "/solutions/healthcare/", description: "Clinics and pharmacies, one clear view." },
      { label: "Retail & E-commerce", href: "/solutions/retail/", description: "Connect what customers buy with every store." },
      { label: "Financial Services", href: "/solutions/financial-services/", description: "Clear understanding across every branch." },
      { label: "Manufacturing", href: "/solutions/manufacturing/", description: "See how each part shapes the whole." },
      { label: "Education", href: "/solutions/education/", description: "Operational reports your team understands." },
    ],
    // Was the Templates Hub; there are no template pages yet, and every case-study link goes to
    // Hotel Switchboard (user, 2026-12-18).
    feature: {
      eyebrow: "Hotel Switchboard",
      stat: "72%",
      label: "Lower cloud costs across 160+ properties.",
      href: "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/",
    },
  },
  { label: "Developer", href: "/developer/" },
  { label: "Marketplace", href: "/marketplace/" },
  {
    // The old site's Resources list, in its order and words; each line is shortened from that
    // page's own description (read 2026-12-04).
    label: "Resources",
    title: "Learn and explore",
    peek: "browser",
    links: [
      { label: "About Us", href: "/about-us/", description: "Our mission to simplify data, without code." },
      { label: "Services", href: "/services/", description: "Platform services, enabled by configuration." },
      { label: "Workflows", href: "/workflows/", description: "Ready-made, no-code workflow templates." },
      { label: "Use Cases", href: "/use-cases/", description: "Real-world data automation success stories." },
      { label: "Documentation", href: "/developer/documentation/", description: "Build, test and publish Quantum Machines." },
      { label: "Blogs", href: "/blog/", description: "Articles, industry updates and strategies." },
      // The Price Calculator was a 7th link here (2026-12-11); the user removed it the same day,
      // as the feature card below leads to it.
    ],
    // The Price Calculator (user, 2026-12-11: in place of the Quantum-CLI card). Its window shows
    // the calculator's opening run (content/priceCalculator.ts; one run since the user removed the
    // workflow and run counts): 1 vCPU, 2 GB and 2 minutes, so 2 vCPU-minutes and 4 GB-minutes.
    // No rate is set, so the price reads as the page has it: on request. Keep these in step with
    // the page's initial values. The line is a draft; "Pay as you go" is the platform page's.
    feature: {
      eyebrow: "Price Calculator",
      label: "Pay as you go. Estimate the compute your pipelines use.",
      href: "/price-calculator/",
      calc: {
        rows: [
          ["Each run", "1 vCPU · 2 GB · 2 min"],
          ["CPU time", "2 vCPU-min"],
          ["RAM time", "4 GB-min"],
        ],
        total: ["Price per run", "On request"],
        note: "Pay as you go",
        caption: "One run",
        ticks: 30,
      },
    },
  },
];

// The header's Portal menu: the old site's three sign-ins, its descriptions shortened.
type Portal = { label: string; icon: string; description: string; login: string; signUp?: string };

export const PORTALS: Portal[] = [
  {
    label: "Data Factory",
    icon: "portal:data-factory",
    description: "Build, schedule and run data pipelines.",
    signUp: "https://datafactory.quantumdatalytica.com/sign-up",
    login: "https://datafactory.quantumdatalytica.com/",
  },
  {
    label: "Developer",
    icon: "portal:developer",
    description: "Develop and manage Quantum Machines.",
    login: "https://developer.quantumdatalytica.com/",
  },
  {
    label: "Community",
    icon: "portal:community",
    description: "Share ideas, solve problems, report issues.",
    login: "https://community.quantumdatalytica.com/login",
  },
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
      { label: "Healthcare & Pharmacy", href: "/solutions/healthcare/" },
      { label: "Retail", href: "/solutions/retail/" },
      { label: "Financial Services", href: "/solutions/financial-services/" },
      { label: "Manufacturing", href: "/solutions/manufacturing/" },
      { label: "Education", href: "/solutions/education/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Marketplace", href: "/marketplace/" },
      { label: "Case Studies", href: "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/" },
      { label: "Blog", href: "/blog/" },
      { label: "Developer Hub", href: "/developer/" },
      { label: "Documentation", href: "/developer/documentation/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about-us/" },
      { label: "Pricing", href: "/price-calculator/" },
      { label: "Contact", href: "/contact-us/" },
      { label: "Request a demo", href: "/request-demo/" },
    ],
  },
];

export const LEGAL_NAV: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-and-conditions/" },
];
