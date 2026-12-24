// The words of the home page, as on 2026-12-24: kept with /backup-2/, not to be edited.
// Homepage copy: SEO/01 Core/00 Overview/Homepage/Supplied Final Copy.txt (final).
// Rule from the brief: no technical words on screen; keywords live in FAQ, meta and schema.

export const home = {
  meta: {
    title: "Unified Data Platform for Clear Decisions | QuantumDataLytica",
    description:
      "Bring every branch, report and system into one place. QuantumDataLytica automates routine work and turns business data into faster, clearer decisions.",
    ogTitle: "QuantumDataLytica — From Information to Action",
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
  // Reframed (user, 2026-12-04: "take for reference our old website", the hero to the 2nd section):
  // the gap between the hero's promise (connect, build without code, automate, standardize,
  // understand) and the work today, in the old home page's words ("transforming raw data into
  // valuable insights that drive decision-making", "reduce time-to-insight", "without writing a
  // single line of code", "Automate the Data Standardization"). Before: "Your business isn’t short
  // on data. / It’s short on clarity."; "Reports from every branch. Files in every team. Answers
  // nowhere."; the cards Branch reports · Delayed, Spreadsheets · Duplicate, Documents · Scattered,
  // Handover notes · Lost, Customer records · Disconnected, Finance · Delayed, Feedback · Unread,
  // Inventory · Out of date; "More information doesn’t always mean / better decisions."
  problem: {
    eyebrow: "The reality",
    title: ["Your data is already there.", "The insight isn’t."],
    // (No-break spaces keep "Hours of manual work" together, so it breaks after "formats.")
    body: "Different systems. Different formats. Hours of manual work before every answer.",
    // Each pain the hero's words answer: connect, build, automate, standardize, understand.
    cards: [
      { title: "Data sources", tag: "Disconnected" },
      { title: "Spreadsheets", tag: "Copied by hand" },
      { title: "File formats", tag: "Inconsistent" },
      { title: "Pipelines", tag: "Hand-coded" },
      { title: "Customer records", tag: "Duplicated" },
      { title: "Reports", tag: "Delayed" },
      { title: "Workflows", tag: "Manual" },
      { title: "Insights", tag: "Out of date" },
    ],
    // The takeaway, its second part in blue.
    closing: ["Raw data doesn’t drive decisions.", "Insight does."],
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
    // figures since 2026-12-02, $3,500 at first). NB: a 72% drop, while the Hotel Switchboard
    // figure elsewhere on the site is 51% lower cloud costs (the menu's feature card).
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
  routine: {
    eyebrow: "Routine, rethought",
    title: "What if routine work simply happened?",
    loop: ["Check information", "Update spreadsheet", "Build report", "Share it", "Check again", "Repeat"],
    // The split-flap board: each step of the routine as it is today (by hand) and as it
    // runs with QuantumDataLytica. Mock figures.
    board: {
      name: "Weekly branch report",
      cols: ["No.", "Task", "By", "Takes", "Status"],
      status: ["Manual", "Automatic"],
      // While QuantumDataLytica works down the board, row by row.
      takeover: "Automating",
      agent: "QuantumDataLytica",
      rows: [
        { by: ["You", "QDL"], takes: ["1h 30m", "12 sec"], status: ["Manual", "Done"] },
        { by: ["You", "QDL"], takes: ["2h 00m", "08 sec"], status: ["Manual", "Done"] },
        { by: ["You", "QDL"], takes: ["2h 00m", "05 sec"], status: ["Manual", "Done"] },
        { by: ["You", "QDL"], takes: ["0h 30m", "01 sec"], status: ["Manual", "Done"] },
        { by: ["You", "QDL"], takes: ["1h 00m", "02 sec"], status: ["Manual", "Done"] },
        { by: ["You", "QDL"], takes: ["Weekly", "Weekly"], status: ["Again", "On"] },
      ],
      // The running total of the hours the routine takes, row by row.
      totals: ["1h 30m", "3h 30m", "5h 30m", "6h 00m", "7h 00m", "7h 00m"],
      // Automatic, the total is only what the QDL steps take: 12 + 8 + 5 + 1 + 2 sec (user,
      // 2026-12-04: "add only task sec counts"; before, the time back, 6h 59m 32s).
      auto: "28 sec",
      label: ["Your time every week", "QDL's time every week"],
      note: ["By hand, every Monday morning", "Last run Monday 07:00 · sent to all 7 branches"],
    },
    closing: "Your people should run the business, not chase information.",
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
        proof: { stat: "51%", text: "Hotel Switchboard: lower cloud costs across 160+ properties." },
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
  difference: {
    title: "From moving information to using it.",
    before: ["Scattered information", "Hours building reports", "Manual work every week", "Slow decisions"],
    after: ["One source of truth", "Reports ready on time", "Routine work handled", "Confident decisions"],
    // The scanner (mock): one card for the week, before and after QuantumDataLytica.
    words: ["Before", "After"],
    cardMeta: "This week · illustrative",
    faces: {
      before: { title: "Moving information", ring: "6h lost", ringSub: "every week" },
      after: { title: "Using it", ring: "6h back", ringSub: "every week" },
    },
    values: [
      ["12 files, 5 tools", "1 place"],
      ["6h every week", "Ready Mon 07:00"],
      ["40 steps by hand", "Runs on its own"],
      ["Last month’s numbers", "Today’s numbers"],
    ],
    info: [
      { text: "Every report, file and system in one place.", from: "12 files", to: "1 place" },
      { text: "Built for you before the week starts.", from: "6h", to: "0h" },
      { text: "The weekly steps run on their own.", from: "40 steps", to: "0" },
      { text: "Decide on today’s numbers, not last month’s.", from: "5 days", to: "Today" },
    ],
    caption: "Every week your information moves itself, so your team spends the time using it.",
  },
  impact: {
    eyebrow: "Impact",
    title: ["Less time moving information.", "More time using it."],
    words: ["Less manual work.", "More visibility.", "Faster response.", "Smarter processes.", "Better decisions."],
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
  oneView: {
    eyebrow: "One view",
    title: "One business. One connected story.",
    body: "Every branch connected. Every team aligned.",
    nodes: ["Customers", "Operations", "Revenue", "Marketing", "Finance", "Inventory", "People", "Performance"],
    outcomes: ["Business improves", "Less stress", "Clearer decisions"],
    // Labels and sample figures for the product screen drawn in the section (a mock-up).
    screen: {
      title: "One view",
      scope: "All branches",
      period: "This quarter",
      status: "Live",
      chart: "The whole business",
      kpis: [
        { label: "Revenue", value: "$2.48M", note: "+8.2%" },
        { label: "Customers", value: "18,240", note: "+4.6%" },
        { label: "Operations", value: "96%", note: "On time" },
        { label: "Performance", value: "+12%", note: "vs last quarter" },
      ],
      weeks: ["Week 1", "Week 5", "Week 9", "Week 13"],
      branchesTitle: "By branch",
      branches: [
        { name: "North", share: 0.86 },
        { name: "Central", share: 0.74 },
        { name: "West", share: 0.58 },
      ],
      nextTitle: "Next steps",
      next: ["Restock West before Friday", "Share the weekly summary"],
    },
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
  // (the old site's address, kept).
  blog: {
    title: "For the work behind your decisions.",
    sub: "Practical guides to bringing information together and keeping routine reporting running.",
    posts: [
      {
        image: "/images/blog/build-once-run-everywhere.jpg",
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
  faq: {
    title: "Questions, answered.",
    items: [
      {
        question: "What does QuantumDataLytica do?",
        answer:
          "QuantumDataLytica is a unified data platform for multi-branch businesses. It brings your reports, documents and systems into one place, automates routine reporting, and turns it all into clear decisions.",
      },
      {
        question: "Do we need a technical team?",
        answer:
          "No. QuantumDataLytica runs no-code data pipeline automation behind the scenes, so information is collected, cleaned and combined automatically. Your team just gets the answers.",
      },
      {
        question: "How is it different from a dashboard?",
        answer:
          "A dashboard shows what happened. QuantumDataLytica also explains why and points to what needs attention next, making data-driven decision making part of everyday work.",
      },
      {
        question: "What information can we bring in?",
        answer:
          "Branch and sales reports, spreadsheets, documents, handover notes, and customer, finance and booking data. Together they become a single source of truth for every team.",
      },
      {
        question: "Which industries do you serve?",
        answer:
          "Hospitality leads, from hotel data analytics to multi-property reporting. We also support healthcare and pharmacy, retail, financial services and manufacturing businesses.",
      },
    ],
  },
} as const;
