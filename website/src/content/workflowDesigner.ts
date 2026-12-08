// Workflow Designer page copy: SEO/02 Platform/01 Workflow Designer/02 Content.md ("Final v1 ·
// 14 October 2026"). The FAQ answers are the FAQPage schema's text, word for word.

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
      "Build the steps behind your reports on a canvas you can follow. QuantumDataLytica’s Workflow Designer lets you connect ready-made Quantum Machines into a data pipeline without writing code.",
    second: { label: "Browse templates", href: "/templates/" },
    highlights: ["Visual canvas", "Ready-made Quantum Machines", "No code", "Templates to start from"],
    location: "workflow-designer-hero",
  },
  see: {
    eyebrow: "On the canvas",
    kicker: "Build visually",
    title: ["See how your data", "becomes a report."],
    body: [
      "Workflow Designer puts the steps of a data process on a visual canvas. You can follow how information moves from its source through preparation to its destination.",
      "That matters when a report depends on several systems and someone has to bring the information together each time. Build those repeatable steps into a workflow, then use the wider platform to schedule and monitor it.",
    ],
  },
  how: {
    eyebrow: "How it works",
    title: ["How the visual data", "pipeline builder works"],
    lead: "You build a pipeline by choosing ready-made steps, placing them on the canvas and connecting them in order.",
    steps: [
      {
        title: "Choose the information you need",
        line: "Start with the systems and files behind the job: a database, a business tool, cloud storage or an API connection. The available connection determines how data enters or leaves your workflow.",
      },
      {
        title: "Add the steps that do the work",
        line: "Drag Quantum Machines onto the canvas. Each machine handles a defined job, such as extracting data, transforming it or analysing it. Connect the steps to form the process your report needs.",
      },
      {
        title: "Build around a repeatable job",
        line: "Use the canvas to assemble the sequence once rather than perform the same data preparation by hand each time. You can also begin with a template and adapt it to your systems.",
      },
      {
        title: "Set it running and follow the results",
        line: "Use scheduling to run the pipeline at the right time, then follow its status in monitoring. Workflow Designer builds the process; the platform handles when it runs and shows how each run progresses.",
      },
    ],
  },
  blocks: [
    {
      key: "machines",
      eyebrow: "Quantum Machines",
      title: ["Give each step", "a clear job."],
      body: [
        "Quantum Machines are the reusable building blocks of your workflow. An extraction machine brings data in; a transformation machine prepares it; an analysis machine processes it for the next step.",
        "You assemble those jobs visually, so the process stays connected to the work you need done. For a requirement outside the ready-made blocks, developers can build a custom machine in Python.",
      ],
      links: [
        { label: "Explore the Developer Hub", href: "/developer/" },
        { label: "How Quantum Machines work", href: "/platform/quantum-machines/" },
      ],
    },
    {
      key: "start",
      eyebrow: "Templates",
      title: ["Start with a job your", "team already knows."],
      body: [
        "A routine reporting process gives your team a concrete place to start. Choose the information it needs, the preparation it requires and where the result should go.",
        "The Templates Hub includes Hotel Rate Intelligence and HubSpot to Airtable to Gmail Sync. Start with a job close to the one your team needs, then adapt the connections and data preparation to your systems.",
      ],
      links: [{ label: "Explore data integration", href: "/platform/data-integration/" }],
    },
    {
      key: "repeat",
      eyebrow: "The wider platform",
      title: ["Keep the repeat work", "out of your day."],
      body: ["The wider platform takes your visual workflow beyond a single run."],
      items: [
        { title: "Scheduling", line: "Run on a timetable, from an event or after another workflow finishes.", link: { label: "Explore scheduling", href: "/platform/scheduling/" } },
        { title: "QuantumLoop", line: "Repeat steps across batches of records, files or locations.", link: { label: "Explore QuantumLoop", href: "/platform/quantumloop/" } },
        { title: "Nested workflows", line: "Reuse a workflow inside another process.", link: { label: "Explore nested workflows", href: "/platform/nested-workflows/" } },
        { title: "Monitoring", line: "Follow run status and investigate failures.", link: { label: "Explore monitoring", href: "/platform/monitoring/" } },
      ],
      links: [
        { label: "See the no-code data pipeline platform", href: "/platform/" },
        { label: "See compute-based pricing", href: "/pricing/" },
      ],
    },
  ],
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

// The FAQ, from the FAQPage schema (so the page and the schema say the same).
export const wdFaq = [
  {
    "question": "Do I need to write code to build a workflow?",
    "answer": "No. You can build workflows visually by connecting ready-made Quantum Machines in Workflow Designer. Each machine performs a defined data task. If your process needs a capability outside those ready-made steps, developers can build a custom machine in Python and make it available to use in your workflow."
  },
  {
    "question": "Can I start from a template?",
    "answer": "Yes. The Templates Hub provides ready-to-run pipelines for common jobs. Choose a template, connect your systems and adapt it to your process. A template gives you a starting structure; the connections and data preparation still need to fit the information your team actually uses."
  },
  {
    "question": "Can the workflow run automatically?",
    "answer": "Yes. QuantumDataLytica can run pipelines on a schedule, in response to an event or after another workflow finishes. You build the process in Workflow Designer and use the platform's scheduling capabilities to control when it runs. Monitoring shows the status of those runs."
  },
  {
    "question": "What does Workflow Designer cost?",
    "answer": "QuantumDataLytica uses pay-as-you-go pricing based on the compute your pipelines use, with no upfront licence or minimum seat count. Review the pricing page for the commercial details, then use a demo to discuss the process you want to build and the usage it may involve."
  }
] as const;

// JSON-LD: SEO/02 Platform/01 Workflow Designer/schema.jsonld, as supplied.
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
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do I need to write code to build a workflow?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You can build workflows visually by connecting ready-made Quantum Machines in Workflow Designer. Each machine performs a defined data task. If your process needs a capability outside those ready-made steps, developers can build a custom machine in Python and make it available to use in your workflow."
          }
        },
        {
          "@type": "Question",
          "name": "Can I start from a template?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The Templates Hub provides ready-to-run pipelines for common jobs. Choose a template, connect your systems and adapt it to your process. A template gives you a starting structure; the connections and data preparation still need to fit the information your team actually uses."
          }
        },
        {
          "@type": "Question",
          "name": "Can the workflow run automatically?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. QuantumDataLytica can run pipelines on a schedule, in response to an event or after another workflow finishes. You build the process in Workflow Designer and use the platform's scheduling capabilities to control when it runs. Monitoring shows the status of those runs."
          }
        },
        {
          "@type": "Question",
          "name": "What does Workflow Designer cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "QuantumDataLytica uses pay-as-you-go pricing based on the compute your pipelines use, with no upfront licence or minimum seat count. Review the pricing page for the commercial details, then use a demo to discuss the process you want to build and the usage it may involve."
          }
        }
      ]
    }
  ]
};
