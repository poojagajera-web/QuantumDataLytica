// Platform Overview copy: "QuantumDataLytica — Platform Overview Page (Copy + Developer
// Handoff).docx", sections 2, 5 and 7 (final). Words in `em` are the accent words.
// Illustrative figures inside the drawings (41s, 84 / 120, 02:00…) are the document's own.

import { SITE } from "@/lib/site";

export const platform = {
  meta: {
    title: "No-Code Data Pipeline Platform | QuantumDataLytica",
    description:
      "Build no-code data pipelines on one platform. Connect your systems, automate routine data work, schedule and monitor every run — pay only for what you use.",
    ogTitle: "No-Code Data Pipeline Platform | QuantumDataLytica",
    ogDescription: "Connect every system, build pipelines visually and let routine data work run on its own.",
  },
  hero: {
    crumb: "Platform",
    title: "The no-code data pipeline platform that",
    em: "keeps your business moving.",
    intro:
      "Connect every system you use, shape the data visually, and let routine data work run on schedule. No code, no long IT project, and nothing to install.",
    highlights: ["Visual builder", "Reusable machines", "Scheduling", "Live monitoring", "Pay as you go"],
    diagram: {
      label: "Example pipeline: sources flow through Quantum Machines into reports, dashboards and alerts",
      kind: "Pipeline",
      name: "Nightly revenue view",
      status: "Running",
      sourcesTitle: "Sources",
      sources: ["CRM", "Bookings", "Spreadsheets", "Database"],
      machinesTitle: "Machines",
      machines: ["Extract", "Clean", "Merge", "Analyse"],
      deliveredTitle: "Delivered",
      delivered: ["Dashboard", "Daily report", "Team alert"],
      schedule: ["Schedule", "02:00 daily"],
      last: ["Last run", "41s", "no errors"],
    },
  },
  pillars: {
    eyebrow: "The platform",
    title: ["One platform.", "Every step", "from raw data to action."],
    lead: "Most businesses hold their data together with scripts, spreadsheets and separate tools. QuantumDataLytica replaces all of that with one data automation platform, where every pipeline is built, run and watched in the same place.",
    cards: [
      { key: "machines", kind: "Assemble", title: "Quantum Machines", line: "Ready-made, reusable steps that extract, clean, merge and analyse data. Snap them together; no code needed.", link: "Meet the machines", href: "/platform/quantum-machines/" },
      { key: "designer", kind: "Build", title: "Workflow Designer", line: "A drag-and-drop canvas for building data pipelines. Anyone on the team can see how the data moves.", link: "Explore the designer", href: "/platform/workflow-designer/" },
      { key: "schedule", kind: "Automate", title: "Scheduling & Automation", line: "Run pipelines on a timetable, on an event, or right after another workflow finishes.", link: "See scheduling", href: "/platform/scheduling/" },
      { key: "monitor", kind: "Watch", title: "Real-Time Monitoring", line: "See every run as it happens, and get alerted the moment something needs attention.", link: "View monitoring", href: "/platform/monitoring/" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: ["From scattered sources to an", "automated data pipeline", "in four steps."],
    lead: "No tickets to engineering and no months-long implementation. Here is how a pipeline gets from idea to running.",
    steps: [
      { title: "Connect", line: "Link the systems you already use: databases, SaaS tools, cloud storage, files and APIs." },
      { title: "Build", line: "Drag Quantum Machines onto the canvas and join them into a flow. Filter, clean, merge and enrich your data visually." },
      { title: "Automate", line: "Run it on a schedule, on an event, or after another workflow. Loop through large batches without extra work." },
      { title: "Monitor", line: "Watch every run live. If something fails, you’re alerted right away and can see exactly which step failed." },
    ],
    sources: ["Databases", "SaaS tools", "Cloud storage", "Files", "APIs"],
    blocks: ["Filter", "Clean", "Merge", "Enrich"],
    triggers: ["On a schedule", "On an event", "After another workflow"],
    statement: ["Clean data, on time,", "where decisions get made."],
  },
  designer: {
    eyebrow: "Workflow Designer",
    kicker: "Build visually",
    title: ["A visual data pipeline builder", "your whole team can read."],
    body: "The Workflow Designer is a drag-and-drop canvas. Each block is a step and each line is data moving between steps. Operations leads can follow the logic, and data teams can go further with conditions, loops and reusable sub-workflows.",
    bullets: [
      "Drag-and-drop canvas, no code to write",
      "Conditional branches for “if this, then that” logic",
      "Loops over large batches with QuantumLoop",
      "Workflows inside workflows for complex jobs",
    ],
    link: "Explore the Workflow Designer",
    href: "/platform/workflow-designer/",
    // The real portal, drawn in code from the user's screenshot of the workflow
    // "beta-slack-hubsports" (2026-12-11). Names, figures and notes are the portal's own, as shown.
    portal: {
      label:
        "Illustration: the Workflow Designer in the QuantumDataLytica portal, showing the workflow beta-slack-hubsports. Five numbered notes explain its steps: Trigger, Slack HubSpot Monitor, Store Credentials, Prepare Data and Upload to Drive. Its machines are Starter, hubspot, Password Vault, dataopration-1 and Google Drive, each with its run time this week, this month and this year. The Last Run panel shows a run of 01:27 that cost $0.00565.",
      page: "Workflow",
      name: "beta-slack-hubsports",
      publish: "Publish",
      run: "Run Now",
      tools: ["Notifications", "Scheduler", "Cost & Usage", "Log", "Support", "Config"],
      left: "Machines",
      right: ["Machine Setup", "Status", "Cost Summary"],
      periods: ["This week", "This Month", "This year"],
      details: "Details",
      notes: [
        { title: ["Trigger"], body: ["Workflow starts on", "a schedule or event", "trigger."] },
        { title: ["Slack HubSpot", "Monitor"], body: ["Monitors Slack for new", "HubSpot notifications", "or updates."] },
        { title: ["Store Credentials"], body: ["Retrieve and store", "Password Vault", "credentials securely."] },
        { title: ["Prepare Data"], body: ["Prepare and validate", "data for HubSpot", "operations."] },
        { title: ["Upload to Drive"], body: ["Upload processed", "files and logs to", "Google Drive."] },
      ],
      machines: [
        { name: "Starter", version: "1.0.6", times: ["04s", "36s", "36s"], trend: "87.5%" },
        { name: "hubspot", version: "1.0.3", times: ["04s", "23s", "23s"], trend: "78.95%" },
        { name: "Password Vault", version: "1.0.6", times: ["06s", "50s", "50s"], trend: "86.36%" },
        { name: "dataopration-1", version: "1.0.1", times: ["06s", "31s", "31s"], trend: "76%" },
        { name: "Google Drive", version: "1.0.0", times: ["09s", "35s", "35s"], trend: "65.38%" },
      ],
      last: {
        title: "Last Run",
        run: "Run Now",
        when: "07/20/2026 11:06",
        time: "01:27",
        cost: "$0.00565",
        times: ["1m 51s", "42m 46s", "42m 46s"],
        trend: "61.67%",
      },
      foot: ["AI-Enhanced Machine", "Recommendation"],
    },
  },
  machines: {
    eyebrow: "Quantum Machines",
    title: ["Building blocks,", "not code."],
    lead: "Quantum Machines are ready-made, reusable data services. Each one does a single job well. Snap them together and your pipeline is built. Use the same machine in many workflows, and swap one out without rebuilding the rest.",
    tiles: [
      { key: "extract", kind: "Extract", title: "Pull data in", line: "Collect records from databases, apps, files and websites on a schedule." },
      { key: "transform", kind: "Transform", title: "Clean & shape", line: "Fix formats, remove duplicates and standardise fields so every number matches." },
      { key: "integrate", kind: "Integrate", title: "Join the pieces", line: "Merge data from different systems into one consistent view of the business." },
      { key: "analyse", kind: "Analyse", title: "Find what matters", line: "Calculate trends, scores and summaries that are ready for a report or dashboard." },
      { key: "predict", kind: "Predict", title: "Look ahead", line: "Run machine-learning models inside the pipeline to forecast demand and flag what’s unusual." },
      { key: "hub", kind: "Developer Hub", title: "Build your own", line: "Developers can build custom machines in Python with the Quantum CLI and publish them for any team to use.", href: "/developer/" },
    ],
    termLabel: "Illustration: installing the Quantum CLI, creating a machine called HelloWorld and running it",
    link: "How Quantum Machines work",
    href: "/platform/quantum-machines/",
  },
  automation: {
    eyebrow: "Automation",
    title: ["Set it once.", "It keeps running."],
    lead: "Data workflow automation built into the platform, not bolted on. Three ways to take routine data work off your team’s plate.",
    cards: [
      { key: "schedule", kind: "Scheduling", title: "Runs by the clock or by the event", line: "Trigger pipelines on a timetable, when new data arrives, or when another job completes. Your reports are ready before the morning meeting.", href: "/platform/scheduling/", tags: ["On a schedule", "On an event", "After another workflow"] },
      { key: "loop", kind: "QuantumLoop", title: "Repeat at scale, build once", line: "Apply the same steps to thousands of records, files or locations without copying a single block.", href: "/platform/quantumloop/", tags: ["Records", "Files", "Locations"] },
      { key: "nested", kind: "Nested Workflows", title: "Reuse what already works", line: "Package a proven workflow and drop it inside others. Complex pipelines stay modular and easy to maintain.", href: "/platform/nested-workflows/", tags: ["Package it", "Drop it in", "Reuse it"] },
    ],
    // Each panel's tags label its window: the triggers (as in How it works) name the timeline's
    // lanes, the loop's three kinds are its picker, and the nested steps are its stepper. The
    // windows' words below are drafts for the user's approval; their figures are illustrations.
    cta: "Explore",
    windows: {
      schedule: {
        title: "Today’s runs",
        status: "Live",
        now: "Now",
        toast: "Morning report ready",
        toastTime: "08:00",
        hours:["00:00", "06:00", "12:00", "18:00", "24:00"],
        label: "Illustration: a day of runs, some on a schedule, some on an event and some right after another workflow",
      },
      loop: {
        title: "QuantumLoop",
        running: "Running",
        done: "Done",
        each: "For each",
        built: "Built once",
        steps: ["Pull data", "Clean", "Save"],
        total: 120,
        unit: "locations",
        label: "Illustration: one workflow, built once, running for each of 120 locations",
      },
      nested: {
        title: "Nested workflows",
        status: "Reusable",
        name: "Clean guest data",
        count: "3 steps",
        packaged: "Packaged",
        steps: ["Remove duplicates", "Fix formats", "Merge"],
        parents: [
          ["Bookings", "Weekly report"],
          ["Reviews", "GM alert"],
        ],
        label: "Illustration: a workflow packaged once and dropped into two other workflows",
      },
    },
    statement: ["ETL automation,", "without the ETL project."],
  },
  monitoring: {
    eyebrow: "Monitoring",
    kicker: "Real-time monitoring",
    title: ["See every run.", "Catch every failure."],
    body: "One screen shows what has run, what is running and what needs attention. Alerts reach the right person before a wrong number reaches a report.",
    bullets: ["Live status for every pipeline and step", "Instant alerts when a run fails or slows down", "Run history to see what changed and when"],
    link: "Explore real-time monitoring",
    href: "/platform/monitoring/",
    log: {
      label: "Illustration of the pipeline monitoring view",
      head: ["Today", "6 pipelines", "Live"],
      rows: [
        { name: "Nightly revenue view", sub: "Scheduled · 02:00", time: "41s", status: "OK", tone: "ok" },
        { name: "Guest review sentiment", sub: "Scheduled · 06:00", time: "2m 10s", status: "OK", tone: "ok" },
        { name: "Rate shopping · 120 properties", sub: "QuantumLoop · 84 / 120", time: "", status: "Running", tone: "run", share: 0.7 },
        { name: "Inventory sync", sub: "Event trigger", time: "", status: "Retrying", tone: "warn" },
        { name: "Weekly branch report", sub: "After: revenue view", time: "", status: "Queued", tone: "idle" },
      ],
      alertTitle: "Alert sent",
      alert: "Inventory sync: the source didn’t respond on step 2. Retrying automatically, and the ops lead has been notified.",
    },
  },
  integrations: {
    eyebrow: "Integrations",
    title: ["Connect the tools", "you already run on."],
    lead: "Keep the systems your teams rely on. QuantumDataLytica connects to them and moves the data where it’s needed.",
    items: [
      { key: "db", title: "Databases", line: "Read from and write to the databases behind your operations.", href: "/integrations/databases/", machines: ["MySQL", "PostgreSQL", "MongoDB", "MySQL Backup"] },
      { key: "saas", title: "SaaS tools", line: "CRM, marketing, finance and booking platforms your teams use every day.", href: "/integrations/saas-tools/", machines: ["HubSpot", "Salesforce", "Shopify", "Airtable", "Notion", "Slack", "Trello", "Zoom"] },
      { key: "cloud", title: "Cloud storage", line: "Pick up and drop off files in the cloud automatically.", href: "/integrations/cloud-storage/", machines: ["AWS S3", "Google Drive", "Dropbox", "OneDrive", "SFTP"] },
      { key: "api", title: "APIs & webhooks", line: "Connect any system with an API, and trigger pipelines from events.", href: "/integrations/apis-webhooks/", machines: ["API Integration", "Webhook", "OpenAI", "Weather API", "Global Exchange Rates"] },
      { key: "files", title: "Files & sheets", line: "Spreadsheets and exports come in and are cleaned automatically.", href: "/platform/data-integration/", machines: ["Google Sheet", "File To Data", "Data To File", "JSON To Excel"] },
    ],
    // Each box’s chips are machines on the marketplace today (content/catalog.ts, the old site’s
    // feed, read 2026-12-07): real names, no invented connectors.
    machinesTitle: "On the marketplace",
    hubLabel: "QuantumDataLytica",
    link: "See all integrations",
    href: "/integrations/",
  },
  templates: {
    eyebrow: "Templates",
    title: ["Don’t start from a", "blank canvas."],
    lead: "The Templates Hub has ready-to-run pipelines for common jobs. Pick one, connect your systems and change whatever you need.",
    rows: [
      { title: "Hotel Rate Intelligence", line: "Track competitor rates automatically, every day.", tag: "Hospitality", href: "/templates/hotel-rate-intelligence/" },
      { title: "Hotel Sentiment Analysis", line: "Score guest reviews across sites and spot trends.", tag: "Hospitality", href: "/templates/hotel-sentiment-analysis/" },
      { title: "Clinical Data Pipeline", line: "Bring trial data together, clean and ready to review.", tag: "Healthcare", href: "/templates/clinical-data-pipeline/" },
      { title: "HubSpot → Airtable → Gmail Sync", line: "Keep CRM, tracker and inbox in step without copy-paste.", tag: "Sales & Ops", href: "/templates/hubspot-airtable-sync/" },
    ],
    button: "Browse all templates",
    href: "/templates/",
  },
  proof: {
    eyebrow: "Proof",
    value: 51,
    unit: "%",
    label: "Hotel Switchboard · Hospitality",
    line: "Lower cloud costs across 160+ properties, after moving their data pipelines onto QuantumDataLytica.",
    link: "Read the case study",
    href: "/case-studies/hotel-switchboard/",
  },
  teams: {
    eyebrow: "Built for",
    title: ["One platform.", "Three ways to use it."],
    cards: [
      { key: "leaders", kind: "Leaders", title: "See the business clearly", line: "Get reports and alerts that build themselves, from every branch and system, without asking IT for another export.", link: "Solutions by industry", href: "/solutions/" },
      { key: "ops", kind: "Data & ops teams", title: "Ship pipelines in days", line: "Build, schedule and monitor data pipelines visually, and spend your time on analysis instead of fixing broken scripts.", link: "Start from a template", href: "/templates/" },
      { key: "devs", kind: "Developers", title: "Extend it in Python", line: "Build custom Quantum Machines with the CLI, Docker and Git, then publish them for your team or the community.", link: "Visit the Developer Hub", href: "/developer/" },
    ],
  },
  trust: {
    eyebrow: "Security & pricing",
    title: ["Built for data", "that matters."],
    rows: [
      { key: "lock", title: "Encryption", line: "In transit and at rest" },
      { key: "key", title: "Access control", line: "Role-based permissions per team" },
      { key: "trail", title: "Audit trail", line: "Every run and change is logged" },
      { key: "shield", title: "Compliance", line: "Built to support regulated industries" },
    ],
    link: "Security & compliance",
    href: "/platform/security/",
    pricing: {
      kicker: "Pricing",
      title: ["Pay as you go.", "Only for what runs."],
      body: "No upfront licence and no minimum seat count. You pay for the compute your pipelines use, so cost grows only as your usage grows.",
      button: "See pricing",
      href: "/pricing/",
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: ["Questions,", "answered."],
    // The answers match the FAQPage schema word for word; a link, where there is one, is a
    // separate line under its answer.
    items: [
      { question: "What is a no-code data pipeline?", answer: "A no-code data pipeline moves data from where it is created to where it is used, cleaning and combining it along the way, without anyone writing code. In QuantumDataLytica you build it by dragging ready-made steps, called Quantum Machines, onto a visual canvas and connecting them." },
      { question: "Do I need engineers to use QuantumDataLytica?", answer: "No. Operations and business teams can build and run pipelines in the visual Workflow Designer. Data teams can add conditions, loops and nested workflows, and developers can build custom Quantum Machines in Python when a job needs something specific." },
      {
        question: "How is QuantumDataLytica different from traditional ETL tools?",
        answer: "Traditional ETL tools usually need specialist engineers, long set-up projects and fixed licences. QuantumDataLytica gives you ETL automation through a visual builder and reusable building blocks, with pay-as-you-go pricing, so teams can launch and change pipelines in days instead of months.",
        link: { label: "Read the full comparison", href: "/blog/quantumdatalytica-vs-traditional-etl-tools/" },
      },
      { question: "Is QuantumDataLytica a data orchestration platform?", answer: "Yes. Beyond moving data, QuantumDataLytica orchestrates the order and timing of every step: pipelines can run on a schedule, on an event, or after another workflow finishes, and the platform monitors each run and alerts you if something fails." },
      {
        question: "What can QuantumDataLytica connect to?",
        answer: "QuantumDataLytica connects to databases, SaaS tools, cloud storage, files, and any system with an API or webhook. See the Integrations directory for the full list of supported connections.",
        link: { label: "See the Integrations directory", href: "/integrations/" },
      },
      { question: "What are Quantum Machines?", answer: "Quantum Machines are reusable, self-contained data services. Each one does a single job, such as extracting, transforming, integrating, analysing or scoring data, and they snap together to form a pipeline. Developers can also build and publish their own." },
      {
        question: "How does QuantumDataLytica pricing work?",
        answer: "QuantumDataLytica is pay as you go. You pay only for the compute your pipelines use, so it scales from a single workflow to thousands of runs without an upfront licence.",
        link: { label: "See pricing", href: "/pricing/" },
      },
      {
        question: "Can data pipelines run automatically?",
        answer: "Yes. Data pipeline automation is built in. Schedule pipelines by time, trigger them from events, chain them after other workflows, and use QuantumLoop to repeat steps across large batches of records or files.",
        link: { label: "Learn more in our data pipeline automation guide", href: "/blog/data-pipeline-automation-guide/" },
      },
    ],
  },
  cta: {
    eyebrow: "Get started",
    line1: "Your data is ready to work.",
    line2: "Let’s build your first pipeline.",
    body: "In a 30-minute demo, we’ll map one routine data job in your business and show you what it looks like running on its own.",
  },
} as const;

// JSON-LD: section 7 of the document. The FAQ text comes from the same source as the page.
export const platformSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE.url}/platform/#software`,
      name: "QuantumDataLytica",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "No-code data pipeline platform",
      operatingSystem: "Web",
      url: `${SITE.url}/platform/`,
      description:
        "A no-code data pipeline and data automation platform. Connect business systems, build pipelines visually with reusable Quantum Machines, and schedule and monitor every run.",
      offers: { "@type": "Offer", description: "Pay-as-you-go pricing based on compute used", url: `${SITE.url}/pricing/` },
      featureList: [
        "Visual Workflow Designer",
        "Reusable Quantum Machines",
        "Scheduling and event triggers",
        "QuantumLoop batch processing",
        "Nested workflows",
        "Real-time monitoring and alerts",
        "Integrations with databases, SaaS tools, cloud storage and APIs",
        "Templates Hub",
      ],
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: "Platform", item: `${SITE.url}/platform/` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: platform.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};
