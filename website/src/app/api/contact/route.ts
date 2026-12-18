import { NextResponse } from "next/server";
import { checkContact, parseContact } from "@/lib/contactRequest";

// Receives the Contact Us form (components/contact/ContactForm.tsx). Like the Request a Demo form,
// the page may only say a message was sent once it has really been accepted, so this passes each
// message on to the team's inbox or CRM and answers "ok" only when that destination has taken it.
//
// The destination is not chosen yet. CONTACT_WEBHOOK_URL (a URL that accepts a JSON POST) is used
// if set; otherwise the Request a Demo form's DEMO_REQUEST_WEBHOOK_URL, each message marked
// form: "contact". With neither set, every message is refused with 503 and the form offers to send
// it by email instead.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  // The hidden field only bots fill in: accept quietly, pass nothing on.
  if (body && typeof body === "object" && (body as Record<string, unknown>).fax) {
    return NextResponse.json({ ok: true });
  }

  const msg = parseContact(body);
  if (!msg) return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  const errors = checkContact(msg);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const hook = process.env.CONTACT_WEBHOOK_URL || process.env.DEMO_REQUEST_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not-connected" }, { status: 503 });

  try {
    const sent = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...msg, form: "contact", page: "/contact-us/", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) return NextResponse.json({ ok: false, error: "not-delivered" }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "not-delivered" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
