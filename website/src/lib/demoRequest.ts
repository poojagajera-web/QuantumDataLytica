// The Request a Demo form's fields and their checks, shared by the form (components/demo/
// DemoForm.tsx) and the route that receives it (app/api/request-demo/route.ts), so both judge a
// request the same way.

import { INDUSTRIES, INTERESTS, type DemoPath } from "@/content/requestDemo";

export type DemoRequest = {
  path: DemoPath;
  name: string;
  email: string;
  role: string;
  phone: string;
  company: string;
  website: string;
  industry: string;
  interests: string[];
  github: string;
  skills: string;
  background: string;
  useCase: string;
  // "YYYY-MM-DDTHH:mm" in the visitor's time, with their time zone beside it.
  when: string;
  timeZone: string;
  consent: boolean;
};

export type Field = keyof DemoRequest;
export type Errors = Partial<Record<Field, string>>;

export const EMPTY: DemoRequest = {
  path: "demo",
  name: "",
  email: "",
  role: "",
  phone: "",
  company: "",
  website: "",
  industry: "",
  interests: [],
  github: "",
  skills: "",
  background: "",
  useCase: "",
  when: "",
  timeZone: "",
  consent: false,
};

// Longest accepted answer per text field.
export const MAX: Partial<Record<Field, number>> = {
  name: 120,
  email: 160,
  role: 120,
  phone: 40,
  company: 160,
  website: 200,
  github: 200,
  skills: 300,
  background: 2000,
  useCase: 2000,
  timeZone: 80,
};

// The fields only one path asks for: on the other path they are neither shown, judged nor sent on.
const ONLY: Partial<Record<Field, DemoPath>> = { interests: "demo", when: "demo", github: "developer", skills: "developer", background: "developer" };

// The required fields, in the order the form shows them.
export const REQUIRED: Field[] = ["name", "email", "company", "useCase", "consent"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{7,}$/;
const WHEN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const URL_LIKE = /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i;

/** The problems with a request, by field (empty when it can be sent). */
export function check(r: DemoRequest): Errors {
  const e: Errors = {};
  const asked = (f: Field) => !ONLY[f] || ONLY[f] === r.path;
  if (!r.name.trim()) e.name = "Enter your full name.";
  if (!r.email.trim()) e.email = "Enter your work email.";
  else if (!EMAIL.test(r.email.trim())) e.email = "Enter an email address like name@company.com.";
  if (r.phone.trim() && !PHONE.test(r.phone.trim())) e.phone = "Enter a phone number with digits only, spaces, + or brackets.";
  if (!r.company.trim()) e.company = "Enter your company name.";
  if (r.website.trim() && !URL_LIKE.test(r.website.trim())) e.website = "Enter a web address like company.com.";
  if (asked("github") && r.github.trim() && !URL_LIKE.test(r.github.trim())) e.github = "Enter a link like github.com/your-name.";
  if (!r.useCase.trim()) e.useCase = r.path === "developer" ? "Tell us what you would like to build." : "Describe the process you want to improve.";
  if (asked("when") && r.when && !WHEN.test(r.when)) e.when = "Choose a date and time.";
  if (!r.consent) e.consent = "Tick the box so the team can contact you.";
  for (const [k, max] of Object.entries(MAX) as [Field, number][]) {
    const v = r[k];
    if (asked(k) && typeof v === "string" && v.length > max && !e[k]) e[k] = `Keep this under ${max} characters.`;
  }
  return e;
}

/** A request as received: unknown input narrowed to the form's shape, or null. */
export function parse(input: unknown): DemoRequest | null {
  if (!input || typeof input !== "object") return null;
  const o = input as Record<string, unknown>;
  const str = (k: Field) => (typeof o[k] === "string" ? (o[k] as string).trim() : "");
  const path: DemoPath = o.path === "developer" ? "developer" : "demo";
  const industry = str("industry");
  const interests = Array.isArray(o.interests) ? o.interests.filter((i): i is string => typeof i === "string" && (INTERESTS as readonly string[]).includes(i)) : [];
  return {
    path,
    name: str("name"),
    email: str("email"),
    role: str("role"),
    phone: str("phone"),
    company: str("company"),
    website: str("website"),
    industry: (INDUSTRIES as readonly string[]).includes(industry) ? industry : "",
    interests: path === "demo" ? interests : [],
    github: path === "developer" ? str("github") : "",
    skills: path === "developer" ? str("skills") : "",
    background: path === "developer" ? str("background") : "",
    useCase: str("useCase"),
    when: path === "demo" ? str("when") : "",
    timeZone: str("timeZone"),
    consent: o.consent === true,
  };
}
