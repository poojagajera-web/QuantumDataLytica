// Request a Demo (/request-demo/). Page copy is verbatim from SEO/01 Core/02 Request a Demo/
// Request a Demo/02 Content.md (draft, editorial review required). The form's fields and options
// are the old site's form (quantumdatalytica.com/request-demo/, read 2026-12-11), with two
// changes: the industries follow this site's Solutions pages, and the four fields the SEO copy
// names (name, work email, company, use case) are the required ones.

export const demo = {
  meta: {
    title: "Request a Data Platform Demo | QuantumDataLytica",
    description:
      "See how QDL could handle your data workflow in a 30-minute demo. Share your systems and use case so the conversation starts with work that matters.",
  },
  hero: {
    // H1 "Request a demo of the QDL data platform", split over its two lines.
    title: ["Request a demo of", "the QDL data platform"],
    lead: "See how QDL could handle your data workflow in a 30-minute demo. Share your systems and use case so the conversation starts with work that matters.",
    primary: "Request a demo",
    secondary: { label: "Explore the platform", href: "/platform/" },
    // Short facts drawn from the approved copy (the 30-minute demo; "Bring one task"; "a finished
    // technical specification is not required").
    facts: ["30-minute demo", "Bring one task", "No technical specification required"],
  },
  // The three sections before the form. Not shown since the user removed their section
  // (2026-12-11); kept here, verbatim, in case they return. Each title is split where its accent
  // line begins.
  steps: [
    {
      title: ["Show us the work", "you want to change"],
      body: "A useful demo begins with one process you want to improve. You might be combining reports from different teams, checking information across locations or repeating the same data steps each week. Describe that process in plain words; a finished technical specification is not required.",
    },
    {
      title: ["See the process", "from source to output"],
      body: "The demo introduces the visual Workflow Designer and reusable Quantum Machines. Ask how your data would enter the workflow, which processing steps it needs and where the result should go. You can also discuss scheduling, run history and alerts for failed or slow runs.",
    },
    {
      title: ["Bring the people", "who own the process"],
      body: "Invite the person who uses the output and, where helpful, someone who understands your systems. Together, you can discuss the business question, data access and what a useful first workflow would look like. The aim is a practical discussion about your needs.",
    },
  ],
  begin: {
    title: ["Tell us", "where to begin"],
    body: "Use the form to share your name, work email, company and use case. Mention the tools involved if you know them.",
    // "You can review [pricing](/pricing/) before the conversation."
    caution: "Avoid sending credentials, private customer records or production data through the form.",
    pricing: { before: "You can review ", label: "pricing", href: "/price-calculator/", after: " before the conversation." },
  },
  form: {
    id: "request-demo-form",
    title: "Tell us about your enquiry",
    submit: "Request my demo",
  },
  thanks: {
    title: "Thank you.",
    body: "Your enquiry has been received. The team will review the details you shared.",
    link: { label: "Explore the platform", href: "/platform/" },
  },
  cta: {
    eyebrow: "Get started",
    line1: "Discuss the data process",
    line2: "you want to improve",
    body: "Bring one task, the systems involved and the output your team needs.",
    location: "request-demo-final-cta",
    primary: "Request a demo",
    // The page's own form (the copy's link is /request-demo/, this page).
    primaryHref: "#request-demo-form",
    second: { label: "Explore the platform", href: "/platform/" },
  },
} as const;

// The old form's two paths ("I am contacting you to…"), each described in the words of its
// portal on this site (lib/site.ts, PORTALS).
export const PATHS = [
  { value: "demo", label: "Request a Demo of the Workflow Portal", note: "Build, schedule and run data pipelines." },
  { value: "developer", label: "Join as a Machine Developer", note: "Develop and manage Quantum Machines." },
] as const;

export type DemoPath = (typeof PATHS)[number]["value"];

// The old form's list, with this site's industries (its Solutions pages) in place of Finance.
export const INDUSTRIES = [
  "Hospitality",
  "Healthcare & Pharmacy",
  "Retail & E-commerce",
  "Financial Services",
  "Manufacturing",
  "Education",
  "Technology / SaaS",
  "Government",
  "Other",
] as const;

// "What are you interested in?" (the old form's options, in its order).
export const INTERESTS = [
  "Data & Workflow Automation",
  "AI/ML Model Integration",
  "Collaboration & Workflow Marketplace",
  "Infrastructure & Deployment",
  "Private Environment Setup",
  "Workflow Consultation & Customization",
  "Migration from Existing Systems",
  "Proof-of-Concept or Pilot Projects",
] as const;
