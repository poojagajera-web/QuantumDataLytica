// The Marketplace page (/marketplace/): the old site's page (quantumdatalytica.com/marketplace/, read
// 2026-12-07) rebuilt in the new design. Its title, lead, "Browse by category", categories and
// machines are the old page's own (machines: content/catalog.ts). The search hint, the map's
// note, the quick view's labels and the closing band are new wording: drafts for the user to approve.

export const marketPage = {
  meta: {
    title: "Marketplace: Discover & Share Quantum Machines | QuantumDataLytica",
    // The old page's own description.
    description:
      "Browse and access a wide range of pre-built Quantum Machines. Enhance your data automation with reusable, scalable solutions from the QuantumDataLytica community.",
  },
  hero: {
    crumb: "Marketplace",
    title: "Explore the",
    em: "marketplace.",
    lead: "Discover a variety of tools and services tailored to enhance your business operations. From property management systems to advanced analytics, explore solutions that empower you to make smarter decisions and achieve better outcomes.",
    search: "Search machines, like Booking.com, Slack or PostgreSQL",
    searchLabel: "Search the marketplace",
    seeAll: (n: number) => `See all ${n} ${n === 1 ? "result" : "results"}`,
    noMatch: "No machine matches that yet",
    browse: "Browse",
    stats: { machines: "machines", categories: "categories", free: "free to use", publishers: "publishers" },
    map: {
      title: "Marketplace map",
      label: "The marketplace's categories as tiles, larger for those that hold more machines. Choose one to browse it.",
      note: "Larger tiles hold more machines",
      action: "Choose a tile to browse it",
    },
  },
  catalog: {
    title: "Browse by category",
    all: "All",
    search: "Search the catalog",
    sort: { label: "Order", order: "Marketplace order", az: "A–Z" },
    showing: (shown: number, total: number) => `Showing ${shown} of ${total}`,
    summary: (n: number, cat: string | null, q: string) =>
      `${n} ${n === 1 ? "machine" : "machines"}${cat ? ` in ${cat}` : ""}${q ? ` for “${q}”` : ""}`,
    more: "Show more machines",
    clear: "Clear filters",
    empty: { title: "Nothing matches yet.", line: "Try another word or category, or build the machine you need." },
    view: "View machine",
    free: "Free",
    build: { title: "Need a machine that isn’t here?", line: "Build it in Python with the Quantum CLI.", link: "Build your own" },
  },
  drawer: {
    close: "Close",
    about: "About this machine",
    facts: { category: "Category", publisher: "Publisher", price: "Price" },
    more: (cat: string) => `More in ${cat}`,
    primary: { label: "Use it in a workflow", href: "/request-demo/" },
    second: { label: "Build your own", href: "/developer/" },
  },
  build: {
    eyebrow: "For developers",
    // Two lines: the first, then the second with its accent.
    title: ["Can’t find the machine", "you need?"],
    em: "Build it.",
    // The old site's top bar ("Quantum-CLI: A powerful CLI to build, run, and test Quantum
    // Machines.") and the Developer Hub's review and publishing steps.
    lead: "Quantum-CLI is a powerful CLI to build, run, and test Quantum Machines. Write yours in Python, submit it for review, and it joins the marketplace.",
    // The Developer Hub's "Publishing to the Marketplace" (content/developer.ts review.published).
    listTitle: "Once approved, your machine becomes",
    list: ["Discoverable by clients and workflow engineers", "Usable in Quantum Workflows", "Monetizable through the Marketplace"],
    primary: { label: "Read the developer guide", href: "/developer/" },
  },
};
