// The two blog authors' profiles, word for word from the old site's author view
// (/blog/?author=<slug>, fetched 2026-12-18): role, bio, photo and social links. Shown on
// /author/<slug>/ (Archive.tsx). Kept apart from archives.ts, which the browser loads with the
// blog cards. **Bold** marks the words the old page set in bold.

export type AuthorProfile = {
  role: string;
  photo: string;
  bio: string[];
  linkedin: string;
  x: string;
};

export const AUTHOR_PROFILES: Record<string, AuthorProfile> = {
  "hari-patel": {
    role: "Co-Founder & CEO, QuantumDataLytica INC",
    photo: "/images/authors/hari-patel.png",
    bio: [
      "Hari Patel has spent the last decade building products that simplify complex systems. As the Co-Founder and CEO of QuantumDataLytica INC, he leads the vision behind a no-code data engineering platform designed to help businesses turn scattered, unstructured data into clean, usable intelligence without relying on heavy developer bandwidth.",
      "His work sits at the intersection of data, automation, and applied AI. Before QuantumDataLytica, Hari built and scaled multiple technology ventures across the US, India, and emerging markets—ranging from conversational AI platforms and hospitality intelligence systems to large-scale enterprise transformation initiatives. Those experiences shaped his belief that organizations don’t fail because of a lack of data, but because they lack the ability to convert it into action.",
      "At QuantumDataLytica, he’s focused on fixing that gap. Under his leadership, the platform has evolved into a marketplace of reusable “data machines” that anyone can assemble, customize, and operationalize. Hari’s approach is simple: data engineering should be fast, accessible, and AI-ready from day one. His team builds for the real problems he has seen firsthand—broken workflows, expensive pipelines, long deployment cycles, and the struggle to maintain consistency across teams.",
      "As an author, Hari writes about practical data automation, no-code engineering, and what it takes to build systems that scale. His work reflects a builder’s mindset and a founder’s clarity: cut through complexity, keep technology human, and create tools that help people move with confidence.",
      "He currently divides his time between Dallas and global consulting engagements, partnering with enterprises and technology teams to modernize their data operations through automation and AI-driven design.",
      "If you’re exploring the future of no-code data engineering, real-time automation, or AI-powered workflows, Hari’s insights offer a grounded and forward-thinking perspective shaped by years of hands-on execution.",
    ],
    linkedin: "https://www.linkedin.com/in/harikrishnapatel1982/",
    x: "https://x.com/HariSoftqube",
  },
  "nitin-suvagiya": {
    role: "Founder & Product Architect, QuantumDataLytica INC",
    photo: "/images/authors/nitin-suvagiya.png",
    bio: [
      "As the Co-Founder and Product Architect of **Quantum Datalytica Inc.**, Nitin Suvagiya has been the driving force behind the platform’s technical vision and execution. With more than 18 years of experience in enterprise software engineering and Microsoft technologies, he has built and led multiple large-scale systems engineered for performance, scalability, and reliability.",
      "As a Product Architect, Nitin defines the structural and technological backbone of Quantum Datalytica – from core platform architecture to cloud-native deployment models. He drives the end-to-end design of high-performance solutions with a strong emphasis on optimization, modularity, and real-world usability.",
      "A certified DevOps engineer, he implements advanced cloud automation practices across CI/CD pipelines, containerization, orchestration, and Kubernetes. His work ensures seamless deployments, efficient resource utilization, and sustainable infrastructure management across all Quantum products.",
      "Nitin is also the **Architect and Lead Developer of the Quantum-Core-Engine**, the system powering Quantum Datalytica’s analytics engine, workflow automation framework, and intelligent machine execution. His hands-on development contributions enable businesses to run data-driven machines and complex analytics workflows with precision and efficiency.",
      "Blending UX thinking with deep architectural expertise, he focuses on designing systems that are not only technically superior but also intuitive and accessible to end users. With a long-term vision for digital transformation and intelligent automation, Nitin continues to push Quantum Datalytica forward through innovation in software engineering, AI-driven workflows, and enterprise automation technology.",
    ],
    linkedin: "https://www.linkedin.com/in/nitinsuvagia/",
    x: "https://twitter.com/nitinsuvagia",
  },
};
