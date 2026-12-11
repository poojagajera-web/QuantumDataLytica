import { NextResponse } from "next/server";
import { check, parse } from "@/lib/demoRequest";

// Receives the Request a Demo form (components/demo/DemoForm.tsx). The page may only thank the
// visitor once a request has really been accepted (SEO/01 Core/02 Request a Demo/03 Developer
// Handoff.md), so this passes each request on to the team's inbox or CRM and answers "ok" only
// when that destination has taken it.
//
// The destination is not chosen yet. Until DEMO_REQUEST_WEBHOOK_URL is set (a URL that accepts a
// JSON POST: a CRM's or an email service's webhook), every request is refused with 503 and the
// form offers to send the same details by email instead.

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

  const req = parse(body);
  if (!req) return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  const errors = check(req);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "invalid", errors }, { status: 422 });

  const hook = process.env.DEMO_REQUEST_WEBHOOK_URL;
  if (!hook) return NextResponse.json({ ok: false, error: "not-connected" }, { status: 503 });

  try {
    const sent = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...req, page: "/request-demo/", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) return NextResponse.json({ ok: false, error: "not-delivered" }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: "not-delivered" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
