// The Price Calculator (/price-calculator/, Resources menu; user, 2026-12-11). The old site has
// no pricing page or rates, so the calculator works out usage only. Since the user removed the
// workflow and run counts (2026-12-11: "remove workflows and runs per workflows"; "give me price
// result that depends on ram, cpu, minutes"), it prices one run: the CPU time and RAM time a run
// takes on the chosen machine size, times the rates. The words are drafts, except the two
// pricing lines taken from the platform page (content/platform.ts).

// The prices, in US dollars, per vCPU-minute and per GB of RAM a minute. Left null until the
// user gives the real rates: with null, the calculator shows no dollar figure and asks for the
// exact price instead. Never fill these in from a guess or a screenshot.
export const RATES: { perVcpuMinute: number | null; perGbMinute: number | null } = {
  perVcpuMinute: null,
  perGbMinute: null,
};

export const priceCalculator = {
  meta: {
    title: "Price Calculator: Estimate Your Pipeline Compute | QuantumDataLytica",
    description:
      "Estimate the compute one run of your data pipeline uses, from the CPU, RAM and minutes it takes. QuantumDataLytica is pay as you go: you pay only for the compute your pipelines use.",
  },
  hero: {
    eyebrow: "Price Calculator",
    title: ["Estimate the compute", "your pipelines use"],
    intro:
      "Choose the CPU, RAM and minutes one run of your workflow takes. The calculator works out the compute that run uses: what you pay for.",
    basis: "For one run of a workflow.",
  },
  calc: {
    label: "Your run",
    // The machine size and the minutes. The sizes are drafts until the user gives the real ones.
    cpu: { label: "CPU", hint: "vCPU per run", unit: "vCPU", options: [0.5, 1, 2, 4, 8], initial: 1 },
    ram: { label: "RAM", hint: "Memory per run", unit: "GB", options: [1, 2, 4, 8, 16], initial: 2 },
    minutes: { label: "Minutes", hint: "One run, start to finish", unit: "min", options: [1, 2, 5, 15, 30, 60], initial: 2 },
    results: {
      time: "Run time",
      share: "of an hour",
      cpu: "CPU time",
      ram: "RAM time",
      run: "One run",
    },
    // The dial: one hour round a ring, a mark a minute, lit clockwise for the run's minutes.
    clock: {
      caption: "On the clock",
      legend: "The ring is one hour, a mark a minute. The lit part is how long one run takes.",
      over: "Over an hour: the amber ring is the time past the first hour.",
      marks: ["60", "15", "30", "45"],
    },
    price: {
      label: "Estimated price per run",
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
        title: "CPU time",
        terms: ["Minutes per run", "vCPU"],
        body: "How long one run takes, times the vCPU it runs on: vCPU-minutes.",
      },
      {
        title: "RAM time",
        terms: ["Minutes per run", "GB of RAM"],
        body: "The same minutes, times the memory the run uses: GB-minutes.",
      },
      {
        title: "Price per run",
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
          "No. It estimates the compute one run uses from the numbers you choose. For your exact price, request a demo and bring these numbers with you.",
      },
      {
        question: "Which CPU and RAM should I choose?",
        answer: "The size one run of your workflow needs. If you are not sure which size fits, ask in your demo.",
      },
      {
        question: "What should I enter as the minutes?",
        answer:
          "The average time one run of a workflow takes, from start to finish. Pick the nearest value or type your own. If your workflows differ a lot, work them out one at a time.",
      },
      {
        question: "How do I estimate a month?",
        answer: "Multiply the figures for one run by the number of times your workflows run in a month.",
      },
    ],
  },
  alt: {
    clock: "Illustration: one run drawn on an hour clock, a mark a minute, lit clockwise for the minutes it takes.",
  },
};
