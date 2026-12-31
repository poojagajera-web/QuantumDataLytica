import type { FaqItem } from "@/components/ui/Faq";

// Workflow Designer page copy. The title, H1 and headings are the SEO document's (SEO/02 Platform/
// 01 Workflow Designer, final v1, 14 October 2026). The text under them is no longer the document's:
// on 2026-12-31 the user asked for plain product pages without repeated sections, so it was cut to
// the essentials (drafts; don't paste the document's text back). What was removed is in git at
// 84df833: "See how your data becomes a report" (the portal is now the hero's picture), the step
// "Build around a repeatable job", Quantum Machines, and the four tiles about the wider platform
// (each has its own page). The FAQ and its schema read from the same list.

export const wd = {
  meta: {
    title: "Visual Data Pipeline Builder | QuantumDataLytica",
    description:
      "Build data pipelines visually with reusable Quantum Machines. Connect your systems, automate routine reporting and see the steps. Request a demo.",
  },
  hero: {
    crumbs: [
      { label: "Home", href: "/" },
      { label: "Platform", href: "/platform/" },
      { label: "Workflow Designer" },
    ],
    eyebrow: "Workflow Designer",
    title: "A visual data pipeline builder",
    em: "for the work you repeat.",
    intro:
      "Build the steps behind your reports on a canvas you can follow. Connect ready-made Quantum Machines into a data pipeline, without writing code.",
    highlights: ["Visual canvas", "Ready-made Quantum Machines", "No code", "Templates to start from"],
    location: "workflow-designer-hero",
  },
  how: {
    eyebrow: "How it works",
    title: ["How the visual data", "pipeline builder works"],
    lead: "You build a pipeline by choosing ready-made steps, placing them on the canvas and connecting them in order.",
    steps: [
      {
        title: "Choose the information you need",
        line: "Start with the systems and files behind the job: a database, a business tool, cloud storage or an API.",
      },
      {
        title: "Add the steps that do the work",
        line: "Drag Quantum Machines onto the canvas and connect them in order. Each one does a single job, such as extracting, cleaning or analyzing data.",
      },
      {
        title: "Set it running and follow the results",
        line: "Run it now or on a schedule, and follow each step as it runs.",
      },
    ],
  },
  templates: {
    eyebrow: "Templates",
    title: ["Start with a job your", "team already knows."],
    body: "The Templates Hub has ready-to-run pipelines for common jobs, such as Hotel Rate Intelligence and HubSpot to Airtable to Gmail Sync. Pick the closest one, connect your systems and change whatever you need.",
    link: { label: "Explore data integration", href: "/platform/data-integration/" },
  },
  faq: {
    eyebrow: "FAQ",
    title: ["Workflow Designer", "questions."],
  },
  cta: {
    eyebrow: "Get started",
    line1: "See your routine data work",
    line2: "on the canvas.",
    body: "Bring one reporting job to a 30-minute demo. See how Workflow Designer connects the steps behind a repeatable data process.",
  },
} as const;

export const wdFaq: readonly FaqItem[] = [
  {
    question: "Do I need to write code to build a workflow?",
    answer:
      "No. You build a workflow by connecting ready-made Quantum Machines on the canvas. If a step needs something special, a developer can add a custom machine in Python.",
    link: { label: "Visit the Developer Hub", href: "/developer/" },
  },
  {
    question: "Can the workflow run automatically?",
    answer: "Yes. Run it on a timetable, when an event happens, or after another workflow finishes.",
    link: { label: "See scheduling", href: "/platform/scheduling/" },
  },
  {
    question: "What does Workflow Designer cost?",
    answer:
      "You pay as you go, for the compute your workflows use: CPU, memory and minutes. There is no upfront license and no minimum number of seats.",
    link: { label: "Estimate the cost of a run", href: "/price-calculator/" },
  },
];

// JSON-LD: SEO/02 Platform/01 Workflow Designer/schema.jsonld, with the FAQ read from the page's list.
export const wdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#webpage",
      "url": "https://www.quantumdatalytica.com/platform/workflow-designer/",
      "name": "Visual Data Pipeline Builder | QuantumDataLytica",
      "description": "Build data pipelines visually with reusable Quantum Machines. Connect your systems, automate routine reporting and see the steps. Request a demo.",
      "inLanguage": "en-US",
      "breadcrumb": {
        "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#breadcrumb"
      },
      "about": {
        "@id": "https://www.quantumdatalytica.com/platform/#software"
      },
      "publisher": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.quantumdatalytica.com/platform/#software",
      "name": "QuantumDataLytica",
      "url": "https://www.quantumdatalytica.com/platform/",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "featureList": [
        "Visual Workflow Designer",
        "Reusable Quantum Machines",
        "Scheduling",
        "QuantumLoop",
        "Nested workflows",
        "Monitoring"
      ],
      "publisher": {
        "@id": "https://www.quantumdatalytica.com/#organization"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.quantumdatalytica.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Platform",
          "item": "https://www.quantumdatalytica.com/platform/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Workflow Designer",
          "item": "https://www.quantumdatalytica.com/platform/workflow-designer/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.quantumdatalytica.com/platform/workflow-designer/#faq",
      "mainEntity": wdFaq.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": { "@type": "Answer", "text": item.answer },
      })),
    }
  ]
};
