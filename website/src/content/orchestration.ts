import type { IconName } from "@/components/feature/icons";

// The old site's /master-your-data-with-machine-orchestration/ (read 2026-12-18), its words.
// Changed: the brand's name was misspelled "QuantumDataLyitica" throughout and reads
// QuantumDataLytica here; stray spaces before commas and full stops are gone. The old page's
// closing ("Data is powerful. Orchestrate it with precision.") is the page's final call to
// action (content/pageCta.ts).

const IMG = "/images/orchestration";

export const orchestration = {
  path: "/master-your-data-with-machine-orchestration/",
  meta: {
    title: "Master Your Data with Machine Orchestration - QuantumDataLytica",
    description:
      "Master data orchestration with QuantumDataLytica's no-code platform. Design scalable workflows, automate tasks, and enhance collaboration. Start building smarter workflows today.",
  },
  hero: {
    eyebrow: "Unlock Seamless Data Automation",
    title: ["Master Your Data with", "Machine Orchestration"] as const,
    lead: "Optimize and automate your data workflows with machine orchestration, ensuring seamless integration, real-time processing, and enhanced efficiency. Take control of your data like never before.",
  },
  evolution: {
    id: "the-evolution-of-data-management",
    title: "The Evolution of Data Management",
    image: { src: `${IMG}/the-evolution-of-data-management.png`, alt: "The Evolution of Data Management", w: 900, h: 500 },
    body: "In today’s data-driven world, managing multiple processes, workflows, and data pipelines efficiently is the key to maintaining a competitive edge. QuantumDataLytica brings you an innovative Machine Orchestration platform designed to simplify, synchronize, and optimize your data operations. Whether you are handling ETL pipelines, automated workflows, or distributed computing, our solution empowers you with intelligent execution across various data tasks, reducing manual effort while increasing precision.",
  },
  what: {
    id: "what-is-machine-orchestration",
    title: "What is Machine Orchestration?",
    body: "Machine orchestration is the next-generation automation framework that enables organizations to coordinate multiple data processing tasks seamlessly. Rather than executing isolated tasks manually, orchestration allows you to define, schedule, and manage workflows where different processes work together without conflicts or delays.",
    image: { src: `${IMG}/machine-orchestration-automation.png`, alt: "A robot hand reaching to the word Automation, ringed by task icons", w: 900, h: 500 },
    listIntro: "With QuantumDataLytica’s advanced orchestration platform, you gain the ability to:",
    list: [
      "Automate and streamline complex data workflows",
      "Synchronize multiple machines for enhanced efficiency",
      "Optimize resource utilization and reduce processing costs",
      "Monitor and manage task execution in real time",
    ],
    close: "From data engineering to AI model training, our platform ensures that your data tasks are executed precisely, efficiently, and reliably.",
  },
  why: {
    id: "why-choose-quantumdatalytica-for-machine-orchestration",
    title: ["Why Choose QuantumDataLytica for", "Machine Orchestration?"] as const,
    items: [
      { title: "Seamless Automation", body: "Define multi-step workflows that execute without manual intervention.", icon: "bolt" },
      { title: "Scalability & Flexibility", body: "Easily scale your workflows across cloud, hybrid, or on-prem environments.", icon: "cloud" },
      { title: "Intelligent Task Coordination", body: "Our system ensures that each data task is executed at the right time, in the right sequence.", icon: "clock" },
      { title: "Real-time Monitoring & Analytics", body: "Gain complete visibility into your data operations with intuitive dashboards.", icon: "trend" },
      { title: "Secure & Reliable", body: "Enterprise-grade security and compliance to protect your data integrity.", icon: "shield" },
    ] satisfies { title: string; body: string; icon: IconName }[],
  },
  how: {
    id: "how-quantumdatalytica-transforms-your-data-operations",
    title: "How QuantumDataLytica Transforms Your Data Operations",
    image: {
      src: `${IMG}/how-quantumdatalytica-transforms-your-data-operations.png`,
      alt: "A sentiment analysis workflow in the Workflow Designer, with its machines, workflow status and CPU, memory and network usage",
      w: 900,
      h: 506,
    },
    list: [
      "Orchestrate data workflows across multiple environments",
      "Reduce latency and increase processing speeds",
      "Enhance fault tolerance with automated retries and failure recovery",
      "Optimize costs by automating resource allocation",
      "Empower teams to focus on innovation rather than manual operations",
    ],
  },
};
