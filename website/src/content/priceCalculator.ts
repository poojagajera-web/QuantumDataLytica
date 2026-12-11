// The Price Calculator (/price-calculator/, Resources menu; user, 2026-12-11). The old site has
// no pricing page or rates, so the calculator works out usage only: runs a month, the hours they
// take, how much of the month that is, and the CPU and RAM time on the chosen machine size (user,
// 2026-12-11: "ram, cpu and minute selection"). The words are drafts, except the two pricing lines
// taken from the platform page (content/platform.ts).

// The prices, in US dollars, per vCPU-minute and per GB of RAM a minute. Left null until the
// user gives the real rates: with null, the calculator shows no dollar figure and asks for the
// exact price instead. Never fill these in from a guess or a screenshot.
export const RATES: { perVcpuMinute: number | null; perGbMinute: number | null } = {
  perVcpuMinute: null,
  perGbMinute: null,
};

// A month, for every figure on the page: 30 days of 24 hours.
export const MONTH_DAYS = 30;
export const MONTH_HOURS = MONTH_DAYS * 24;

export type RunUnit = "day" | "week" | "month";

export const priceCalculator = {
  meta: {
    title: "Price Calculator: Estimate Your Pipeline Compute | QuantumDataLytica",
    description:
      "Estimate the compute your data pipelines use each month, from the CPU, RAM and minutes each run takes. QuantumDataLytica is pay as you go: you pay only for the compute your pipelines use.",
  },
  hero: {
    eyebrow: "Price Calculator",
    title: ["Estimate the compute", "your pipelines use"],
    intro:
      "Choose how many workflows you run and how often, then the CPU, RAM and minutes each run takes. The calculator works out the compute they use in a month: what you pay for.",
    basis: "Based on a 30-day month.",
  },
  calc: {
    label: "Your workflows",
    workflows: { label: "Workflows", hint: "How many workflows you run", min: 1, max: 100, initial: 4 },
    runs: {
      label: "Runs per workflow",
      hint: "How often each one runs",
      min: 1,
      initial: 12,
      // The slider's top for each unit (the field takes more).
      max: { day: 96, week: 168, month: 720 } as Record<RunUnit, number>,
      units: [
        { value: "day", label: "a day" },
        { value: "week", label: "a week" },
        { value: "month", label: "a month" },
      ] as { value: RunUnit; label: string }[],
    },
    // Each run: the machine size and the minutes. The sizes are drafts until the user gives the
    // real ones.
    run: {
      label: "Each run",
      cpu: { label: "CPU", hint: "vCPU per run", unit: "vCPU", options: [0.5, 1, 2, 4, 8], initial: 1 },
      ram: { label: "RAM", hint: "Memory per run", unit: "GB", options: [1, 2, 4, 8, 16], initial: 2 },
      minutes: { label: "Minutes", hint: "One run, start to finish", unit: "min", options: [1, 2, 5, 15, 30, 60], initial: 2 },
    },
    results: {
      runs: "Runs a month",
      hours: "Compute time",
      share: "of the month",
      cpu: "CPU time",
      ram: "RAM time",
    },
    grid: {
      caption: "Hour by hour",
      legend: "Each square is one hour of a 30-day month. The lit ones are the hours your pipelines run.",
      overlap: "Your runs overlap: more compute than the month has hours.",
      days: ["Day 1", "Day 15", "Day 30"],
    },
    price: {
      label: "Estimated price",
      onRequest: "On request",
      note: "Send us these numbers for your exact price.",
      cta: "Get your exact price",
    },
  },
  how: {
    // Verbatim from the platform page (its Pricing block and FAQ).
    eyebrow: "Pricing",
    title: ["Pay as you go.", "Only for what runs."],
    intro: "QuantumDataLytica is pay as you go. You pay only for the compute your pipelines use.",
    steps: [
      {
        title: "Runs a month",
        terms: ["Workflows", "Runs per workflow"],
        body: "Every workflow, times how often it runs. Runs a day count 30 times, runs a week 30 ÷ 7 times.",
      },
      {
        title: "Compute time",
        terms: ["Runs a month", "Minutes per run"],
        body: "How long those runs take in total, in hours.",
      },
      {
        title: "CPU and RAM time",
        terms: ["Compute time", "CPU and RAM"],
        body: "The same hours on the machine size you chose: vCPU-hours for the CPU, GB-hours for the RAM.",
      },
      {
        title: "Price",
        terms: ["CPU and RAM time", "Your rate"],
        body: "Ask us for your rate: request a demo and bring these numbers with you.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: ["Before you", "estimate"],
    items: [
      {
        question: "How is QuantumDataLytica priced?",
        answer: "QuantumDataLytica is pay as you go. You pay only for the compute your pipelines use.",
      },
      {
        question: "Is this estimate a quote?",
        answer:
          "No. It estimates the compute your workflows use from the numbers you choose. For your exact price, request a demo and bring these numbers with you.",
      },
      {
        question: "Which CPU and RAM should I choose?",
        answer: "The size one run of your workflow needs. If you are not sure which size fits, ask in your demo.",
      },
      {
        question: "What should I enter as the minutes?",
        answer:
          "The average time one run of a workflow takes, from start to finish. Pick the nearest value or type your own. If your workflows differ a lot, work them out one group at a time.",
      },
      {
        question: "Why does the estimate use a 30-day month?",
        answer: "So every month counts the same. A day's runs are counted 30 times, and a week's runs 30 ÷ 7 times.",
      },
    ],
  },
  alt: {
    grid: "Illustration: a 30-day month drawn as a grid of hours, with the hours your pipelines run lit.",
  },
};
