// Security page, its own sections (user, 2026-12-11: "add one section that is your all data not
// store in quantundatalytica"). Draft copy on the user's own statement that QuantumDataLytica does
// not store customer data; approve before launch. The page's SEO sections stay in features.ts.

export const dataStays = {
  title: ["Your data is not stored", "in QuantumDataLytica."] as const,
  body: [
    "Your data stays in your own systems. Each run reads it from the source you connect, prepares it in the workflow and delivers the result to the destination you choose. QuantumDataLytica does not keep a copy, and encryption in transit protects the data on the way. See [data integration](/platform/data-integration/) for how sources and destinations connect.",
  ] as const,
  label:
    "Illustration: your data stays in your own systems. A workflow in QuantumDataLytica reads bookings from your source system, prepares them and delivers revenue by region to your finance dashboard, encrypted in transit. QuantumDataLytica's storage holds none of your data.",
};
