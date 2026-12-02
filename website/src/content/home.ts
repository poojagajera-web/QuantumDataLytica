import { SITE } from "@/lib/site";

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
    eyebrow: "One business. One clear view.",
    titleLine1: "Your business creates data every second.",
    titleLine2: "Turn it into clear decisions.",
    body: "Bring every report, branch and team into one place, and get answers you can act on.",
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
    ],
    marquee: { lead: "From scattered information", link: "to", payoff: "meaningful action." },
  },
  problem: {
    eyebrow: "01 / The reality",
    title: ["Your business isn’t short on data.", "It’s short on clarity."],
    body: "Reports from every branch. Files in every team. Answers nowhere.",
    cards: [
      { title: "Branch reports", tag: "Delayed", kind: "chart" },
      { title: "Spreadsheets", tag: "Duplicate", kind: "sheet" },
      { title: "Documents", tag: "Scattered", kind: "doc" },
      { title: "Handover notes", tag: "Lost", kind: "note" },
      { title: "Customer records", tag: "Disconnected", kind: "list" },
      { title: "Finance", tag: "Delayed", kind: "chart" },
      { title: "Feedback", tag: "Unread", kind: "note" },
      { title: "Inventory", tag: "Out of date", kind: "sheet" },
    ],
    closing: "More information doesn’t always mean better decisions.",
  },
  connection: {
    // (Changed at the user's request, 2026-12-02: first the four points and the bill without
    // QuantumDataLytica, then with it. The headings are draft, not in the supplied copy.)
    before: {
      eyebrow: "02 / Without QuantumDataLytica",
      title: ["Four limits.", "One big bill."],
      body: "What it looks like on your own servers.",
      closing: "Always on. Always paying.",
    },
    eyebrow: "02 / With QuantumDataLytica",
    title: ["Built to run", "at any scale."],
    body: "Four ways QuantumDataLytica changes the work.",
    closing: "More properties. Less infrastructure.",
    // The bill, without and with: the user's figures (2026-12-02; $3,500 at first, then $3,000).
    // Not attributed to a customer: the approved Hotel Switchboard figure is 51%, and $3,000 to
    // $850 is a 72% drop.
    bill: {
      title: ["The difference,", "finally clear."],
      name: "Infrastructure bill",
      before: 3000,
      after: 850,
      without: "Without QuantumDataLytica",
      with: "With QuantumDataLytica",
      chip: ["Running 24×7", "$2,150 less"],
      tag: ["Always on", "On demand"],
      line: ["The server runs 24×7, even with no work.", "Resources run only when there is work."],
      // The window's own name, before QuantumDataLytica.
      window: "Your own servers",
      counts: [
        ["4", "Limits"],
        ["4", "Key benefits"],
      ],
      result: "From $3,000 to $850 with QuantumDataLytica.",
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
  how: {
    eyebrow: "03 / How it works",
    title: "Information is only useful when it helps you act.",
    steps: [
      { label: "Data", question: "What happened?" },
      { label: "Understanding", question: "What matters?" },
      { label: "Decision", question: "What should we do next?" },
    ],
    closing: "From a hundred reports to one clear answer.",
  },
  changes: {
    eyebrow: "04 / What changes",
    title: "So what changes for your business?",
    items: [
      { title: "See clearly", line: "Every branch, every team, one view." },
      { title: "Decide faster", line: "Answers without waiting on reports." },
      { title: "Autopilot", line: "Routine reports run on their own." },
      { title: "Spot opportunities", line: "Catch changes before they’re missed." },
      { title: "Act with confidence", line: "Decisions backed by the full picture." },
    ],
  },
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
      label: ["Your time every week", "Time back every week"],
      note: ["By hand, every Monday morning", "Last run Monday 07:00 · sent to all 7 branches"],
    },
    closing: "Your people should run the business, not chase information.",
  },
  signal: {
    eyebrow: "Follow the signal",
    placeholder: "Ask anything about your business…",
    question: "Why did revenue drop this month?",
    // One finding per step. The mock figures agree with each other and with the decision
    // shown elsewhere on the site ("Restock 3 low items at Branch 2 before Friday").
    steps: [
      {
        name: "Revenue",
        chip: "Down 6% on last month",
        stat: { pre: "−", n: 6, suf: "%" },
        label: "vs last month",
        line: "$640K this month, against $681K last month.",
      },
      {
        name: "Branches",
        chip: "Branch 2 −18%",
        stat: { pre: "−", n: 18, suf: "%" },
        label: "at Branch 2",
        line: "One branch carries the drop. The other four held steady.",
      },
      {
        name: "Customers",
        chip: "Weekend visits −22%",
        stat: { pre: "−", n: 22, suf: "%" },
        label: "weekend visits at Branch 2",
        line: "Fewer people came in on Saturdays and Sundays. Weekdays were unchanged.",
      },
      {
        name: "Products",
        chip: "Top 3 sellers out of stock",
        stat: { pre: "", n: 3, suf: "" },
        label: "top sellers out of stock",
        line: "The three best sellers were missing from Branch 2’s shelves.",
      },
      {
        name: "Timing",
        chip: "Sat–Sun, 10:00–14:00",
        stat: { text: "Sat–Sun" },
        label: "10:00 – 14:00",
        line: "The gap sits inside one four-hour window, on both weekend days.",
      },
      {
        name: "Patterns",
        chip: "3 weekends in a row",
        stat: { pre: "", n: 3, suf: "×" },
        label: "weekends in a row",
        line: "Not a one-off: the same dip has repeated every weekend this month.",
      },
    ],
    answer: {
      name: "Answer",
      chip: "Restock before Saturday",
      tag: "Root cause found",
      title: "Weekend stock-outs at Branch 2 cost $41K.",
      cause: "Branch 2 ran out of its top 3 sellers every weekend, so weekend visits fell 22% and took revenue down 6%.",
      trail: ["Revenue −6%", "Branch 2", "Weekend visits −22%", "Top 3 out of stock"],
      stats: [
        { pre: "$", n: 41, suf: "K", label: "revenue lost" },
        { pre: "", n: 3, suf: "", label: "items out of stock" },
        { pre: "", n: 3, suf: "", label: "weekends in a row" },
      ],
      nextLabel: "Next action",
      next: "Restock the top 3 items before Saturday.",
      cta: "Review",
    },
    closing: "Find the story behind the number.",
  },
  industries: {
    eyebrow: "05 / Industries",
    title: "Different businesses. Different challenges. The same need for clarity.",
    tabs: [
      {
        name: "Hospitality",
        nodes: ["Bookings", "Demand", "Rooms", "Pricing", "Guest reviews", "Revenue"],
        line: "See what’s driving every property’s revenue.",
        view: { metric: "$2.41M", delta: "+8.4%", chart: "Rooms tonight · 87% booked" },
        proof: { stat: "51%", text: "Hotel Switchboard: lower cloud costs across more than 500 properties." },
      },
      {
        name: "Healthcare",
        nodes: ["Appointments", "Patients", "Staff", "Services", "Feedback", "Operations"],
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
    eyebrow: "06 / Impact",
    title: ["Less time moving information.", "More time using it."],
    words: ["Less manual work.", "More visibility.", "Faster response.", "Smarter processes.", "Better decisions."],
  },
  uses: {
    title: "Built around the way business moves.",
    sub: "Not more information. More usefulness.",
    // One plain line per card (added 2026-11-23 for the horizontal panels; not in the supplied copy).
    cards: [
      { title: "Understand customers", icon: "customers", line: "See who your customers are and what each group needs.", value: "4", unit: "customer groups" },
      { title: "Watch every branch", icon: "branches", line: "Every branch reports in one place, so the one that needs you stands out.", value: "7/7", unit: "branches in view" },
      { title: "Reports that build themselves", icon: "reports", line: "Routine reports are put together for you, on time, every time.", value: "07:00", unit: "Monday report, ready" },
      { title: "Bring information together", icon: "merge", line: "Reports, spreadsheets, documents and notes become one source of truth.", value: "12→1", unit: "sources, one truth" },
      { title: "Find what slows you down", icon: "speed", line: "Spot the step that runs long and holds up everything after it.", value: "+2d", unit: "found in step 3" },
      { title: "Keep teams aligned", icon: "align", line: "Every team works from the same numbers, toward the same goal.", value: "1", unit: "goal, every team" },
    ],
  },
  oneView: {
    eyebrow: "07 / One view",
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
    eyebrow: "07 / Let’s talk",
    title: "Your data already tells a story.",
    body: "Let’s find out what yours is saying.",
  },
  // The three posts featured on the current site's homepage, taken as they are there (user,
  // 2026-11-30): image, date, author, title, words and category, cut-off dots included. The
  // images have the white strips around them trimmed off, and the last one has its empty
  // background made a little taller, so all three have one shape and fill their boxes. The
  // section title and intro are draft copy, awaiting sign-off. These addresses must be kept,
  // or redirected, when the new site takes over the domain.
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
        href: `${SITE.url}/blog/reusable-data-pipelines/`,
      },
      {
        image: "/images/blog/no-code-vs-traditional-half.jpg",
        date: "2026-09-22",
        dateLabel: "22 Sep, 2026",
        author: "Nitin Suvagiya",
        title: "No-Code ETL vs Traditional ETL: The Definitive 2026 Comparison",
        line: "No-code ETL and traditional ETL move the same data – the difference is who builds the pipeline and how much...",
        category: "Data Management Innovations",
        href: `${SITE.url}/blog/no-code-etl-vs-traditional-etl/`,
      },
      {
        image: "/images/blog/clinical-trial-ivd-half.jpg",
        date: "2026-09-09",
        dateLabel: "09 Sep, 2026",
        author: "Nitin Suvagiya",
        title: "Clinical Trial & IVD Data Automation: Automating Compliant Pipelines End-to-End",
        line: "Clinical trial data automation moves study data – from EDC systems, LIMS platforms, instrument feeds, and site uploads – through...",
        category: "Workflow Automation",
        href: `${SITE.url}/blog/clinical-trial-data-automation/`,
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
          "Hospitality leads, from hotel data analytics to multi-property reporting. We also support healthcare, retail, financial services and manufacturing businesses.",
      },
    ],
  },
} as const;
