// The seven platform feature pages. Each is a plain product page: what the feature is (the hero),
// two or three sections on what it does, three short questions, and the shared close.
//
// The titles and meta are from SEO/02 Platform/<page>/02 Content.md; each H2 is split into two
// lines here (the second is the accent line). The body text and the answers are NOT the documents'
// wording any more: on 2026-12-31 the pages were compared with each other and with the home page,
// repeated and advice-only sections were removed, and the rest was rewritten short (user: "remove
// unnecessary sections and make pages user friendly"). They are drafts and use only facts from the
// Fact Sheet or from the rest of the site. Do not paste the documents' text back in; the removed
// sections are in git at 84df833.
//
// The FAQPage schema is built from these same questions (FeaturePage), so the page and the schema
// always say the same.

export type FeatureSlug = "data-integration" | "quantum-machines" | "quantumloop" | "monitoring" | "scheduling" | "nested-workflows" | "security";

type PageLink = { label: string; href: string };

export type FeatureSection = {
  title: readonly [string, string];
  /** Links in the body are written [text](href). */
  body: readonly string[];
  /** The section's button, where another page goes further. */
  link?: PageLink;
};

export type Feature = {
  slug: FeatureSlug;
  name: string;
  href: string;
  meta: { title: string; description: string };
  /** The intro stays two lines long on a desktop: about 130 to 230 characters. */
  hero: { title: string; em: string; intro: string; highlights: readonly string[] };
  sections: readonly FeatureSection[];
  /** `link` is a line of its own under the answer, so the answer still matches the schema. */
  faq: readonly { question: string; answer: string; link?: PageLink }[];
};

export const FEATURES: Record<FeatureSlug, Feature> = {
  "data-integration": {
    slug: "data-integration",
    name: "Data Integration",
    href: "/platform/data-integration/",
    meta: {
      title: "Data Integration Platform | QuantumDataLytica",
      description:
        "Bring data from databases, business apps, cloud storage and files into a repeatable process. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "A data integration platform",
      em: "for connected reporting",
      intro:
        "Bring data from databases, business apps, cloud storage and files into one workflow. Connect the systems you already use, and QuantumDataLytica prepares the data for your reports.",
      highlights: ["Databases", "Business apps", "Cloud storage", "Files"],
    },
    sections: [
      {
        title: ["What you can", "connect."],
        body: [
          "Connect databases, SaaS tools, cloud storage, and APIs or webhooks. Files and spreadsheets work too. Use them to bring data in, or to send the result out.",
        ],
        link: { label: "Browse the marketplace", href: "/marketplace/" },
      },
      {
        title: ["How the data integration", "platform fits together."],
        body: [
          "Data comes in from your sources. Quantum Machines extract it, clean it and join it. The result goes to the report or system that needs it. If you need a special step, a developer can add it in Python.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I connect tools my team already uses?",
        answer:
          "Yes. The marketplace has ready-made machines for tools such as HubSpot, Salesforce, Google Drive and MySQL. Other systems can connect through a supported API or webhook. If you are not sure about one, ask us.",
        link: { label: "Ask about a connection", href: "/contact-us/" },
      },
      {
        question: "Does connecting data also clean it?",
        answer:
          "It can. Connecting and cleaning are steps in the same workflow. Add machines that fix formats, remove duplicates and join your sources, and the data arrives ready to use.",
        link: { label: "How Quantum Machines work", href: "/platform/quantum-machines/" },
      },
      {
        question: "Can this replace a recurring spreadsheet handoff?",
        answer:
          "Yes, when the steps are the same each time. Build them once: pick up the file, make the changes and deliver the result. Then run the workflow on a schedule instead of doing it by hand.",
        link: { label: "See scheduling", href: "/platform/scheduling/" },
      },
    ],
  },

  "quantum-machines": {
    slug: "quantum-machines",
    name: "Quantum Machines",
    href: "/platform/quantum-machines/",
    meta: {
      title: "Reusable Data Microservices | QuantumDataLytica",
      description:
        "Quantum Machines are self-contained services that each perform a data task. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "Reusable data microservices",
      em: "called Quantum Machines",
      intro:
        "Quantum Machines are ready-made services that each do one data task. Connect them in the Workflow Designer to build a pipeline, without writing every step again.",
      highlights: ["Extract", "Transform", "Integrate", "Analyze", "Score"],
    },
    sections: [
      {
        title: ["Give each step", "a clear job."],
        body: [
          "Each machine does one thing: extract, transform, integrate, analyze or score data. Use the same machine in many workflows, and swap one out without rebuilding the rest.",
        ],
        link: { label: "Browse the marketplace", href: "/marketplace/" },
      },
      {
        title: ["Add Python for a", "task that needs it."],
        body: [
          "When a ready-made machine doesn’t cover the job, a developer can build one in Python. Your team then uses it on the canvas like any other step.",
        ],
        link: { label: "Visit the Developer Hub", href: "/developer/" },
      },
    ],
    faq: [
      {
        question: "Are Quantum Machines the same as workflows?",
        answer:
          "No. A Quantum Machine does one data task. A workflow connects several machines into a process. To reuse a whole workflow, put it inside another one as a nested workflow.",
        link: { label: "See nested workflows", href: "/platform/nested-workflows/" },
      },
      {
        question: "Do I need Python to use a machine?",
        answer:
          "No. You place ready-made machines on the canvas and connect them, without writing code. Python is only for developers who want to build a custom machine.",
        link: { label: "See the Workflow Designer", href: "/platform/workflow-designer/" },
      },
      {
        question: "What kinds of tasks can machines perform?",
        answer:
          "They extract, transform, integrate, analyze or score data. For example, one machine reads orders from a database, the next fixes dates and currency, and another adds up the monthly totals.",
      },
    ],
  },

  quantumloop: {
    slug: "quantumloop",
    name: "QuantumLoop",
    href: "/platform/quantumloop/",
    meta: {
      title: "No Code Workflow Loop Automation | QuantumDataLytica",
      description:
        "Apply the same steps across records, files or locations with QuantumLoop. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "Repeat workflow steps without code",
      em: "with QuantumLoop",
      intro:
        "Apply the same steps to every record, file or location. You build the steps once, and QuantumLoop repeats them for each item, without copying a single block.",
      highlights: ["Records", "Files", "Locations"],
    },
    sections: [
      {
        title: ["Repeat the work", "instead of redrawing it."],
        body: [
          "Without a loop, you copy the same steps for every file, and every change has to be made in every copy. With QuantumLoop there is one set of steps, so you change it once.",
        ],
      },
      {
        title: ["Where no code workflow", "loop automation helps."],
        body: [
          "Use it for any list where each item needs the same work: daily files, customer records or business locations. Each item goes through the same steps, and the results come together at the end.",
        ],
      },
    ],
    faq: [
      {
        question: "What can QuantumLoop repeat across?",
        answer:
          "Records, files or locations. One item can be a customer record, a daily file or a hotel property: anything that needs the same steps as the others in the list.",
      },
      {
        question: "Is a loop the same as a schedule?",
        answer:
          "No. A loop decides what repeats, item by item. A schedule decides when the workflow starts. You can use both together, for example every morning, for every location.",
        link: { label: "See scheduling", href: "/platform/scheduling/" },
      },
      {
        question: "What if I need the same steps in another workflow?",
        answer:
          "Use a nested workflow. QuantumLoop repeats steps for each item in a list, while a nested workflow lets you use a finished workflow as one step inside another.",
        link: { label: "See nested workflows", href: "/platform/nested-workflows/" },
      },
    ],
  },

  monitoring: {
    slug: "monitoring",
    name: "Real-Time Monitoring",
    href: "/platform/monitoring/",
    meta: {
      title: "Real Time Data Monitoring | QuantumDataLytica",
      description:
        "See pipeline status, review run history and get alerts when a run fails or slows down. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "Real-time data monitoring",
      em: "for your pipelines",
      intro:
        "See pipeline status, review run history and get alerts when a run fails or slows down. It is real-time data monitoring for the workflows your reports depend on.",
      highlights: ["Live status", "Run history", "Failure alerts", "Slow-run alerts"],
    },
    sections: [
      {
        title: ["Find the run that", "needs attention."],
        body: ["Every run shows its status as it happens. Open one that failed to see which step stopped it."],
      },
      {
        title: ["Use real time data monitoring", "to spot interruptions."],
        body: ["You get an alert when a run fails or takes longer than usual, so you know before anyone misses a report."],
      },
      {
        title: ["Use history to", "investigate changes."],
        body: ["Look back at earlier runs with their times and results, so you can see what changed and when."],
      },
    ],
    faq: [
      {
        question: "What can I see in pipeline monitoring?",
        answer:
          "The live status of every pipeline and each step in it, and the history of earlier runs. You can see what has run, what is running and what needs attention.",
      },
      {
        question: "Does QuantumDataLytica alert me when a run fails?",
        answer:
          "Yes. You get an alert when a run fails, and also when it runs slower than usual. The live status then shows which step needs attention.",
      },
      {
        question: "Does a successful run prove the data is correct?",
        answer:
          "No. It shows that every step finished, not that the numbers are right. If a result needs checking, add a step to the workflow that checks it.",
        link: { label: "How Quantum Machines work", href: "/platform/quantum-machines/" },
      },
    ],
  },

  scheduling: {
    slug: "scheduling",
    name: "Scheduling & Automation",
    href: "/platform/scheduling/",
    meta: {
      title: "Data Pipeline Scheduling | QuantumDataLytica",
      description:
        "Run pipelines on a timetable, from an event or after another workflow completes. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "Data pipeline scheduling",
      em: "around your operating rhythm",
      intro:
        "Run pipelines on a timetable, from an event or after another workflow finishes. You set the rule in the same place where you build and monitor the pipeline.",
      highlights: ["On a timetable", "From an event", "After another workflow"],
    },
    sections: [
      {
        title: ["Stop relying on someone", "to start the job."],
        body: ["Set the start rule once, and the workflow runs by itself. Nobody has to remember to press Run."],
      },
      {
        title: ["Choose the data pipeline", "scheduling approach."],
        body: [
          "Use a timetable for regular reports, an event for work that starts when something arrives, and another workflow when one job has to wait for the one before it.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to build the workflow first?",
        answer:
          "Yes. Build it in the Workflow Designer and run it once to check the result. Then choose the rule that starts it from now on.",
        link: { label: "See the Workflow Designer", href: "/platform/workflow-designer/" },
      },
      {
        question: "Can one schedule cover many files or locations?",
        answer:
          "Yes. Put the steps in a QuantumLoop. The schedule starts the workflow, and QuantumLoop runs the steps for each file or location in the list.",
        link: { label: "See QuantumLoop", href: "/platform/quantumloop/" },
      },
      {
        question: "How do I know an automated job ran?",
        answer: "Monitoring shows the live status and the run history, and you get an alert if a run fails or slows down.",
        link: { label: "See monitoring", href: "/platform/monitoring/" },
      },
    ],
  },

  "nested-workflows": {
    slug: "nested-workflows",
    name: "Nested Workflows",
    href: "/platform/nested-workflows/",
    meta: {
      title: "Nested Data Workflows | QuantumDataLytica",
      description:
        "Use an existing workflow inside another workflow instead of rebuilding its sequence. See how QuantumDataLytica fits your process. Request a demo.",
    },
    hero: {
      title: "Nested data workflows",
      em: "for processes you can reuse",
      intro:
        "Use an existing workflow as one step inside another, instead of building the same steps again. Complex pipelines stay short, clear and easy to maintain.",
      highlights: ["Reusable sequences", "Clear handoffs", "Smaller processes"],
    },
    sections: [
      {
        title: ["Give a repeated", "sequence its own place."],
        body: [
          "When several workflows need the same steps, package them once. Each workflow then shows one named step instead of every detail.",
        ],
      },
      {
        title: ["Build nested data workflows", "around clear handoffs."],
        body: [
          "Data goes in, and a clean result comes out. The people who use the result see its name and its output, not every step inside.",
        ],
      },
    ],
    faq: [
      {
        question: "What are nested data workflows?",
        answer:
          "A nested workflow is a workflow used as one step inside another workflow. You build the smaller one once, give it a clear name, and use it wherever you need the same steps.",
      },
      {
        question: "How is nesting different from QuantumLoop?",
        answer:
          "Nesting reuses a whole workflow inside another one. QuantumLoop repeats the same steps for every record, file or location in a list.",
        link: { label: "See QuantumLoop", href: "/platform/quantumloop/" },
      },
      {
        question: "Do nested workflows replace Quantum Machines?",
        answer:
          "No. A Quantum Machine does one task, such as extracting data. A nested workflow packages several of those tasks, so you can use them together as one step.",
        link: { label: "How Quantum Machines work", href: "/platform/quantum-machines/" },
      },
    ],
  },

  security: {
    slug: "security",
    name: "Security & Compliance",
    href: "/platform/security/",
    meta: {
      title: "Data Pipeline Security Compliance | QuantumDataLytica",
      description:
        "Explore data pipeline security compliance with QuantumDataLytica. Connect the steps to a repeatable process and review your requirements. Request a demo.",
    },
    hero: {
      title: "Security controls",
      em: "for your data pipelines",
      intro:
        "Data is encrypted in transit and at rest. Each person gets only the access their role needs, and an audit trail records every run and change.",
      highlights: ["Encryption in transit", "Encryption at rest", "Role-based access", "Audit trails"],
    },
    // (The second section is the page's own: SeDataStays, words in content/securityStory.ts.)
    sections: [
      {
        title: ["Give each person the", "access their work needs."],
        body: [
          "Choose what each role can do: build workflows, run and schedule them, view the history or manage access. Then give people the role that fits their job.",
        ],
      },
    ],
    faq: [
      {
        question: "What does the audit trail record?",
        answer:
          "Every run and every change is logged. You can look back at the record later, for example during a security review.",
      },
      {
        question: "Can we use it in a regulated industry?",
        answer:
          "The platform is built to support regulated industries, with encryption, role-based access and an audit trail. Each industry has its own rules, so check your requirements with us before you start.",
      },
      {
        question: "What should I send for a security review?",
        answer:
          "Your security questionnaire, the systems you want to connect and the kind of data involved. That lets us answer for your setup, not in general.",
        link: { label: "Contact us", href: "/contact-us/" },
      },
    ],
  },
};
