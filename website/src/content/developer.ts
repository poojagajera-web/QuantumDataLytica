// Developer Hub (/developer/), 2026-12-04. Every fact is from the old site's /developer/ and
// /developer/documentation/ pages (read 2026-12-04): the machine, the CLI and its commands, the
// scaffold, the CoreEngine lifecycle, review, publishing and best practices. The wording is a
// draft for the user's approval. Not carried over (unconfirmed today): the Slack/Discord
// community, monthly AMAs and the Machine Spotlight Program.
// Cut on 2026-12-31 (user: no repeated sections): the four traits, the "Documentation & guides"
// cards and the best-practices list. Their facts are in the lead, the hero's and the close's links,
// and the review section's tip.

const DEV_PORTAL = "https://developer.quantumdatalytica.com/";
export const COMMUNITY = "https://community.quantumdatalytica.com/login";
export const DOCS = "/developer/documentation/";

export const developer = {
  meta: {
    title: "Developer Hub: Build Quantum Machines in Python | QuantumDataLytica",
    description:
      "Build, test and publish Quantum Machines with Python, Docker and the Quantum CLI. Reusable building blocks for QuantumDataLytica workflows and the Marketplace.",
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Developer" }],
    // The old page's own heading.
    title: "Welcome to the era of",
    em: "Quantum Machines.",
    intro:
      "Whether you’re a data engineer, an automation expert, a Python developer or a cloud-native technologist, the Developer Hub is your launchpad for reusable, production-ready Quantum Machines.",
    primary: { label: "Open the Developer Portal", href: DEV_PORTAL },
    second: { label: "Read the documentation", href: DOCS },
    highlights: ["Python 3.9+", "Docker", "Git", "Quantum CLI", "Marketplace publishing"],
    location: "developer-hero",
    // The hero's picture: one machine, data in, results out.
    scene: {
      label: "Illustration: a Quantum Machine drawn as a glass block, taking in input.json on one side and sending out output.json on the other",
      input: "input.json",
      output: "output.json",
      machine: "HelloWorld",
      code: ["class HelloWorld(CoreEngine):", "    def processing(self, callback):", "        …"],
      status: ["Built", "Tested", "Ready for review"],
    },
  },
  // The terminal beside the steps (its commands: start.steps) and the seven files the CLI creates.
  terminal: {
    label: "Illustration: installing the Quantum CLI, creating a machine called HelloWorld, then running, testing and building it",
    title: "quantum-cli",
    install: "pip install quantum-machine",
    init: "quantum init machine HelloWorld",
    tree: [
      ["main.py", "core logic"],
      ["project.json", "machine metadata"],
      ["input.json", "example input"],
      ["output.json", "expected output"],
      ["Dockerfile", "container definition"],
      ["requirements.txt", "Python dependencies"],
      ["README.md", "documentation"],
    ],
    ready: "Ready to submit for review",
  },
  machine: {
    eyebrow: "Quantum Machines",
    title: ["What is a", "Quantum Machine?"],
    lead: "A Quantum Machine is a self-contained, reusable service that does one well-defined job: processing, transforming, integrating or deciding on data. Teams snap machines together into automated workflows.",
    note: "Each one is seven files. The Quantum CLI creates them for you, and your logic goes in main.py.",
    // The machine taken apart: the seven files the CLI creates (terminal.tree), base first.
    anatomy: {
      label: "Illustration: a Quantum Machine taken apart into the seven files it is made of",
      order: ["Dockerfile", "requirements.txt", "main.py", "input.json", "output.json", "project.json", "README.md"],
      core: "main.py",
    },
  },
  lifecycle: {
    eyebrow: "How a machine runs",
    title: ["Five stages.", "One standard interface."],
    lead: "Every machine subclasses CoreEngine, so it inherits a standard flow for input and output, error handling and execution. You write the logic for each stage.",
    stages: [
      { key: "receiving", title: "Receiving", line: "Takes in the input and any output from parent machines." },
      { key: "pre_processing", title: "Pre-processing", line: "Validates, cleans and stages the input for the main task." },
      { key: "processing", title: "Processing", line: "Does the machine’s main job: a transformation, a calculation, an API call." },
      { key: "post_processing", title: "Post-processing", line: "Finalizes the results, applies business rules and sets status." },
      { key: "packaging_shipping", title: "Packaging & shipping", line: "Wraps the output in the shape the next machine expects." },
    ],
    file: "main.py",
  },
  // The old page's "What You Need to Get Started", with the documentation's commands.
  start: {
    eyebrow: "Get started",
    title: ["What you need", "to get started."],
    steps: [
      {
        key: "setup",
        title: "Set up your environment",
        line: "Python 3.9 or later, Docker Engine, Git and the Quantum CLI. Visual Studio Code with the Python, Docker, YAML and GitLens extensions is recommended.",
        code: ["pip install quantum-machine"],
      },
      {
        key: "scaffold",
        title: "Create a machine",
        line: "The CLI creates the machine with a standard structure. Write your logic in main.py, describe the machine in project.json, and add a sample input and output.",
        code: ["quantum init machine HelloWorld"],
      },
      {
        key: "test",
        title: "Run, test and build",
        line: "Run the machine locally, test it, lint it and validate its structure, then build it as a Docker image.",
        code: ["quantum run machine HelloWorld", "quantum test machine HelloWorld", "quantum build machine HelloWorld"],
      },
    ],
  },
  // The old page's "Review & Approval Process" and "Publishing to the Marketplace".
  review: {
    eyebrow: "Review & approval",
    title: ["Every machine is checked", "before it goes live."],
    lead: "When your machine is ready, submit it for review. It passes five checks on its way to the Marketplace.",
    // The old page's best practices, in one line.
    tip: { label: "Before you submit", line: "Validate your inputs, keep the image small, use clear names, and include a README with a sample input and output." },
    checks: ["Structural validation", "Input/output testing", "Security scanning", "Reviewer feedback", "Approval & publish"],
    published: {
      title: "Once approved, your machine becomes",
      items: ["Discoverable by clients and workflow engineers", "Usable in Quantum Workflows", "Monetizable through the Marketplace"],
      link: { label: "Explore the Marketplace", href: "/marketplace/" },
    },
    // The approved machine's card, with a seal.
    card: { kind: "Quantum Machine", name: "HelloWorld", status: "Approved", seal: "Reviewed · Validated · Approved · " },
  },
  why: {
    eyebrow: "Why build Quantum Machines",
    title: ["Why build", "Quantum Machines?"],
    cards: [
      { key: "reach", title: "Global reach", line: "Your machines can be used by businesses and data teams anywhere." },
      { key: "earn", title: "Monetize your idea", line: "Package an algorithm or a connector as a machine, and earn through licensing and usage-based models on the Marketplace." },
      { key: "reuse", title: "Reusable by design", line: "Build once and run it anywhere: locally, in Docker, in cloud-native environments and in Quantum Workflows." },
      { key: "versions", title: "Upgradable & maintainable", line: "Version your machines, fix bugs and ship improvements without breaking your users’ workflows." },
      { key: "together", title: "Collaborative innovation", line: "Join a community of developers, engineers and workflow designers." },
    ],
    // Words inside the cards' pictures (from the cards' own lines).
    art: {
      earn: ["Licensing", "Usage-based"],
      reuse: ["Locally", "Docker", "Cloud-native", "Quantum Workflows"],
      versions: ["v1.0", "v1.1", "v2.0"],
      together: ["Developers", "Engineers", "Workflow designers"],
      // Drawing labels added in the 2026-12-11 redesign (drafts).
      listing: { kind: "Quantum Machine", status: "Listed", key: "License key", keyValue: "QMK-7F2A-••••", active: "Active", runs: "Runs" },
      notes: ["Release", "Bug fix", "Improvement"],
      workflow: { label: "Your users’ workflow", status: "Running", steps: ["Extract", "Report"] },
    },
    // Labels for the pictures, read out in place of the drawings.
    alt: {
      reach: "Illustration: a turning globe with places across it linked, each one using Quantum Machines.",
      earn: "Illustration: the HelloWorld machine listed on the Marketplace, switching between its two models: licensing, with an active license key, and usage-based, with its runs rising.",
      reuse: "Illustration: one machine, HelloWorld, built once and running in four places: locally, in Docker, in cloud-native environments and in Quantum Workflows.",
      versions: "Illustration: HelloWorld moving from v1.0 to v1.1, a bug fix, and on to v2.0, an improvement, while a user’s workflow that uses it keeps running.",
      together: "Illustration: developers, engineers and workflow designers circling one shared machine.",
    },
  },
  // The old page's close: "Join the Developer Community", "Questions? Need Help? Email us".
  cta: {
    eyebrow: "Developer community",
    line1: "Join the developer",
    line2: "community.",
    body: "Connect with other developers, ask questions and share feedback. Questions or need help? Email us at info@quantumdatalytica.com.",
  },
} as const;
