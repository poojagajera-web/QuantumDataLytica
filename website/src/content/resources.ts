// The Resources pages (About Us, Services, Workflows, Use Cases, Blog): the old site's own words,
// headings and order (read 2026-12-09), rebuilt as main pages only. Draft until the user signs off.
// Edits from the old pages, each flagged to the user:
// - "QuantumDatalytica" spelled as the brand is now spelled (QuantumDataLytica).
// - About: the claim "recognized with several industry awards" is left out (no source for it).
// - Inner pages (workflow templates, use cases, posts, the proxy service) were rebuilt on
//   2026-12-18 at their old addresses (content/pages.ts); links point at them.

import { SITE } from "@/lib/site";

export const SIGN_UP = "https://datafactory.quantumdatalytica.com/sign-up";
export const CONTACT = "/contact-us/";
/** An address on the site, absolute (for schema). */
export const live = (path: string) => `${SITE.url}${path}`;

export const about = {
  meta: {
    title: "About QuantumDataLytica – Innovators in No-Code Data Automation",
    description: "Discover QuantumDataLytica's mission to simplify data management with AI-powered, no-code solutions. Empowering industries worldwide to unlock data potential.",
  },
  hero: {
    eyebrow: "About QuantumDataLytica",
    title: ["Pioneering data", "management innovation."] as const,
    intro:
      "Learn about the vision and mission that drive QuantumDataLytica, and the core values that shape our dedication to transforming data management and enhancing how businesses leverage data.",
    button: "Let’s get connected",
  },
  who: {
    eyebrow: "Who we are",
    body: "QuantumDataLytica is at the forefront of data management technology, providing innovative solutions that transform complex data into actionable insights. Founded by a team of data scientists and engineers, we are committed to developing technologies that empower businesses to leverage their data efficiently and effectively.",
    button: "Reach out to us",
  },
  // The old page's "Who we are" photo, shown as a full-width band. The caption borrows the
  // statement's own words.
  band: {
    src: "/images/about/who-we-are.jpg",
    width: 2304,
    height: 1237,
    alt: "A hand working a phone and laptop, with data and commerce icons floating above the screens",
    caption: "Complex data into actionable insights",
  },
  mission:
    "Our mission is to simplify data management challenges through advanced technology, enabling organizations of all sizes to unlock the true potential of their data. We strive to deliver scalable, secure, and user-friendly platforms that cater to the unique needs of diverse industries.",
  vision:
    "We envision a world where every business can make data-driven decisions with ease and precision. Our goal is to be the leading provider of data management solutions, continually advancing our technology to meet the evolving needs of our clients.",
  values: {
    title: ["Core", "values."] as const,
    body: [
      "Our Core Values define who we are and guide every decision we make. At QuantumDataLytica, we are committed to integrity, innovation, and customer success.",
      "We strive to empower our clients by providing state-of-the-art data management solutions that drive meaningful impact.",
    ],
    button: "Get in touch now",
    items: ["Innovation", "Integrity", "Customer Focus", "Collaboration"] as const,
  },
  achievements:
    "Since our inception, QuantumDataLytica has successfully deployed solutions across multiple sectors including healthcare, retail, and financial services, significantly improving our clients’ operational efficiency and decision-making capabilities.",
  ahead:
    "As we continue to grow, QuantumDataLytica remains dedicated to investing in research and development to enhance our offerings and expand our reach. We are excited about the future and our role in shaping the next generation of data management technologies.",
  sectors: [
    { label: "Healthcare", href: "/solutions/healthcare/" },
    { label: "Retail", href: "/solutions/retail/" },
    { label: "Financial services", href: "/solutions/financial-services/" },
  ],
};

export const services = {
  meta: {
    title: "Platform Services for Data Automation | QuantumDataLytica",
    description: "Infrastructure capabilities delivered as platform services in Quantum DataFactory — enabled by configuration, not code. Explore QuantumDataLytica services.",
  },
  hero: {
    eyebrow: "Platform services",
    title: ["Infrastructure delivered", "as platform services."] as const,
    intro: "Capabilities your data workflows need — provisioned by Quantum DataFactory instead of rebuilt inside every application. Turn them on with configuration, not code.",
  },
  available: {
    title: ["Available", "platform services."] as const,
    intro: "Every service is delivered by the platform — enabled by configuration, with no changes to your existing Quantum Machines.",
    service: {
      name: "Proxy as a Service",
      body: "Managed, geo-distributed proxy for every Quantum Machine — provisioned at runtime, configured through the platform, and invisible to your existing code.",
      href: "/services/proxy-as-a-service/",
    },
  },
  why: {
    title: ["Why we deliver capabilities", "as services."] as const,
    body: [
      "Infrastructure capabilities should be delivered as platform services — not implemented repeatedly inside every application. When each team wires its own provider auth, rotation logic, and environment-specific settings, business logic gets diluted, environments drift, and maintenance never ends.",
      "Every service on this page follows the same rule: enable it with configuration, keep using standard libraries, and let the platform own the plumbing.",
    ],
    outcome: "Engineering teams spend their time on business solutions, not on maintaining infrastructure that every other team is also maintaining.",
  },
  templates: {
    title: ["Ready-made", "workflow templates."] as const,
    items: [
      { label: "Scheduled API data collection to S3", id: "crypto-data-collection-workflow" },
      { label: "Sync CRM to Google Sheets", id: "crm-data-sync-workflow" },
      { label: "Automated hotel rate shopping", id: "rateshop-automation-workflow" },
    ],
  },
};

export type Template = { id: string; title: string; body: string; nodes: string[]; when: string; hue: string };

export const workflows = {
  meta: {
    title: "No-Code Workflow Templates | QuantumDataLytica",
    // The old page had no description; this one is its own lead, shortened.
    description:
      "Ready-made data pipelines you can assemble from reusable Quantum Machines in the visual Workflow Designer. Pick a template, connect your accounts, set a schedule.",
  },
  hero: {
    eyebrow: "Workflow templates",
    title: ["No-code workflow", "templates."] as const,
    intro:
      "Ready-made data pipelines you can assemble from reusable Quantum Machines in the visual Workflow Designer. Pick a template, connect your accounts, set a schedule - and it runs itself.",
    steps: ["Pick a template", "Connect your accounts", "Set a schedule", "It runs itself"],
  },
  pick: {
    title: ["Pick a workflow", "to build."] as const,
    intro: "Every template is production-ready: scheduling, error handling, and cloud delivery included.",
    included: ["Scheduling", "Error handling", "Cloud delivery"],
  },
  // Each card's little pipeline is drawn from its own description (illustrative).
  items: [
    {
      id: "crm-data-sync-workflow",
      title: "Sync your CRM to Google Sheets",
      body: "Pull records from any REST API and append them to a sheet on your schedule - deduplicated and timestamped, no manual exports.",
      nodes: ["REST API", "Deduplicate", "Timestamp", "Google Sheets"],
      when: "On your schedule",
      hue: "61 126 255",
    },
    {
      id: "crypto-data-collection-workflow",
      title: "Scheduled API data collection to AWS S3",
      body: "Poll any live API and store timestamped records in S3 - building a partitioned historical dataset for analytics and ML.",
      nodes: ["Live API", "Timestamp", "Partition", "AWS S3"],
      when: "Scheduled",
      hue: "245 158 11",
    },
    {
      id: "email-to-drive-import-workflow",
      title: "Save email attachments to Google Drive",
      body: "Read qualifying emails, validate the CSV or Excel attachment, and file it in Drive with a clean date-stamped name.",
      nodes: ["Email", "Validate file", "Date-stamp", "Google Drive"],
      when: "As emails arrive",
      hue: "16 185 129",
    },
    {
      id: "news-digest-automation-workflow",
      title: "Automated daily news digest by email",
      body: "Fetch headlines matching your keywords, curate them into a clean CSV, and email the digest to your team each morning.",
      nodes: ["Headlines", "Keywords", "Curate CSV", "Email digest"],
      when: "Each morning",
      hue: "236 72 153",
    },
    {
      id: "rateshop-automation-workflow",
      title: "Automated hotel rate shopping",
      body: "Pull competitor rates from Booking.com, normalize them into one schema, and append to a Google Sheets tracker on demand.",
      nodes: ["Booking.com", "Normalize", "One schema", "Google Sheets"],
      when: "On demand",
      hue: "139 92 246",
    },
    {
      id: "clinical-data-pipeline-workflow",
      title: "Compliant clinical data pipeline with PII masking",
      body: "Ingest clinical data from S3, classify and tag PII, enforce role-based access with ABAC, and deliver a masked dataset.",
      nodes: ["AWS S3", "Tag PII", "ABAC access", "Masked dataset"],
      when: "Per study load",
      hue: "6 182 212",
    },
  ] satisfies Template[],
  build: {
    title: ["Or assemble your own", "from Quantum Machines."] as const,
    body: "Every template is built from the same reusable Quantum Machines you can use in the visual Workflow Designer.",
  },
};

export const useCases = {
  meta: {
    title: "QuantumDataLytica Use Cases | Real-World Data Automation Success",
    description:
      "Explore real-world success stories of data automation with QuantumDataLytica. Learn how businesses across various industries have optimized their data workflows.",
  },
  hero: {
    eyebrow: "Use cases",
    title: ["Real-world data", "automation success."] as const,
    intro: "Explore real-world success stories of data automation with QuantumDataLytica. Learn how businesses across various industries have optimized their data workflows.",
  },
  latest: {
    title: ["Read our latest", "use cases."] as const,
    intro: "Stay informed with expert insights, data trends, and analytics innovations. Discover the stories shaping the future of data-driven decisions.",
  },
  all: {
    title: ["All", "use cases."] as const,
    intro: "Explore a collection of in-depth articles, industry updates, and data-driven strategies. Your one-stop hub for analytics and innovation insights.",
  },
};

export const blog = {
  meta: {
    title: "QuantumDataLytica Blogs – Insights on No-Code Data Automation & AI",
    description: "Explore a collection of in-depth articles, industry updates, and data-driven strategies. Your one-stop hub for analytics and innovation insights.",
  },
  hero: {
    eyebrow: "Blog",
    title: ["Insights on no-code", "data automation & AI."] as const,
    intro: "Stay informed with expert insights, data trends, and analytics innovations. Discover the stories shaping the future of data-driven decisions.",
  },
  all: {
    title: ["All", "blogs."] as const,
    intro: "Explore a collection of in-depth articles, industry updates, and data-driven strategies. Your one-stop hub for analytics and innovation insights.",
  },
};

// Each Resources page's close (the site-wide Cta), in the old pages' words where they had one.
export const RESOURCE_CTA = {
  "/about-us": {
    eyebrow: "Get in touch",
    line1: "Let’s get",
    line2: "connected.",
    body: "Talk to the team about the data your business already has, and what it could do for you.",
    location: "about-final-cta",
    primary: "Request a demo",
    second: { label: "Contact us", href: CONTACT },
  },
  "/services": {
    eyebrow: "Get started",
    line1: "Build data workflows without",
    line2: "owning the infrastructure.",
    body: "Assemble workflows from reusable Quantum Machines in the visual Workflow Designer. Pay-as-you-go, no infrastructure to manage.",
    location: "services-final-cta",
    primary: "Start free",
    primaryHref: SIGN_UP,
    second: { label: "Request a demo", href: "/request-demo/" },
  },
  "/workflows": {
    eyebrow: "Get started",
    line1: "Pick a template,",
    line2: "and it runs itself.",
    body: "Connect your accounts, set a schedule, and let the workflow do the rest.",
    location: "workflows-final-cta",
    primary: "Start free",
    primaryHref: SIGN_UP,
    second: { label: "Request a demo", href: "/request-demo/" },
  },
  "/use-cases": {
    eyebrow: "Your story next",
    line1: "Bring us one",
    line2: "data problem.",
    body: "Bring your source systems and desired output to a 30-minute demo, and see how the process could work with QuantumDataLytica.",
    location: "use-cases-final-cta",
    primary: "Request a demo",
    second: { label: "Explore solutions", href: "/solutions/" },
  },
  "/blog": {
    eyebrow: "From reading to running",
    line1: "Put the ideas",
    line2: "to work.",
    body: "See how a no-code data pipeline could take one routine job off your team’s hands.",
    location: "blog-final-cta",
    primary: "Request a demo",
    second: { label: "Explore the platform", href: "/platform/" },
  },
  // Contact Us: its close points on to a demo (draft words, not from the old page).
  "/contact-us": {
    eyebrow: "See it in action",
    line1: "Want to see the platform",
    line2: "with your own data?",
    body: "Request a demo and bring one process you would like to automate.",
    location: "contact-final-cta",
    primary: "Request a demo",
    second: { label: "Explore the platform", href: "/platform/" },
  },
} as const;
