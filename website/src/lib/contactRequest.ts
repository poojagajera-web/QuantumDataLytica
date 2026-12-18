// The Contact Us form's fields and their checks, shared by the form (components/contact/
// ContactForm.tsx) and the route that receives it (app/api/contact/route.ts), so both judge a
// message the same way. Every field is required, as on the old page's form.

export type ContactRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactField = keyof ContactRequest;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_EMPTY: ContactRequest = { firstName: "", lastName: "", email: "", phone: "", message: "" };

// The fields in the order the form shows them.
export const CONTACT_FIELDS: ContactField[] = ["firstName", "lastName", "email", "phone", "message"];

// Longest accepted answer per field.
export const CONTACT_MAX: Record<ContactField, number> = { firstName: 80, lastName: 80, email: 160, phone: 40, message: 3000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{7,}$/;

/** The problems with a message, by field (empty when it can be sent). */
export function checkContact(r: ContactRequest): ContactErrors {
  const e: ContactErrors = {};
  if (!r.firstName.trim()) e.firstName = "Enter your first name.";
  if (!r.lastName.trim()) e.lastName = "Enter your last name.";
  if (!r.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL.test(r.email.trim())) e.email = "Enter an email address like name@company.com.";
  if (!r.phone.trim()) e.phone = "Enter your phone number.";
  else if (!PHONE.test(r.phone.trim())) e.phone = "Enter a phone number with digits only, spaces, + or brackets.";
  if (!r.message.trim()) e.message = "Write your message.";
  for (const k of CONTACT_FIELDS) {
    if (r[k].length > CONTACT_MAX[k] && !e[k]) e[k] = `Keep this under ${CONTACT_MAX[k]} characters.`;
  }
  return e;
}

/** A message as received: unknown input narrowed to the form's shape, or null. */
export function parseContact(input: unknown): ContactRequest | null {
  if (!input || typeof input !== "object") return null;
  const o = input as Record<string, unknown>;
  const str = (k: ContactField) => (typeof o[k] === "string" ? (o[k] as string).trim() : "");
  return { firstName: str("firstName"), lastName: str("lastName"), email: str("email"), phone: str("phone"), message: str("message") };
}
