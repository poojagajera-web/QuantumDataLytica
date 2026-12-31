import type { IconName } from "@/components/feature/icons";
import { ALSO_FOUND_BY, CATALOG } from "./catalog";
import { SHELVES } from "./marketplace";

// The Solutions hub and the six industry pages. Addresses, titles, H1s and search descriptions
// come from SEO/03 Solutions/<page> (14 October 2026). Since 2026-12-31 (user: product pages, no
// repeats of the platform pages) the sections are short product sections, written from what the
// site already holds: the marketplace's machines (catalog.ts), the customer stories
// (pages/useCasePages.json) and the Fact Sheet. The wording is a draft for the user to approve.
// Education and Manufacturing have no machine or story of their own, and say so. The page's
// FAQPage data is made from the questions here (components/solution/SolutionPage.tsx).

export type SolutionSlug = "hub" | "hospitality" | "healthcare" | "retail" | "financial-services" | "education" | "manufacturing";

export type SolutionLink = { label: string; href: string; icon: IconName; text: string };

type Section = { title: readonly [string, string]; body: readonly string[] };

type Solution = {
  slug: SolutionSlug;
  name: string;
  href: string;
  meta: { title: string; description: string };
  hero: { title: string; em: string; intro: string; highlights: readonly string[] };
  /** The page's own sections, in order. */
  sections: readonly Section[];
  /** Platform features the page uses, one line and a link each (the features have pages of their own). */
  more: readonly SolutionLink[];
  faqTitle: readonly [string, string];
  /** `link` is a line of its own under the answer, so the answer matches the FAQPage data. */
  faq: readonly { question: string; answer: string; link?: { label: string; href: string } }[];
};

// ---------- Counts, straight from the marketplace's list, so they cannot go stale ----------
const HOTEL_SHELVES = ["Reservation", "Rateshop", "PMS Connection", "PMS Data"];
export const HOTEL_MACHINES = CATALOG.filter(([, , cat]) => HOTEL_SHELVES.includes(SHELVES[cat].label)).length;
// The machines that read or prepare a patient's dental insurance: the ones the marketplace's search
// finds for "dental", which is where the Healthcare page's button leads.
export const DENTAL_MACHINES = CATALOG.filter(([id, name, , , , blocks]) => [name, ALSO_FOUND_BY[id] ?? "", ...blocks.flat()].join(" ").toLowerCase().includes("dental")).length;

// ---------- The customer stories these pages link to ----------
export const STORIES = {
  switchboard: "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/",
  rates: "/use-cases/hotel-rate-shopping-automation/",
  reviews: "/use-cases/hotel-review-sentiment-analysis/",
  trials: "/use-cases/ivd-clinical-trial-data-automation/",
  supermarket: "/use-cases/exitofresh-supermarket-success-story/",
} as const;

export const SOLUTIONS: Record<SolutionSlug, Solution> = {
  hub: {
    slug: "hub",
    name: "Solutions",
    href: "/solutions/",
    meta: {
      title: "Data pipeline solutions by industry | QDL",
      description: "Explore data pipeline solutions by industry with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Data pipeline solutions",
      em: "by industry",
      intro: "See how QuantumDataLytica fits your industry: the systems it reads, the checks it runs and the report your team gets.",
      highlights: ["Hospitality", "Healthcare", "Retail", "Financial services", "Education", "Manufacturing"],
    },
    sections: [
      {
        title: ["Find your industry,", "see where to start."],
        body: ["Each page shows one job from start to finish. A machine is one ready-made step, such as reading a booking system or sending an email."],
      },
      {
        title: ["lower cloud costs", "across 160+ properties."],
        body: ["Hotel Switchboard moved its data pipelines onto QuantumDataLytica, and its cloud bill went from $3,000 to $850. That is one customer's result; yours depends on your workflows."],
      },
    ],
    more: [],
    faqTitle: ["Common", "questions."],
    faq: [
      {
        question: "My industry is not on the list. Can I still use it?",
        answer: "Yes. The platform is not tied to one industry. You start from the systems or files you have today, and a developer can add a custom machine in Python for anything special.",
      },
      {
        question: "Which industries have ready-made machines?",
        answer: `Hospitality has the most, with ${HOTEL_MACHINES} machines for room rates, reservations and hotel systems. There are also machines for dental insurance checks, online shops, point of sale reports, invoices and exchange rates. Machines for databases, spreadsheets, files and email work in any industry.`,
        link: { label: "Browse the marketplace", href: "/marketplace/" },
      },
      {
        question: "What should we bring to a demo?",
        answer: "One report or task your team repeats, the systems or files behind it, and an example of the result you want. Made-up examples are fine, so please leave sensitive data out. The demo takes 30 minutes.",
      },
    ],
  },

  hospitality: {
    slug: "hospitality",
    name: "Hospitality",
    href: "/solutions/hospitality/",
    meta: {
      title: "Hotel data automation | QDL",
      description: "Explore hotel data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Hotel",
      em: "data automation",
      intro: "Stop rebuilding the same hotel reports by hand. QuantumDataLytica reads rates, reviews and reservations from the systems you already use and prepares one report for all your properties.",
      highlights: ["Rate intelligence", "Guest sentiment", "Portfolio reporting"],
    },
    sections: [
      {
        title: ["Start with rates", "or guest feedback."],
        body: ["Two templates are ready to start from. One compares your rates with nearby hotels. The other scores what guests write about you."],
      },
      {
        title: ["Works with the hotel", "systems you have."],
        body: ["Ready-made machines read the systems hotels use every day. You sign in with your own accounts, and the workflow puts the reports in one format."],
      },
      {
        title: ["Built once,", "run for every property."],
        body: ["Add a property to the list, and the same steps run for it too."],
      },
    ],
    more: [
      { label: "QuantumLoop", href: "/platform/quantumloop/", icon: "loop", text: "Repeats the same steps for each property." },
      { label: "Scheduling & Automation", href: "/platform/scheduling/", icon: "calendar", text: "Has the report ready before the morning meeting." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", icon: "bell", text: "Alerts you when a source does not answer." },
    ],
    faqTitle: ["Hotel", "questions."],
    faq: [
      {
        question: "What if our hotel system is not on the list?",
        answer: "If it can export a file, email a report or offers an API, a workflow can often start from there. A developer can also build a custom machine for it in Python.",
      },
      {
        question: "How often are the rates checked?",
        answer: "As often as you set it. A workflow can run on a timetable, for example every morning, when something happens, such as a new file arriving, or after another workflow has finished.",
      },
      {
        question: "Do we have to replace our hotel system?",
        answer: "No. QuantumDataLytica reads from the systems you have and delivers the result where your team works: a spreadsheet, a database, cloud storage or an email.",
      },
    ],
  },

  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    href: "/solutions/healthcare/",
    meta: {
      title: "Healthcare data pipeline | QDL",
      description: "Explore healthcare data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Healthcare",
      em: "data pipeline",
      intro: "Bring clinical trial data together for review, and check a patient's dental insurance before the visit. QuantumDataLytica reads the systems you already use and prepares the result for your team.",
      highlights: ["Clinical trial data", "Dental insurance checks", "Your data is not stored"],
    },
    sections: [
      {
        title: ["From trial sites", "to one clean dataset."],
        body: ["The Clinical Data Pipeline template brings trial data together from electronic forms, devices and manual records. It runs the checks you set and prepares one dataset for review."],
      },
      {
        title: ["Dental insurance,", "checked before the visit."],
        body: [`${DENTAL_MACHINES} ready-made machines cover nine insurers. They sign in to the insurer's provider portal with your practice's own login and read each patient's eligibility, coverage and benefits.`],
      },
      {
        title: ["Patient data stays", "in your own systems."],
        body: ["Each run reads the data from the source you connect and delivers the result where you choose. QuantumDataLytica does not keep a copy. It prepares data for your team and makes no clinical decisions."],
      },
    ],
    more: [
      { label: "Security & Compliance", href: "/platform/security/", icon: "shield", text: "Encryption, access by role and an audit trail." },
      { label: "Workflow Designer", href: "/platform/workflow-designer/", icon: "canvas", text: "Every step on one canvas your reviewers can read." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", icon: "pulse", text: "Live status, and an alert when a run fails." },
    ],
    faqTitle: ["Healthcare", "questions."],
    faq: [
      {
        question: "What does a dental insurance check bring back?",
        answer: "The patient's eligibility, coverage and benefits, as the insurer's own portal shows them. For United Concordia it goes down to each procedure, and a second machine puts the result into a filled verification PDF.",
      },
      {
        question: "Which Delta Dental plans can it check?",
        answer: "There are machines for Delta Dental in New Jersey, Washington, Missouri, Virginia, Arkansas and Pennsylvania, and one for the Delta Dental provider portal itself.",
        link: { label: "See the Delta Dental machines", href: "/marketplace/?q=delta" },
      },
      {
        question: "Can it read our patient record system (EHR)?",
        answer: "There is no ready-made EHR machine in the marketplace today. If your system can export a file or offers an API, a workflow can start from that, or a developer can build a custom machine in Python.",
      },
      {
        question: "Can we see a demo without real patient data?",
        answer: "Yes. A made-up file with the same columns as yours is enough, so please leave real patient records out.",
      },
    ],
  },

  retail: {
    slug: "retail",
    name: "Retail & E-commerce",
    href: "/solutions/retail/",
    meta: {
      title: "Retail data automation | QDL",
      description: "Explore retail data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Retail",
      em: "data automation",
      intro: "See stock and sales from your stores, your warehouse and your online shop in one report. QuantumDataLytica reads each system and matches the items for you.",
      highlights: ["Stock reporting", "Sales reporting", "Matching rules"],
    },
    sections: [
      {
        title: ["One stock answer", "from every channel."],
        body: ["Each system writes the same item its own way. You set the matching rules once, and your team gets one row per item and location."],
      },
      {
        title: ["Ready for the shop", "systems you run."],
        body: ["Pick a ready-made machine, sign in with your own account and add it to your workflow."],
      },
    ],
    more: [
      { label: "Data Integration", href: "/platform/data-integration/", icon: "integrate", text: "Files, databases and apps for everything else you use." },
      { label: "Scheduling & Automation", href: "/platform/scheduling/", icon: "clock", text: "Runs every morning, or when a store's file arrives." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", icon: "bell", text: "Tells you which store's file is missing." },
    ],
    faqTitle: ["Retail", "questions."],
    faq: [
      {
        question: "What happens to an item that does not match?",
        answer: "You decide when you set the rules. For example, the workflow can put it on a list for someone to check, or leave it out of the report.",
      },
      {
        question: "Is the stock report live?",
        answer: "It is as fresh as its sources. A workflow can run on a timetable, when a new file arrives or after another workflow, and the report can show when each source was last updated.",
      },
      {
        question: "Can it update our online shop too?",
        answer: "Yes. The Shopify machine can create and update orders, products, customers and stock levels. The WooCommerce machine manages orders, products, customers and coupons. You pick the action for each step.",
      },
      {
        question: "What if our point of sale is not in the marketplace?",
        answer: "If it can export a daily file or offers an API, a workflow can start from that. A developer can also build a custom machine for it in Python.",
      },
    ],
  },

  "financial-services": {
    slug: "financial-services",
    name: "Financial Services",
    href: "/solutions/financial-services/",
    meta: {
      title: "Financial data pipeline automation | QDL",
      description: "Explore financial data pipeline automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Financial data",
      em: "pipeline automation",
      intro: "Turn the files from every branch and system into one review pack. QuantumDataLytica reads them, brings dates and formats in line and delivers the pack to your analysts.",
      highlights: ["Review packs", "Invoices", "Exchange rates"],
    },
    sections: [
      {
        title: ["One record,", "step by step."],
        body: ["Each step does one job on a canvas your team can read, so anyone can see how a number reached the report."],
      },
      {
        title: ["Invoices and exchange rates,", "without the typing."],
        body: ["Three ready-made machines take care of the work around the numbers."],
      },
    ],
    more: [
      { label: "Security & Compliance", href: "/platform/security/", icon: "shield", text: "Access by role, encryption and an audit trail of every run and change." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", icon: "pulse", text: "Live status, alerts and the history of every run." },
      { label: "Scheduling & Automation", href: "/platform/scheduling/", icon: "calendar", text: "The pack is prepared before the morning review." },
    ],
    faqTitle: ["Finance", "questions."],
    faq: [
      {
        question: "Can it bring together files from every branch?",
        answer: "Yes. QuantumLoop repeats the same steps for each branch's file, so all branches end up in one report with the same columns, dates and formats.",
        link: { label: "See how QuantumLoop works", href: "/platform/quantumloop/" },
      },
      {
        question: "Which files can it read?",
        answer: "CSV, Excel, JSON, text and PDF files, and images. The File To Data machine recognizes the type by itself. Databases and Google Sheets have machines of their own.",
        link: { label: "See the File To Data machine", href: "/marketplace/?machine=359" },
      },
      {
        question: "Does it approve payments or detect fraud?",
        answer: "No. It collects, checks and prepares the data. Approvals, payments and fraud decisions stay with your team and your own systems.",
      },
    ],
  },

  education: {
    slug: "education",
    name: "Education",
    href: "/solutions/education/",
    meta: {
      title: "Education data automation | QDL",
      description: "Explore education data automation with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Education",
      em: "data automation",
      intro: "Build the reports your staff need every week from the lists you already export. You set the rules once, and each report is prepared the same way.",
      highlights: ["Attendance reports", "Matched by student ID", "Every week"],
    },
    sections: [
      {
        title: ["One attendance report", "from two lists."],
        body: ["The attendance file shows who came. The enrollment list shows who should have come. The workflow matches them by student ID and builds the weekly report."],
      },
      {
        title: ["Made with tools", "you can use today."],
        body: ["There is no ready-made education machine yet. This example uses three machines that work for any team."],
      },
    ],
    more: [
      { label: "Data Integration", href: "/platform/data-integration/", icon: "integrate", text: "CSV, Excel, Google Sheets, databases and email." },
      { label: "Scheduling & Automation", href: "/platform/scheduling/", icon: "calendar", text: "The report runs every Friday, without a reminder." },
      { label: "Security & Compliance", href: "/platform/security/", icon: "shield", text: "Each person sees only what their role needs." },
    ],
    faqTitle: ["Education", "questions."],
    faq: [
      {
        question: "Does it connect to our student information system?",
        answer: "There is no ready-made machine for one yet. You can start from the files your system exports, such as CSV or Excel, or from a shared Google Sheet. If your system offers an API, a developer can build a machine for it in Python.",
      },
      {
        question: "What happens when a student is on only one list?",
        answer: "You decide. The workflow can mark the record for someone to check, leave it out of the report or put it on a separate list.",
      },
      {
        question: "Do you keep student records?",
        answer: "No. The records stay in your own systems. Each run reads them from the source you connect and delivers the report where you choose. QuantumDataLytica does not keep a copy.",
        link: { label: "Read about security", href: "/platform/security/" },
      },
    ],
  },

  manufacturing: {
    slug: "manufacturing",
    name: "Manufacturing",
    href: "/solutions/manufacturing/",
    meta: {
      title: "Manufacturing data pipeline | QDL",
      description: "Explore manufacturing data pipeline with QuantumDataLytica. Map your sources, review the workflow and discuss the right setup in a demo.",
    },
    hero: {
      title: "Manufacturing",
      em: "data pipeline",
      intro: "Get one production report from all your sites, in the same units and for the same period. QuantumDataLytica reads each site's export and prepares the report.",
      highlights: ["Production reports", "Same units", "Every site"],
    },
    sections: [
      {
        title: ["Every site's numbers", "in one report."],
        body: ["One site counts in kilograms, another in pounds. The workflow converts the units, matches the product codes and sets aside the rows that do not fit, so your team checks only those."],
      },
      {
        title: ["Add a site,", "keep the steps."],
        body: ["This example is built from machines that work for any team. There is no ready-made machine for factory equipment yet."],
      },
    ],
    more: [
      { label: "QuantumLoop", href: "/platform/quantumloop/", icon: "loop", text: "Runs the same steps for each site." },
      { label: "Nested Workflows", href: "/platform/nested-workflows/", icon: "nest", text: "Use the unit conversion in other reports." },
      { label: "Real-Time Monitoring", href: "/platform/monitoring/", icon: "pulse", text: "Shows when a site's file has not arrived." },
    ],
    faqTitle: ["Manufacturing", "questions."],
    faq: [
      {
        question: "Which sources can a production report use?",
        answer: "Files such as CSV and Excel, databases such as MySQL, PostgreSQL and SQL Server, cloud storage, email attachments and supported APIs.",
        link: { label: "See what you can connect", href: "/platform/data-integration/" },
      },
      {
        question: "Where can the finished report go?",
        answer: "Where your team already works: a spreadsheet, a database, cloud storage or an email. Your own dashboard can read it from there.",
      },
      {
        question: "Does it monitor our machines?",
        answer: "No. It works with the data your systems record. Monitoring in QuantumDataLytica watches the workflow itself: whether a run finished, and what failed.",
      },
    ],
  },
};
