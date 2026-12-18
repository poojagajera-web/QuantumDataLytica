"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "@/components/ui/SiteLink";
import { Icon } from "@/components/ui/Icon";
import { contact } from "@/content/contact";
import { checkContact, CONTACT_EMPTY, CONTACT_FIELDS, CONTACT_MAX, type ContactErrors, type ContactField, type ContactRequest } from "@/lib/contactRequest";
import { SITE } from "@/lib/site";
import s from "./ContactForm.module.scss";

// "Get in touch with us!" and the form, on a light stage. The form is a mail window addressed to
// the team: the old page's five fields as the lines of a message, a hairline under each that
// turns blue while it is being written. Beside it, a paper plane waits at the start of a dotted
// path to the QuantumDataLytica mark; the path lights up as the fields are filled in, and when the
// team has the message the plane flies along it. "Sent" is shown only once the server has accepted
// the message (app/api/contact/route.ts); if it could not be sent, everything typed stays and the
// same message can go by email instead. A second press while one is on its way does nothing.

type Status = "idle" | "sending" | "sent" | "error";

const LABELS: Record<ContactField, string> = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  phone: "Phone number",
  message: "Message",
};

const INPUTS: Record<Exclude<ContactField, "message">, { type?: string; autoComplete: string; inputMode?: "email" | "tel"; placeholder?: string }> = {
  firstName: { autoComplete: "given-name" },
  lastName: { autoComplete: "family-name" },
  email: { type: "email", autoComplete: "email", inputMode: "email", placeholder: "name@company.com" },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "+1 (000) 000-0000" },
};

/** The same message, written out for an email. */
function asEmail(v: ContactRequest) {
  const name = `${v.firstName} ${v.lastName}`.trim();
  const lines = [`${LABELS.firstName}: ${v.firstName}`, `${LABELS.lastName}: ${v.lastName}`, `${LABELS.email}: ${v.email}`, `${LABELS.phone}: ${v.phone}`, "", v.message];
  return `mailto:${SITE.email}?subject=${encodeURIComponent(`Contact: ${name || "a message from the website"}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

// The plane's path, from the visitor (bottom left) to the mark (top right).
const ROUTE = "M58 214 C 150 238 196 156 262 146 S 396 128 452 74";

/** The paper plane, its dotted path and the mark it flies to. */
function Flight({ done, sent }: { done: number; sent: boolean }) {
  const fly = useRef<SVGAnimateMotionElement>(null);
  useEffect(() => {
    if (!sent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    fly.current?.beginElement();
  }, [sent]);
  return (
    <div className={s.flight} data-sent={sent ? "" : undefined}>
      <svg
        viewBox="0 0 520 280"
        role="img"
        aria-label="Illustration: a paper plane at the start of a dotted path that leads to the QuantumDataLytica mark. The path lights up as the form is filled in, and the plane flies to the mark when the message is sent."
      >
        <defs>
          <linearGradient id="contact-lit" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#7aa2ff" />
            <stop offset="1" stopColor="#2f5bff" />
          </linearGradient>
        </defs>
        <path className={s.trail} d={ROUTE} />
        <path className={s.lit} d={ROUTE} pathLength={100} stroke="url(#contact-lit)" style={{ strokeDashoffset: sent ? 0 : 100 - (done / CONTACT_FIELDS.length) * 100 }} />
        <circle className={s.start} cx="58" cy="214" r="5" />
        <text className={s.tag} x="58" y="250" textAnchor="middle">
          You
        </text>

        <g className={s.inbox} transform="translate(470 62)">
          <circle className={s.inboxRing} r="44" />
          <circle className={s.inboxDisc} r="34" />
          <image href="/brand/mark.svg" x="-21" y="-12.25" width="42" height="24.5" />
        </g>
        <text className={s.tag} x="470" y="134" textAnchor="middle">
          QuantumDataLytica
        </text>

        <g className={s.plane}>
          {/* At rest at the start of the path, pointing along it; the flight runs on top. */}
          <animateMotion dur="0.01s" fill="freeze" keyPoints="0;0" keyTimes="0;1" calcMode="linear" rotate="auto" path={ROUTE} />
          <animateMotion ref={fly} begin="indefinite" dur="1.5s" fill="freeze" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.5 0 0.2 1" rotate="auto" path={ROUTE} />
          <g className={s.planeBody}>
            <path d="M-17 -13 19 0-17 13-10 0Z" />
            <path className={s.planeFold} d="M-10 0H19M-10 0l-4 9" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function ContactForm() {
  const { touch, form, thanks } = contact;
  const [v, setV] = useState<ContactRequest>(CONTACT_EMPTY);
  const [tried, setTried] = useState(false);
  const [blurred, setBlurred] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const sending = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const thanksTitle = useRef<HTMLHeadingElement>(null);
  const win = useRef<HTMLDivElement>(null);
  // The window keeps its height when the thanks replace the form, so the page does not jump.
  const [held, setHeld] = useState<number>();

  useEffect(() => {
    if (status === "sent") thanksTitle.current?.focus({ preventScroll: true });
  }, [status]);

  const errors: ContactErrors = useMemo(() => checkContact(v), [v]);
  const done = CONTACT_FIELDS.filter((f) => !errors[f]).length;
  const shown = (f: ContactField) => (tried || blurred[f] ? errors[f] : undefined);

  const set = (f: ContactField, value: string) => {
    setV((old) => ({ ...old, [f]: value }));
    if (status === "error") setStatus("idle");
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    setTried(true);
    const first = CONTACT_FIELDS.find((f) => errors[f]);
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...v, fax: trap.current?.value ?? "" }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setHeld(win.current?.offsetHeight);
        setStatus("sent");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", form_id: form.id, lead_type: "contact" });
      } else {
        setFailure(data.error ?? "not-delivered");
        setStatus("error");
      }
    } catch {
      setFailure("network");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  const problems = tried ? CONTACT_FIELDS.filter((f) => errors[f]).length : 0;
  const pill = status === "sent" ? "Sent" : status === "sending" ? "Sending" : status === "error" ? "Not sent" : done === CONTACT_FIELDS.length ? "Ready to send" : "Draft";

  /** One line of the message: its label, its control and its error. */
  const line = (f: ContactField) => {
    const err = shown(f);
    const errId = err ? `contact-${f}-error` : undefined;
    const common = {
      id: `contact-${f}`,
      name: f,
      value: v[f],
      maxLength: CONTACT_MAX[f],
      "aria-required": true as const,
      "aria-invalid": err ? (true as const) : undefined,
      "aria-describedby": errId,
      onBlur: () => {
        if (v[f].trim()) setBlurred((b) => (b[f] ? b : { ...b, [f]: true }));
      },
    };
    return (
      <div className={s.line} data-area={f === "message" ? "" : undefined} data-invalid={err ? "" : undefined} data-filled={v[f].trim() ? "" : undefined}>
        <label htmlFor={common.id} className={s.lineLabel}>
          {LABELS[f]}
          <span className={s.req} aria-hidden="true">
            *
          </span>
        </label>
        {f === "message" ? (
          <textarea className={`${s.input} ${s.area}`} rows={6} placeholder="Write your message…" onChange={(e) => set(f, e.target.value)} {...common} />
        ) : (
          <input className={s.input} {...INPUTS[f]} onChange={(e) => set(f, e.target.value)} {...common} />
        )}
        {err && (
          <p id={errId} className={s.error}>
            <Icon name="x" strokeWidth={2.2} />
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <section className={s.touch} data-header="dark" aria-labelledby="touch-title">
      <div className="container">
        <div className={s.stage} data-header="light">
          <span className={s.stageDots} aria-hidden="true" />
          <div className={s.grid}>
            <div className={s.side}>
              <h2 id="touch-title" className={s.title}>
                <span>{touch.title[0]}</span> <em>{touch.title[1]}</em>
              </h2>
              <p className={s.sub}>{touch.sub}</p>
              <p className={s.body}>{touch.body}</p>
              <p className={s.demo}>
                {touch.demo.before}
                <Link href={touch.demo.href} data-cta={touch.demo.label} data-cta-location="contact-touch">
                  {touch.demo.label}
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </p>
              <Flight done={done} sent={status === "sent"} />
            </div>

            <div ref={win} id={form.id} className={s.window} data-state={status} style={held ? { minHeight: held } : undefined}>
              <div className={s.bar}>
                <span className={s.lights} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <b className={s.barTitle}>{form.title}</b>
                <span className={s.pill} data-ready={done === CONTACT_FIELDS.length ? "" : undefined} aria-hidden="true">
                  {pill}
                </span>
              </div>

              {status === "sent" ? (
                <div className={s.thanks}>
                  <span className={s.thanksMark} aria-hidden="true">
                    <svg viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="32" r="29" />
                      <path d="M20 33.5l8 8L45 24" />
                    </svg>
                  </span>
                  <h3 ref={thanksTitle} tabIndex={-1}>
                    {thanks.title}
                  </h3>
                  <p>{thanks.body}</p>
                  <Link href={thanks.link.href} className={s.thanksLink} data-cta={thanks.link.label} data-cta-location="contact-thanks">
                    {thanks.link.label}
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              ) : (
                <form className={s.form} noValidate onSubmit={submit} aria-label="Contact form">
                  <p className={s.note}>
                    All fields are required <span aria-hidden="true">*</span>
                  </p>
                  <div className={s.to}>
                    <span className={s.lineLabel}>To</span>
                    <span className={s.toChip}>
                      <img src="/brand/mark.svg" alt="" width={30} height={18} />
                      <b>{form.to}</b>
                      <small>{SITE.email}</small>
                    </span>
                  </div>
                  <div className={s.pair}>
                    {line("firstName")}
                    {line("lastName")}
                  </div>
                  {line("email")}
                  {line("phone")}
                  {line("message")}

                  {/* Left empty by people; bots that fill every field are turned away. */}
                  <div className={s.trap} aria-hidden="true">
                    <label>
                      Fax
                      <input ref={trap} name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </label>
                  </div>

                  {status === "error" && (
                    <div className={s.failure} role="alert">
                      <b>Your message was not sent.</b>
                      <p>
                        {failure === "network" ? "The connection dropped before it reached us." : "It could not be delivered just now."} Everything you wrote is still here: try
                        again, or send the same message by email.
                      </p>
                      <a href={asEmail(v)} className={s.failureLink}>
                        Email my message
                      </a>
                    </div>
                  )}

                  <div className={s.foot}>
                    <p className={s.status} role="status" aria-live="polite">
                      {status === "sending" ? "Sending your message…" : problems ? `Please check ${problems === 1 ? "1 field" : `${problems} fields`} above.` : ""}
                    </p>
                    <button type="submit" className={s.submit} disabled={status === "sending"} aria-disabled={status === "sending" || undefined}>
                      <span>{status === "sending" ? "Sending…" : status === "error" ? "Try again" : form.submit}</span>
                      <span className={s.submitIcon} aria-hidden="true">
                        {status === "sending" ? (
                          <i className={s.spinner} />
                        ) : (
                          <svg viewBox="0 0 16 16" fill="none">
                            <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
