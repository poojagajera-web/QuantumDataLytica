// Contact Us: the old site's /contact-us/ (read 2026-12-18), its words and its form, rebuilt as a
// page of its own. Draft until the user signs off.
// Edits from the old page, each flagged to the user:
// - "QuantumDatalytica" spelled as the brand is now spelled (QuantumDataLytica); a closing period
//   added to the intro.
// - Headings set in sentence case, as on the other rebuilt pages; "Let’s Connect and Collaborate
//   Transforming Ideas into Data-Driven Success." reads "Let’s connect and collaborate, transforming
//   ideas into data-driven success."
// - The form's labels "Email ID" and "Phone No." read "Email" and "Phone number" (US usage).
// The meta title and description are the old page's, word for word.
// Cut on 2026-12-31 (user: no repeats, easy to use): the line over the title, "Let’s connect…" said
// twice more and "Reach out to build…"; the page says once how to reach the team. New, drafts: the
// intro (from the page's own description) and the form's title and line.

export const contact = {
  meta: {
    title: "Contact QuantumDataLytica – Expert Support for No-Code Data Automation",
    description:
      "Have questions about no-code data automation? Contact QuantumDataLytica for personalized support. Call +1 (512) 733-3085 or email info@quantumdatalytica.com",
  },
  hero: {
    title: ["Contact", "Us"] as const,
    intro: "Have a question about no-code data automation? Call us, email us or send a message below. We’re here to help.",
  },
  // The old page's three ways to reach the team, in its order and under its headings.
  channels: {
    call: { title: "Call Us", action: "Call now" },
    email: { title: "Email", action: "Send an email" },
    visit: { title: "Location", action: "Get directions" },
  },
  touch: {
    title: ["Send us", "a message."] as const,
    body: "Tell us what you need and how to reach you.",
    demo: { before: "Want to see the platform first? ", label: "Request a demo", href: "/request-demo/" },
  },
  form: {
    id: "contact-form",
    title: "New message",
    to: "QuantumDataLytica team",
    submit: "Send Message",
  },
  thanks: {
    title: "Message sent.",
    body: "Thank you for getting in touch. Your message has reached the QuantumDataLytica team.",
    link: { label: "Explore the platform", href: "/platform/" },
  },
} as const;
