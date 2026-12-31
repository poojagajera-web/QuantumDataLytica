// The closes of the Solutions hub and the six industry pages, by the address's last part
// ("solutions" is the hub). Kept apart from solutions.ts so the site-wide Cta, which runs in the
// browser, stays small. Each page has its own words since 2026-12-31: the documents gave all
// seven the same close ("Map one useful data job", now the hub's).
type Close = { eyebrow: string; line1: string; line2: string; body: string };

const close = (line1: string, line2: string, body: string): Close => ({ eyebrow: "Get started", line1, line2, body });

export const SOLUTION_CTA: Record<string, Close> = {
  solutions: close("Map one", "useful data job.", "Bring one report your team builds by hand. In a 30-minute demo we go through how it could run by itself."),
  hospitality: close("Bring one", "hotel report.", "Show us a report your team rebuilds every morning. In a 30-minute demo we go through how it could run for every property."),
  healthcare: close("Start with one", "study or clinic.", "Tell us which data you collect and who checks it. In a 30-minute demo we go through how it could arrive ready for them."),
  retail: close("Bring one", "stock question.", "Tell us where your sales and stock data sits. In a 30-minute demo we go through one report for every store and your online shop."),
  "financial-services": close("Show us one", "review pack.", "Tell us which files your analysts put together by hand. In a 30-minute demo we go through how the pack could be ready before they start."),
  education: close("Pick one", "weekly report.", "Tell us which lists it comes from and who reads it. The demo takes 30 minutes; please use made-up names, not student records."),
  manufacturing: close("Start with one", "production report.", "Tell us which sites send what. In a 30-minute demo we go through how their numbers could land in one report."),
};
