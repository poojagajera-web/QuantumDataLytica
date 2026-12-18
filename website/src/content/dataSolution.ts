import type { IconName } from "@/components/feature/icons";

// The old site's /solution/ page ("Revolutionizing Data Management"), its words verbatim, rebuilt
// on 2026-12-18. One fix: the old page spelt the brand "QuantumDatalytica"; here it is
// QuantumDataLytica, as everywhere else. The short labels (intro markers, links, journey stages)
// are this site's; the journey's four stages are the ones the introduction names.

export type SolutionComponent = {
  id: string;
  name: string;
  body: string;
  benefit: string;
  icon: IconName;
  link: { label: string; href: string };
};

export const dataSolution = {
  path: "/solution/",
  meta: {
    title: "Data Management Solution | No-Code, AI-Driven Platform | QuantumDataLytica",
    description:
      "Discover QuantumDataLytica's no-code solutions for seamless data integration and automation. Eliminate silos, streamline processes, and scale effortlessly. Explore now!",
  },
  hero: {
    eyebrow: "Solution",
    title: ["Revolutionizing Data Management", "with QuantumDataLytica"],
    lead: "Explore the comprehensive solutions offered by QuantumDataLytica designed to streamline your data processes. Our platform facilitates powerful data integration, analytics, and management to help you unlock the full potential of your data assets.",
    journey: [
      { name: "Ingestion", icon: "extract" as IconName },
      { name: "Processing", icon: "transform" as IconName },
      { name: "Analysis", icon: "analyse" as IconName },
      { name: "Output", icon: "report" as IconName },
    ],
  },
  intro: {
    title: ["Introduction to", "QuantumDataLytica"],
    points: [
      {
        label: "Pipelines without code",
        icon: "canvas" as IconName,
        body: "QuantumDataLytica is a revolutionary platform designed to streamline the complex process of data management across various industries. By facilitating the creation of customized data pipelines without the need for coding, QuantumDataLytica empowers businesses to harness the power of their data more efficiently and effectively.",
      },
      {
        label: "A marketplace of machines",
        icon: "machine" as IconName,
        body: "At its core, QuantumDataLytica offers a robust marketplace where users can purchase and deploy pre-built machines—self-contained units of software that manage specific data tasks. These machines can be seamlessly integrated into customizable workflows that orchestrate the entire data journey from ingestion and processing to analysis and output. This approach allows businesses to tailor their data management processes precisely to their needs, enhancing productivity and optimizing results.",
      },
      {
        label: "Pay As You Go",
        icon: "trend" as IconName,
        body: "QuantumDataLytica’s platform is built on a Pay As You Go model, which ensures that customers only pay for the resources they use. This flexible pricing structure makes it an ideal solution for businesses of all sizes, from startups needing to keep operational costs low to large enterprises seeking efficient data scalability.",
      },
    ],
  },
  components: {
    title: ["Key Components", "of QuantumDataLytica"],
    intro:
      "The key components of QuantumDataLytica consist of customizable machines and workflows that are fundamental to our platform’s operations. These components ensure scalability, security, and effectiveness, facilitating seamless data processing and management for businesses across various industries.",
    button: { label: "Reach out to us", href: "/request-demo/" },
    items: [
      {
        id: "marketplace",
        name: "Marketplace",
        icon: "app",
        body: "QuantumDataLytica’s marketplace is a dynamic environment where users can purchase or sell specialized machines for data management tasks. This marketplace serves as the foundation for users to access pre-configured tools that can handle specific aspects of data processing without the need for extensive technical knowledge.",
        benefit:
          "Enables scalability and customization by providing a wide array of options that fit various data processing needs. It also allows data solution providers to monetize their innovations.",
        link: { label: "Browse the Marketplace", href: "/marketplace/" },
      },
      {
        id: "orchestration",
        name: "Machine Orchestration",
        icon: "link",
        body: "The platform features powerful machine orchestration capabilities that allow users to seamlessly integrate multiple machines into coherent workflows. These workflows automate the entire data pipeline from data ingestion and processing to analysis and reporting.",
        benefit:
          "Simplifies the creation of complex data pipelines and reduces manual intervention, enhancing efficiency and reducing the likelihood of errors.",
        link: { label: "Read about machine orchestration", href: "/master-your-data-with-machine-orchestration/" },
      },
      {
        id: "designer",
        name: "Workflow Designer",
        icon: "canvas",
        body: "A drag-and-drop interface that lets users build custom workflows by arranging different machines according to their specific process requirements. It supports conditional logic, looping, and more, to handle complex data operations dynamically.",
        benefit:
          "Empowers users to design tailored data handling processes that perfectly match their operational needs without any coding requirement, making it accessible to non-technical users.",
        link: { label: "Explore the Workflow Designer", href: "/platform/workflow-designer/" },
      },
      {
        id: "scheduling",
        name: "Scheduling and Automation",
        icon: "clock",
        body: "Users can schedule workflows to run automatically at predefined times or trigger based on specific conditions. This component ensures that data processes are executed timely and efficiently without continuous manual oversight.",
        benefit:
          "Increases operational efficiency by ensuring data tasks are performed consistently and without delay, enabling real-time data processing and timely insights.",
        link: { label: "Explore Scheduling", href: "/platform/scheduling/" },
      },
      {
        id: "monitoring",
        name: "Real-Time Monitoring and Analytics",
        icon: "pulse",
        body: "The platform provides tools for monitoring the performance of each machine and workflow. This includes real-time analytics on system usage, process outcomes, and operational efficiency.",
        benefit:
          "Offers transparency into the performance and health of data pipelines, allowing for quick troubleshooting, performance optimization, and better decision-making based on comprehensive analytics.",
        link: { label: "Explore Monitoring", href: "/platform/monitoring/" },
      },
      {
        id: "pricing",
        name: "Pay As You Go Pricing Model",
        icon: "trend",
        body: "This pricing structure allows users to pay only for the resources they use, which adjusts as their data processing demands change. This component is integrated deeply into how resources are consumed and tracked on the platform.",
        benefit:
          "Provides financial flexibility and cost control, making advanced data management capabilities accessible to businesses of all sizes and reducing the barrier to entry for smaller companies.",
        link: { label: "Open the price calculator", href: "/price-calculator/" },
      },
    ] satisfies SolutionComponent[],
  },
};
