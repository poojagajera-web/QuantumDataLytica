// Homepage copy: SEO/01 Core/00 Overview/Homepage/Supplied Final Copy.txt (final), revised on
// 2026-12-24 after a website review the user shared: the hero's new words, "What you can solve",
// platform capabilities, the FAQ and the meta below. (The brief's rule "no technical words on
// screen" gave way with the new hero.) The first version is kept whole at /backup-2/.

export const home = {
  meta: {
    // (User, 2026-12-24: "change them", to the review's product category. Before: "Unified Data
    // Platform for Clear Decisions" and "Bring every branch, report and system into one place.
    // QuantumDataLytica automates routine work and turns business data into faster, clearer
    // decisions.")
    title: "Data Pipeline & Workflow Automation Platform | QuantumDataLytica",
    description:
      "Build and orchestrate reusable data components to automate ETL, integrations, reporting and AI workflows at scale, without managing infrastructure.",
    // The share card's own headline (public/brand/share-card.png).
    ogTitle: "QuantumDataLytica: Turn Data Complexity Into Automated Intelligence",
  },
  loader: "Information, made useful.",
  hero: {
    // The headline the user gave (2026-12-24): "Turn Data Complexity Into Automated Intelligence."
    // (before it, since 2026-12-04: "Build. Automate. Standardize. Understand."). The four tags and
    // the two buttons are the user's from 2026-12-04.
    titleLine1: "Turn Data Complexity",
    titleLine2: "Into Automated Intelligence.",
    // The line under it (user, 2026-12-24), as written.
    body: "Build, connect, and orchestrate reusable data processing components to automate complex data operations at scale - without the burden of managing infrastructure.",
    tags: ["No-Code Data Pipelines", "Workflow Automation", "Data Standardization", "AI-Powered Insights"],
    explore: { label: "Explore the platform", href: "/platform/" },
    ring: ["Sales", "Customers", "Branches", "Revenue", "Operations", "Inventory", "Bookings", "Feedback", "Reports"],
    // The user's own workflows (2026-12-01 and 02), one at a time in the hero; their steps named as
    // in the product, without the "-1" it adds to a second step of the same kind (user).
    flowsLabel: "QuantumDataLytica workflows",
    flows: [
      {
        tab: "Hospitality",
        label:
          "A QuantumDataLytica workflow running: hotel reviews are collected from Google and Booking.com and turned into data. One OpenAI step reads every review and emails an alert with Gmail when bad reviews pile up; the other emails every review, good and bad.",
        nodes: {
          starter: "Starter",
          source: "Data Source",
          // (Renamed from the product's "GoogleHotels" and "OTA BookingCom": user, 2026-12-02.)
          google: "Google Review Scraper",
          booking: "Booking.com Review Scraper",
          file1: "File To Data",
          file2: "File To Data",
          ai1: "OpenAI",
          ai2: "OpenAI",
          vault: "Password Vault",
          mail1: "Gmail",
          mail2: "Gmail",
          output: "Output",
        },
        // What each OpenAI step does (user, 2026-12-02): the top one reads every review and emails
        // when several bad ones come in; the bottom one emails all of them, good and bad.
        notes: {
          ai1: { title: "Bad review alert", line: "Emails you when bad reviews pile up" },
          ai2: { title: "Full review report", line: "Emails every review, good and bad" },
        },
        pill: "Email sent",
      },
      {
        tab: "Healthcare",
        label:
          "A QuantumDataLytica workflow running: sign-ins come from the password vault, dental records are collected from Delta Dental, written to a PDF, and saved to Google Drive.",
        nodes: {
          starter: "Starter",
          source: "Data Source",
          vault1: "Password Vault",
          vault2: "Password Vault",
          drive1: "Google Drive",
          scraper: "Delta Dental AR Scraper",
          pdf: "Write PDF",
          drive2: "Google Drive",
          output: "Output",
        },
        pill: "PDF saved",
      },
      // The third (user, 2026-12-03): one chain, from two screenshots that meet at RevEVOLVE
      // Insights; "Standardizati..." was cut off in the product, read as "Standardization".
      {
        tab: "Revenue",
        label:
          "A QuantumDataLytica workflow running: hotel data is standardised and summarised into insights, turned into a 365-day forecast and a demand calendar, and passed to a dynamic pricing engine.",
        nodes: {
          starter: "Starter",
          source: "Data Source",
          // (Renamed from the product's RevEVOLVE Choice Standardization, Summary Data, Insights
          // and Forecast Data 365: user, 2026-12-03.)
          choice: "Normalize",
          summary: "Summarize",
          insights: "Discover",
          forecast: "Predict",
          calendar: "Demand Calendar",
          pricing: "Dynamic Pricing Engine",
          output: "Output",
        },
        pill: "Pricing ready",
      },
    ],
  },
  // Integrations (user, 2026-12-28: after the hero, "same like" a reference wall of tool logos, "in
  // premium way"). Every logo on the wall is a tool a marketplace machine works with
  // (components/home/integrationLogos.ts); the list of kinds in the line is what those machines
  // cover: databases (MySQL, PostgreSQL, MongoDB, MS SQL), spreadsheets (Google Sheet), CRMs (HubSpot,
  // Zoho, Salesforce, Pipedrive), email (Gmail), cloud storage (AWS S3, Google Drive, Dropbox,
  // OneDrive) and AI (OpenAI, Hugging Face). The button goes to the Data Integration feature page.
  // Draft words. (Title changed 2026-12-31: "Connect the tools…" was nearly the Platform page's own
  // Integrations title, "Connect the tools you already run on.")
  integrations: {
    eyebrow: "Integrations",
    title: ["Works with the tools", "your data lives in."],
    body: "Databases, spreadsheets, CRMs, email, cloud storage and AI. Ready-made machines connect them, and your workflows keep the data moving between them on schedule.",
    cta: { label: "Explore integrations", href: "/platform/data-integration/" },
    // For screen readers and search: the wall itself is a picture.
    listLabel: "Tools QuantumDataLytica works with",
    hub: "QuantumDataLytica",
  },
  // What you can solve (user, 2026-12-24: the website review's "Section 2 — Replace", in the place
  // of "The reality": "Your data is already there. / The insight isn’t."). The words are the
  // review's own, the title in the page's sentence case. The button goes to the Solutions hub.
  // Each card's `example` (user, 2026-12-24: "concrete examples on the cards") is one real job, as
  // its scene shows it: a customer's own use (Hotel Switchboard, named only where its case study is
  // public) or what machines in the marketplace do (content/marketplace.ts): Salesforce and
  // HubSpot; BookingCom Reservation Scraper (scrapes, deduplicates, standardizes); TOS POS Connect
  // Daily Sales and Daily Closing with Email Sender; Hotelkey Invoice Report; the hero's review
  // workflow (OpenAI, Gmail); MySQL Backup (streams to AWS S3, no local file); the dental insurance
  // scrapers (Delta Dental, Cigna, MetLife and more). Draft words.
  solve: {
    eyebrow: "What you can solve",
    title: ["From everyday data tasks", "to complex data operations."],
    body: "One platform to connect, transform, process, and automate your data — whatever your business needs.",
    exampleLabel: "Example",
    cards: [
      {
        key: "etl",
        title: "ETL & ELT Pipelines",
        line: "Move and transform data between databases, applications, APIs, and storage systems.",
        example: "Hotel Switchboard loads data for its 160+ properties, many at once.",
      },
      {
        key: "integration",
        title: "Data Integration",
        line: "Connect disconnected systems and synchronize information automatically.",
        example: "Salesforce records sent on to HubSpot on schedule, with no copying by hand.",
      },
      {
        key: "quality",
        title: "Data Transformation & Quality",
        line: "Clean, normalize, validate, classify, and enrich your data.",
        example: "Booking.com reservations deduplicated and standardized before they are stored.",
      },
      {
        key: "reporting",
        title: "Reporting Automation",
        line: "Generate, distribute, and schedule business reports without repetitive manual work.",
        example: "Daily sales and closing reports from the point of sale, emailed to the team.",
      },
      {
        key: "documents",
        title: "Document & File Processing",
        line: "Extract, convert, and process information from documents and files.",
        example: "Invoices looked up in a hotel’s PMS and exported as one structured report.",
      },
      {
        key: "ai",
        title: "AI-Powered Workflows",
        line: "Integrate AI models into data processing, classification, and analysis workflows.",
        example: "OpenAI reads every new review and emails you when bad ones pile up.",
      },
      {
        key: "ops",
        title: "Data Operations & Maintenance",
        line: "Automate database backups, file transfers, and recurring maintenance tasks.",
        example: "MySQL backups streamed straight to AWS S3 on schedule, with no local file.",
      },
      {
        key: "custom",
        title: "Custom Workflow Automation",
        line: "Build automated solutions for business-specific requirements.",
        example: "Patients’ dental insurance verified across Delta Dental, Cigna, MetLife and more.",
      },
    ],
    cta: { label: "Explore all solutions", href: "/solutions/" },
  },
  connection: {
    // (Changed at the user's request, 2026-12-02: first the four points and the bill without
    // QuantumDataLytica, then with it. The headings are draft, not in the supplied copy.)
    before: {
      eyebrow: "Without QuantumDataLytica",
      title: ["Four limits.", "One big bill."],
      body: "What it looks like on your own servers.",
      closing: "Always on. Always paying.",
    },
    eyebrow: "With QuantumDataLytica",
    title: ["Built to run", "at any scale."],
    body: "Four ways QuantumDataLytica changes the work.",
    closing: "More properties. Less infrastructure.",
    // The bill, without and with: Hotel Switchboard's (user, 2026-12-04: "this $3000 is for Hotel
    // Switchboard… when Switchboard is connected to Quantum this value is down 3000 to 850"; the
    // figures since 2026-12-02, $3,500 at first). A 72% drop: since 2026-12-31 the one Hotel
    // Switchboard figure on the whole site (user; it was 51%, $5,390 to $2,700, elsewhere).
    bill: {
      client: { name: "Hotel Switchboard", logo: "/brand/apps/switchboard.svg" },
      title: ["The difference,", "finally clear."],
      name: "Infrastructure bill",
      before: 3000,
      after: 850,
      without: "Without QuantumDataLytica",
      with: "Connected to QuantumDataLytica",
      chip: ["Running 24×7", "$2,150 less"],
      tag: ["Always on", "On demand"],
      line: ["The server runs 24×7, even with no work.", "Resources run only when there is work."],
      // The window's own name, before QuantumDataLytica.
      window: "Your own servers",
      counts: [
        ["4", "Limits"],
        ["4", "Key benefits"],
      ],
      result: "Hotel Switchboard connected to QuantumDataLytica, and its infrastructure bill came down from $3,000 to $850.",
    },
    // The four key benefits (from the user's "Key Benefits of Using QDA for Hotel
    // Switchboard", 2026-12-01), shortened from that text: each limit, and what changes.
    benefits: [
      {
        kind: "parallel",
        title: "Parallel property processing",
        line: "Run many properties at the same time.",
        before: "Limited by local servers",
        after: "Many at once",
        limit: { title: "Limited parallel processing", line: "Local servers limit how many properties run at once." },
      },
      {
        kind: "demand",
        title: "Pay as you go",
        line: "Resources run only when there is work, then are released.",
        before: "Server on 24×7",
        after: "On only when needed",
        limit: { title: "A server that never stops", line: "On 24×7, even when there is no work to do." },
      },
      {
        kind: "flex",
        title: "On-demand infrastructure and cost optimization",
        line: "Set for each machine or process, so work runs faster.",
        before: "Fixed by the server",
        after: "Set per machine",
        limit: { title: "Fixed CPU and memory", line: "Limited by the server’s configuration." },
      },
      {
        kind: "trigger",
        title: "External workflow triggering",
        line: "Other systems start your workflows directly.",
        before: "Extra applications needed",
        after: "Triggered directly",
        limit: { title: "No direct external triggering", line: "Extra applications are needed to start a workflow." },
      },
    ],
  },
  // 03 / Marketplace (user, 2026-12-04: replaces "How it works"; redesigned twice the same day,
  // last "with this type" of the marketplace page, as gliding rows of machine cards). The title and
  // lead are the live marketplace page's own (quantumdatalytica.com/marketplace/, read 2026-12-04);
  // so are the 219, the categories, their counts and the machines (all in content/marketplace.ts).
  // The button goes to the Marketplace page (/marketplace/, built 2026-12-07; it used to point
  // at the Templates Hub, /templates/, which the SEO plan had in its place).
  marketplace: {
    eyebrow: "Marketplace",
    title: ["Explore the", "marketplace."],
    // (Shortened from the marketplace page's own two sentences to two lines: user, 2026-12-04.)
    lead: "Discover tools and services tailored to your business operations, from property management systems to advanced analytics.",
    free: "Free",
    cta: { label: "Browse all machines", href: "/marketplace/" },
  },
  // (04 / What changes was here: removed at the user's word, 2026-12-04.)
  // How it works (user, 2026-12-24): the review's product demonstration, "From Data Source to
  // Business Outcome." (Connect → Build → Automate → Monitor), in the stacked cards of the
  // Workflow Designer page's How it works (the user's choice of effect). It takes the place of
  // "Routine, rethought" (the review: merge it into the demonstration; it is kept at /backup-2/),
  // so that board's weekly branch report runs through the four drawings. The step words are
  // drafts from the site's own facts; the labels inside the drawings are illustrative.
  how: {
    eyebrow: "How it works",
    title: ["From data source", "to business outcome."],
    // (Data Factory named as the app, 2026-12-31: the page never said what it was.)
    lead: "Follow one weekly report through Data Factory, the QuantumDataLytica app: connect the systems it needs, build its steps once, choose when it runs, then follow every run.",
    steps: [
      {
        kind: "Connect",
        title: "Connect your data sources",
        line: "Choose the databases, business tools, cloud storage and APIs the job depends on, and connect them to Data Factory.",
      },
      {
        kind: "Build",
        title: "Build the workflow visually",
        line: "Place ready-made Quantum Machines on the Workflow Designer canvas and connect them in order. No code needed: developers can add custom machines in Python.",
      },
      {
        kind: "Automate",
        title: "Set when and how it runs",
        // (CPU and memory dropped 2026-12-31: Capabilities and the FAQ already say it.)
        line: "Run it on a schedule, from an event, through an API or after another workflow finishes.",
      },
      {
        kind: "Monitor",
        title: "Follow every run",
        line: "See each run’s status step by step, read its logs and open the result. When a run fails, the logs show which step stopped.",
      },
    ],
  },
  industries: {
    eyebrow: "Industries",
    title: "Different businesses. Different challenges. The same need for clarity.",
    tabs: [
      {
        name: "Hospitality",
        nodes: ["Bookings", "Demand", "Rooms", "Pricing", "Guest reviews", "Revenue"],
        line: "See what’s driving every property’s revenue.",
        view: { metric: "$2.41M", delta: "+8.4%", chart: "Rooms tonight · 87% booked" },
        proof: { stat: "72%", text: "Hotel Switchboard: lower cloud costs across 160+ properties." },
      },
      {
        // Clinics and pharmacies in one (user, 2026-12-04: "add pharmacy… merge any 2 industry"; the
        // Solutions menu says the same); Prescriptions in place of Services.
        name: "Healthcare & Pharmacy",
        nodes: ["Appointments", "Patients", "Staff", "Prescriptions", "Feedback", "Operations"],
        line: "Every location’s operations, one clear view.",
        view: { metric: "94%", delta: "+3.1%", chart: "Today’s appointments · on time" },
      },
      {
        name: "Retail",
        nodes: ["Customers", "Products", "Inventory", "Stores", "Promotions", "Sales"],
        line: "Connect what customers buy with every store.",
        view: { metric: "$1.28M", delta: "+6.2%", chart: "Sales by store · this week" },
      },
      {
        name: "Financial Services",
        nodes: ["Clients", "Accounts", "Branches", "Services", "Risk", "Performance"],
        line: "Clear understanding across every branch.",
        view: { metric: "104%", delta: "+4.2%", chart: "Performance against plan" },
      },
      {
        name: "Manufacturing",
        nodes: ["Demand", "Production", "Inventory", "Suppliers", "Quality", "Delivery"],
        line: "See how each part shapes the whole.",
        view: { metric: "97%", delta: "+2.4%", chart: "Order flow · on-time delivery" },
      },
    ],
  },
  // Platform capabilities (user, 2026-12-24: in the place of "From moving information to using it"
  // and Impact, both removed as the website review asks). The nine capabilities and what each is
  // for are the review's "C. Platform capabilities", word for word; their grouping into three
  // lanes is ours (draft). The line was the Platform page's own ("where every pipeline is built,
  // run and watched in the same place") until 2026-12-31; now it is the section's own (draft; two
  // lines at most, or it rises above the title), and the button sends the reader on to the Platform
  // page. Each row opens the page about it. Each row's line (user,
  // 2026-12-24: "clearer Capabilities lines"; the review's two or three words before, e.g.
  // "Automate execution") says what it does for you, from the site's own words: the Platform
  // menu's descriptions, the marketplace's 219 machines and the FAQ. Draft words.
  capabilities: {
    eyebrow: "Platform capabilities",
    title: ["Everything you need to", "build powerful workflows."],
    lead: "The nine features behind every workflow. Open one to see it in detail.",
    cta: { label: "Explore the platform", href: "/platform/" },
    lanes: [
      {
        name: "Build",
        items: [
          { key: "designer", title: "Visual Workflow Designer", line: "Connect ready-made steps on a canvas, with no code.", href: "/platform/workflow-designer/" },
          { key: "machines", title: "Quantum Machines", line: "219 reusable steps in the marketplace, from databases to AI.", href: "/platform/quantum-machines/" },
          { key: "nested", title: "Nested Workflows", line: "Run a proven workflow as one step inside another.", href: "/platform/nested-workflows/" },
        ],
      },
      {
        name: "Automate",
        items: [
          { key: "schedule", title: "Scheduling & Triggers", line: "Run on a timetable, an event, an API call or another workflow.", href: "/platform/scheduling/" },
          { key: "loop", title: "QuantumLoop", line: "Repeat the same steps across thousands of records or files.", href: "/platform/quantumloop/" },
          // (The calculator is where a run's CPU and RAM are chosen.)
          { key: "resources", title: "Configurable Resources", line: "Set the CPU and memory for each run; pay only while it runs.", href: "/price-calculator/" },
        ],
      },
      {
        name: "Manage & extend",
        items: [
          { key: "monitor", title: "Real-Time Monitoring", line: "Every run’s status and history, with alerts when one fails.", href: "/platform/monitoring/" },
          { key: "versions", title: "Machine Versioning", line: "New versions that don’t break the workflows using them.", href: "/developer/" },
          { key: "custom", title: "Custom Machine Development", line: "Write your own machines in Python and publish them.", href: "/developer/" },
        ],
      },
    ],
  },
  // What customers say (user, 2026-12-03). The names, companies and what each uses it for are
  // the user's (spelling tidied: Teematrics, Hotel Switchboard as elsewhere on the site, SuperMIA
  // as the brand writes it). THE QUOTES ARE DRAFTS written for the user: each person must approve
  // theirs, or give their own words, before the site launches.
  feedback: {
    kicker: "Client feedback",
    // (Not "teams": they are client businesses. User, 2026-12-03.)
    title: ["Trusted by businesses", "that run on data."],
    lead: "From data gathering to database backups: what changed for the businesses running QuantumDataLytica.",
    // Beside the faces of the six: how many, and what they run on it (the five uses below).
    count: "6 businesses",
    countNote: "Five kinds of work, one platform.",
    usesLabel: "What they run on QuantumDataLytica",
    // Each card sets its `mark` (a phrase from the quote, word for word) in an italic serif.
    items: [
      {
        name: "Adam Dick",
        company: "Teematrics",
        use: "Data gathering",
        kind: "gather",
        quote: "We used to start every week collecting data from different places. Now QuantumDataLytica gathers it for us on schedule, and it’s ready before we sit down to work.",
        mark: "it’s ready before we sit down to work",
      },
      {
        name: "Jigar Patel",
        company: "Hotel Switchboard",
        use: "Extract, transform and load",
        kind: "etl",
        quote: "Our data is extracted, transformed and loaded across all our properties without anyone touching it. The team works with clean data now, instead of fixing it.",
        mark: "The team works with clean data now",
      },
      {
        name: "Urvil Patel",
        company: "SuperMIA",
        use: "Insurance verification",
        kind: "verify",
        quote: "Insurance verification used to mean checking one patient at a time. Now it runs as a workflow, and our team only steps in when something really needs a person.",
        mark: "our team only steps in when something really needs a person",
      },
      {
        name: "Neeraj Chadha",
        company: "APTLI",
        use: "Extract, transform and load",
        kind: "etl",
        quote: "QuantumDataLytica extracts, transforms and loads our data on its own. Our reports start from numbers we trust, and nobody rebuilds them by hand anymore.",
        mark: "Our reports start from numbers we trust",
      },
      {
        name: "Parita Pandya",
        company: "C2C",
        use: "Social media posting",
        kind: "social",
        quote: "Our social posts go out on time without anyone remembering to publish them. We plan the content once, and the workflow takes care of the rest.",
        mark: "the workflow takes care of the rest",
      },
      {
        name: "Tejas G",
        company: "Curated Living Solution",
        use: "Database backups",
        kind: "backup",
        quote: "Backups were the job nobody wanted and everyone worried about. Now they run automatically, on schedule, and nobody has to remember them.",
        mark: "Now they run automatically, on schedule",
      },
    ],
  },
  cta: {
    eyebrow: "Let’s talk",
    title: "Your data already tells a story.",
    body: "Let’s find out what yours is saying.",
  },
  // The three posts featured on the current site's homepage, taken as they are there (user,
  // 2026-11-30): image, date, author, title, words and category, cut-off dots included. The
  // images have the white strips around them trimmed off, and the last one has its empty
  // background made a little taller, so all three have one shape and fill their boxes. The
  // section title and intro are draft copy, awaiting sign-off. Each card opens the post's own page
  // (the old site's address, kept). The first image is a copy with Hotel Switchboard's 72% in its chip
  // (51% as published; user, 2026-12-31): the published one stays for the frozen /backup/ pages.
  blog: {
    title: "For the work behind your decisions.",
    sub: "Practical guides to bringing information together and keeping routine reporting running.",
    posts: [
      {
        image: "/images/blog/build-once-run-everywhere-72.jpg",
        date: "2026-09-29",
        dateLabel: "29 Sep, 2026",
        author: "Nitin Suvagiya",
        title: "Build Once, Run Everywhere: Reusable Data Pipelines with QuantumDataLytica",
        line: "Reusable data pipelines let you build a data process once and run it across many customers, properties, or business units...",
        category: "Workflow Automation",
        href: "/blog/reusable-data-pipelines/",
      },
      {
        image: "/images/blog/no-code-vs-traditional-half.jpg",
        date: "2026-09-22",
        dateLabel: "22 Sep, 2026",
        author: "Nitin Suvagiya",
        title: "No-Code ETL vs Traditional ETL: The Definitive 2026 Comparison",
        line: "No-code ETL and traditional ETL move the same data – the difference is who builds the pipeline and how much...",
        category: "Data Management Innovations",
        href: "/blog/no-code-etl-vs-traditional-etl/",
      },
      {
        image: "/images/blog/clinical-trial-ivd-half.jpg",
        date: "2026-09-09",
        dateLabel: "09 Sep, 2026",
        author: "Nitin Suvagiya",
        title: "Clinical Trial & IVD Data Automation: Automating Compliant Pipelines End-to-End",
        line: "Clinical trial data automation moves study data – from EDC systems, LIMS platforms, instrument feeds, and site uploads – through...",
        category: "Workflow Automation",
        href: "/blog/clinical-trial-data-automation/",
      },
    ],
  },
  // The questions are the website review's "Recommended FAQ questions" (user, 2026-12-24), in its
  // order; the answers are drafts built only from what the site already states (the Platform page,
  // Security page, Developer Hub, price calculator, marketplace and the Hotel Switchboard case
  // study). They feed the FAQPage schema word for word; a link is a line of its own under its answer.
  faq: {
    title: ["Everything you need", "to know."],
    items: [
      {
        question: "What is QuantumDataLytica?",
        answer:
          "QuantumDataLytica is a data pipeline and workflow automation platform. You build workflows from reusable data processing components, called Quantum Machines, to connect your systems, transform data and automate complex data operations, without managing the infrastructure they run on.",
        link: { label: "Explore the platform", href: "/platform/" },
      },
      {
        question: "What types of data workflows can I build?",
        answer:
          "ETL and ELT pipelines, data integration between systems, data cleaning and validation, scheduled reporting, document and file processing, AI-powered workflows, and routine operations such as database backups and file transfers. A workflow can be a single step or many machines chained together.",
      },
      {
        question: "Do I need coding knowledge?",
        answer:
          "Not to build and run workflows: you connect ready-made Quantum Machines on the visual Workflow Designer’s canvas. When a job needs something specific, developers can build their own machines in Python with the Quantum CLI.",
        link: { label: "See the Workflow Designer", href: "/platform/workflow-designer/" },
      },
      {
        question: "Which data sources can I connect?",
        answer:
          "Databases such as MySQL, PostgreSQL and MongoDB; business applications such as HubSpot, Salesforce and Shopify; cloud storage such as AWS S3 and Google Drive; files and spreadsheets; and any system with an API or webhook. The marketplace lists every machine available today.",
        link: { label: "Browse the marketplace", href: "/marketplace/" },
      },
      {
        question: "Can I build custom processing components?",
        answer:
          "Yes. Developers build custom Quantum Machines in Python with the Quantum CLI, Docker and Git, release new versions without breaking the workflows that use them, and publish them for their own team or the community.",
        link: { label: "Visit the Developer Hub", href: "/developer/" },
      },
      {
        question: "How can I schedule or trigger workflows?",
        answer:
          "Run a workflow on a schedule, when an event happens, or right after another workflow finishes. Other systems can also start a workflow directly, and QuantumLoop repeats the same steps across large batches of records, files or locations.",
        link: { label: "See scheduling", href: "/platform/scheduling/" },
      },
      {
        question: "How does QuantumDataLytica pricing work?",
        answer:
          "It is pay as you go. Each run is priced on the compute it uses: the CPU and memory it runs on, for the minutes it takes. Resources run only while there is work, and there is no upfront license or minimum seat count.",
        link: { label: "Open the price calculator", href: "/price-calculator/" },
      },
      {
        question: "How is my data secured?",
        answer:
          "Your data stays in your own systems: each run reads it from the source you connect and delivers the result to the destination you choose, and QuantumDataLytica does not keep a copy. Data is encrypted in transit, access is controlled by role, and every run and change is logged.",
        link: { label: "Security & compliance", href: "/platform/security/" },
      },
      {
        question: "Can QuantumDataLytica handle large workloads?",
        answer:
          "Yes. Workloads run in parallel instead of one at a time, CPU and memory can be set for each machine, and QuantumLoop applies one workflow to thousands of records, files or locations. Hotel Switchboard runs its data pipelines across 160+ properties on QuantumDataLytica.",
        link: { label: "Read the Hotel Switchboard story", href: "/use-cases/hotel-switchboard-cloud-cost-reduction-quantumdatalytica-case-study/" },
      },
      {
        question: "How do I get started?",
        answer:
          "Book a demo: in 30 minutes we map one routine data job in your business and show you what it looks like running on its own. Or sign up for Data Factory, where workflows are built, scheduled and run, and start building.",
        link: { label: "Sign up for Data Factory", href: "https://datafactory.quantumdatalytica.com/sign-up" },
      },
    ],
  },
} as const;
