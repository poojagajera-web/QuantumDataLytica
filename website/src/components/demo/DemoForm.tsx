"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "@/components/ui/SiteLink";
import { Icon } from "@/components/ui/Icon";
import { demo, INDUSTRIES, INTERESTS, PATHS, type DemoPath } from "@/content/requestDemo";
import { check, EMPTY, MAX, REQUIRED, type DemoRequest, type Errors, type Field } from "@/lib/demoRequest";
import { SITE } from "@/lib/site";
import s from "./DemoForm.module.scss";

// "Tell us where to begin" and the form, on a bright stage of their own against the dark page:
// the form is a white card with a light running round its edge, and beside it a dark brief of the
// request fills in as it is typed. It asks first for the five answers it needs; the optional ones
// fold out (2026-12-31). The thanks appear only once the server has accepted the request (app/api/
// request-demo/route.ts); if it could not be sent, everything typed stays and the same details
// can go by email instead. A second press while one is on its way does nothing.

// The order the fields appear in, for moving to the first one to fix.
const ORDER: Field[] = ["name", "email", "company", "useCase", "role", "phone", "website", "industry", "github", "skills", "background", "when", "consent"];

type Status = "idle" | "sending" | "sent" | "error";

const LABELS: Partial<Record<Field, string>> = {
  name: "Full Name",
  email: "Work Email",
  role: "Job Title / Role",
  phone: "Phone Number",
  company: "Company Name",
  website: "Company Website",
  industry: "Industry",
  github: "GitHub / Portfolio Link",
  skills: "Skills / Technologies",
  background: "Tell us about your development background",
  useCase: "Describe your use case or goals",
  when: "Preferred Date/Time for Demo",
};

/** "2026-12-14T10:30" in the visitor's own words for dates. */
function readable(when: string) {
  const d = new Date(when);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

/** The same request, written out for an email. */
function asEmail(v: DemoRequest, tz: string) {
  const path = PATHS.find((p) => p.value === v.path)?.label ?? "";
  const lines = [
    `I am contacting you to: ${path}`,
    "",
    `${LABELS.name}: ${v.name}`,
    `${LABELS.email}: ${v.email}`,
    v.role && `${LABELS.role}: ${v.role}`,
    v.phone && `${LABELS.phone}: ${v.phone}`,
    `${LABELS.company}: ${v.company}`,
    v.website && `${LABELS.website}: ${v.website}`,
    v.industry && `${LABELS.industry}: ${v.industry}`,
    v.path === "demo" && v.interests.length ? `Interested in: ${v.interests.join(", ")}` : "",
    v.path === "developer" && v.github ? `${LABELS.github}: ${v.github}` : "",
    v.path === "developer" && v.skills ? `${LABELS.skills}: ${v.skills}` : "",
    v.path === "developer" && v.background ? `\n${LABELS.background}:\n${v.background}` : "",
    `\n${LABELS.useCase}:\n${v.useCase}`,
    v.path === "demo" && v.when ? `\n${LABELS.when}: ${readable(v.when)}${tz ? ` (${tz})` : ""}` : "",
  ].filter(Boolean);
  const subject = `Request a demo: ${v.company || v.name}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

type Bind = {
  id: string;
  value: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onBlur: () => void;
};

/** A labelled control with its hint and its error, wired for screen readers. */
function Control({
  label,
  bind,
  required,
  hint,
  wide,
  count,
  children,
}: {
  label: string;
  bind: Bind;
  required?: boolean;
  hint?: ReactNode;
  wide?: boolean;
  count?: number;
  children: (aria: { id: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true }) => ReactNode;
}) {
  const hintId = hint ? `${bind.id}-hint` : undefined;
  const errId = bind.error ? `${bind.id}-error` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={s.control} data-wide={wide ? "" : undefined} data-invalid={bind.error ? "" : undefined}>
      <label htmlFor={bind.id} className={s.label}>
        {label}
        {required && (
          <span className={s.req} aria-hidden="true">
            *
          </span>
        )}
        {count !== undefined && (
          <span className={s.count} aria-hidden="true">
            {bind.value.length} / {count}
          </span>
        )}
      </label>
      {children({ id: bind.id, "aria-invalid": bind.error ? true : undefined, "aria-describedby": describedBy, "aria-required": required || undefined })}
      {hint && (
        <p id={hintId} className={s.hint}>
          {hint}
        </p>
      )}
      {bind.error && (
        <p id={errId} className={s.error}>
          <Icon name="x" strokeWidth={2.2} />
          {bind.error}
        </p>
      )}
    </div>
  );
}

function PathIcon({ path }: { path: DemoPath }) {
  return path === "demo" ? (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3" y="12" width="8" height="8" rx="2.2" />
      <rect x="21" y="5" width="8" height="8" rx="2.2" />
      <rect x="21" y="19" width="8" height="8" rx="2.2" />
      <path d="M11 16h4.5c1.4 0 2.5-1.1 2.5-2.5V11.5c0-1.4 1.1-2.5 2.5-2.5H21M15.5 16c1.4 0 2.5 1.1 2.5 2.5v2c0 1.4 1.1 2.5 2.5 2.5H21" />
    </svg>
  ) : (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M11 9 4 16l7 7M21 9l7 7-7 7M18.5 6l-5 20" />
    </svg>
  );
}

/** The brief beside the form: what has been entered so far, as the team will read it. */
function Brief({ v, done, status, tz }: { v: DemoRequest; done: number; status: Status; tz: string }) {
  const path = PATHS.find((p) => p.value === v.path)!;
  const when = v.when ? readable(v.when) : "";
  const pill = status === "sent" ? "Received" : status === "sending" ? "Sending" : done === REQUIRED.length ? "Ready to send" : `${done} of ${REQUIRED.length} required`;
  return (
    <div className={s.brief} data-ready={done === REQUIRED.length ? "" : undefined} data-sent={status === "sent" ? "" : undefined} aria-hidden="true">
      <div className={s.briefHead}>
        <span className={s.briefMark}>
          <PathIcon path={v.path} />
        </span>
        <div>
          <small>Your demo brief</small>
          <b>{path.label}</b>
        </div>
        <span className={s.briefPill}>{pill}</span>
      </div>
      <span className={s.briefBar}>
        <i style={{ transform: `scaleX(${done / REQUIRED.length})` }} />
      </span>
      <dl className={s.briefRows}>
        <div data-empty={!v.name ? "" : undefined}>
          <dt>Who</dt>
          <dd>
            {v.name || "Your name"}
            {v.role && <small>{v.role}</small>}
          </dd>
        </div>
        <div data-empty={!v.company ? "" : undefined}>
          <dt>Company</dt>
          <dd>
            {v.company || "Your company"}
            {v.industry && <small>{v.industry}</small>}
          </dd>
        </div>
        {v.path === "demo" ? (
          <div data-empty={!v.interests.length ? "" : undefined}>
            <dt>Interests</dt>
            <dd>
              {v.interests.length ? (
                <span className={s.briefChips}>
                  {v.interests.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </span>
              ) : (
                "What you would like to see"
              )}
            </dd>
          </div>
        ) : (
          <div data-empty={!v.skills ? "" : undefined}>
            <dt>Skills</dt>
            <dd>{v.skills || "Your skills and technologies"}</dd>
          </div>
        )}
        <div data-empty={!v.useCase ? "" : undefined}>
          <dt>{v.path === "demo" ? "Use case" : "Goals"}</dt>
          <dd className={s.briefQuote}>{v.useCase || (v.path === "demo" ? "One process you want to improve" : "What you would like to build")}</dd>
        </div>
        {v.path === "demo" && (
          <div data-empty={!when ? "" : undefined}>
            <dt>When</dt>
            <dd>
              {when || "A time that suits you"}
              {when && tz && <small>{tz}</small>}
            </dd>
          </div>
        )}
      </dl>
      <div className={s.briefFoot}>
        <Icon name="clock" />
        30-minute demo
      </div>
    </div>
  );
}

export function DemoForm() {
  const { begin, form, thanks } = demo;
  const [v, setV] = useState<DemoRequest>(EMPTY);
  const [tried, setTried] = useState(false);
  const [blurred, setBlurred] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const [tz, setTz] = useState("");
  const [min, setMin] = useState<string>();
  const [more, setMore] = useState(false);
  const sending = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const thanksTitle = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // The visitor's time zone and the earliest time to offer, known only in the browser.
  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    const now = new Date(Date.now() + 60 * 60 * 1000);
    const pad = (n: number) => String(n).padStart(2, "0");
    setMin(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:00`);
  }, []);

  useEffect(() => {
    if (status === "sent") thanksTitle.current?.focus({ preventScroll: true });
  }, [status]);

  const errors: Errors = useMemo(() => check(v), [v]);
  const done = REQUIRED.filter((f) => !errors[f]).length;
  const shown = (f: Field) => (tried || blurred[f] ? errors[f] : undefined);

  const set = <K extends Field>(k: K, value: DemoRequest[K]) => {
    setV((old) => ({ ...old, [k]: value }));
    if (status === "error") setStatus("idle");
  };

  const bind = (f: Field): Bind => ({
    id: `demo-${f}`,
    value: String(v[f] ?? ""),
    error: shown(f),
    onChange: (e) => set(f, e.target.value as never),
    onBlur: () => {
      if (String(v[f] ?? "").trim()) setBlurred((b) => (b[f] ? b : { ...b, [f]: true }));
    },
  });

  const input = (f: Field, extra: Record<string, unknown> = {}) => {
    const b = bind(f);
    return function renderInput(aria: object) {
      return <input className={s.input} name={f} value={b.value} onChange={b.onChange} onBlur={b.onBlur} maxLength={MAX[f]} {...aria} {...extra} />;
    };
  };

  const toggleInterest = (i: string) => set("interests", v.interests.includes(i) ? v.interests.filter((x) => x !== i) : [...v.interests, i]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sending.current) return;
    setTried(true);
    const first = ORDER.find((f) => errors[f]);
    if (first) {
      // An optional answer to fix may be folded away: open them at once, then move to it.
      if (!REQUIRED.includes(first)) flushSync(() => setMore(true));
      document.getElementById(`demo-${first}`)?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/request-demo/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...v, timeZone: tz, fax: trap.current?.value ?? "" }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus("sent");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", form_id: form.id, lead_type: v.path });
        card.current?.scrollIntoView({ block: "start", behavior: "smooth" });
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

  const problems = tried ? ORDER.filter((f) => errors[f]).length : 0;
  const isDemo = v.path === "demo";

  return (
    <section className={s.begin} data-header="dark" aria-labelledby="begin-title">
      <div className="container">
        <div className={s.frame} data-header="light">
          <span className={s.frameGrid} aria-hidden="true" />
          <span className={s.frameEdge} aria-hidden="true" />
          <div className={s.grid}>
            <div className={s.side}>
              <h2 id="begin-title" className={s.title}>
                <span>{begin.title[0]}</span> <em>{begin.title[1]}</em>
              </h2>
              <p className={s.body}>{begin.body}</p>
              <p className={s.caution}>
                <span className={s.cautionIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 3.5 4.5 6.5v5c0 4.6 3.1 8 7.5 9 4.4-1 7.5-4.4 7.5-9v-5L12 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    <path d="M9 12.2l2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  {begin.caution} {begin.pricing.before}
                  <Link href={begin.pricing.href}>{begin.pricing.label}</Link>
                  {begin.pricing.after}
                </span>
              </p>
              <Brief v={v} done={done} status={status} tz={tz} />
            </div>

            <div className={s.cardWrap}>
              <span className={s.rim} aria-hidden="true" />
              <div ref={card} id={form.id} className={s.card} data-state={status}>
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
                    <Link href={thanks.link.href} className={s.thanksLink} data-cta={thanks.link.label} data-cta-location="request-demo-thanks">
                      {thanks.link.label}
                      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </div>
                ) : (
                  <form className={s.form} noValidate onSubmit={submit} aria-labelledby="demo-form-title">
                    <header className={s.formHead}>
                      <h3 id="demo-form-title">{form.title}</h3>
                      <p>
                        <span aria-hidden="true">*</span> indicates required fields
                      </p>
                    </header>

                    <fieldset className={s.paths}>
                      <legend className={s.legend}>I am contacting you to…</legend>
                      <div className={s.pathGrid}>
                        {PATHS.map((p) => (
                          <label key={p.value} className={s.path} data-on={v.path === p.value ? "" : undefined}>
                            <input type="radio" name="path" value={p.value} checked={v.path === p.value} onChange={() => set("path", p.value)} />
                            <span className={s.pathIcon}>
                              <PathIcon path={p.value} />
                            </span>
                            <span className={s.pathText}>
                              <b>{p.label}</b>
                              <small>{p.note}</small>
                            </span>
                            <span className={s.pathTick} aria-hidden="true">
                              <Icon name="check" strokeWidth={2.4} />
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <fieldset className={s.group}>
                      <legend className={s.legend}>About you</legend>
                      <div className={s.cols}>
                        <Control label={LABELS.name!} bind={bind("name")} required>
                          {input("name", { autoComplete: "name" })}
                        </Control>
                        <Control label={LABELS.email!} bind={bind("email")} required>
                          {input("email", { type: "email", autoComplete: "email", inputMode: "email" })}
                        </Control>
                        <Control label={LABELS.company!} bind={bind("company")} required wide>
                          {input("company", { autoComplete: "organization" })}
                        </Control>
                      </div>
                    </fieldset>

                    <fieldset className={s.group}>
                      <legend className={s.legend}>{isDemo ? "Your use case" : "Your goals"}</legend>
                      <Control label={LABELS.useCase!} bind={bind("useCase")} required hint="Mention the tools involved if you know them." count={MAX.useCase} wide>
                        {(aria) => {
                          const b = bind("useCase");
                          return (
                            <textarea
                              className={`${s.input} ${s.area}`}
                              name="useCase"
                              rows={4}
                              value={b.value}
                              onChange={b.onChange}
                              onBlur={b.onBlur}
                              maxLength={MAX.useCase}
                              {...aria}
                            />
                          );
                        }}
                      </Control>
                    </fieldset>

                    {/* The optional answers, folded away until asked for. They stay in the page, so what was
                        typed is kept, and sent, when they are folded again. */}
                    <div className={s.more} data-open={more ? "" : undefined}>
                      <button type="button" className={s.moreBtn} aria-expanded={more} aria-controls="demo-more" onClick={() => setMore((o) => !o)}>
                        <span className={s.moreIcon} aria-hidden="true" />
                        <span className={s.moreText}>
                          <b>{more ? "Hide the extra details" : "Add more details"}</b>
                          <small>
                            {isDemo ? "Optional: your role, phone, industry, interests and a time that suits you." : "Optional: your role, phone, industry, skills and background."}
                          </small>
                        </span>
                      </button>
                      <div id="demo-more" className={s.moreBody} hidden={!more}>
                        <fieldset className={s.group}>
                          <legend className={s.legend}>You and your company</legend>
                          <div className={s.cols}>
                            <Control label={LABELS.role!} bind={bind("role")}>
                              {input("role", { autoComplete: "organization-title" })}
                            </Control>
                            <Control label={LABELS.phone!} bind={bind("phone")}>
                              {input("phone", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
                            </Control>
                            <Control label={LABELS.website!} bind={bind("website")}>
                              {input("website", { autoComplete: "url", inputMode: "url", placeholder: "company.com" })}
                            </Control>
                            <Control label={LABELS.industry!} bind={bind("industry")}>
                              {(aria) => (
                                <span className={s.selectWrap}>
                                  <select
                                    className={s.input}
                                    name="industry"
                                    value={v.industry}
                                    onChange={(e) => set("industry", e.target.value)}
                                    data-empty={!v.industry ? "" : undefined}
                                    {...aria}
                                  >
                                    <option value="">Choose your industry</option>
                                    {INDUSTRIES.map((i) => (
                                      <option key={i} value={i}>
                                        {i}
                                      </option>
                                    ))}
                                  </select>
                                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                    <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </span>
                              )}
                            </Control>
                          </div>
                        </fieldset>

                        {isDemo ? (
                          <fieldset className={s.group}>
                            <legend className={s.legend}>What are you interested in?</legend>
                            <div className={s.chips}>
                              {INTERESTS.map((i) => (
                                <label key={i} className={s.chip} data-on={v.interests.includes(i) ? "" : undefined}>
                                  <input type="checkbox" name="interests" value={i} checked={v.interests.includes(i)} onChange={() => toggleInterest(i)} />
                                  <span className={s.chipBox} aria-hidden="true">
                                    <Icon name="check" strokeWidth={2.6} />
                                  </span>
                                  {i}
                                </label>
                              ))}
                            </div>
                          </fieldset>
                        ) : (
                          <fieldset className={s.group}>
                            <legend className={s.legend}>Your development work</legend>
                            <div className={s.cols}>
                              <Control label={LABELS.github!} bind={bind("github")}>
                                {input("github", { autoComplete: "url", inputMode: "url", placeholder: "github.com/your-name" })}
                              </Control>
                              <Control label={LABELS.skills!} bind={bind("skills")}>
                                {input("skills", { placeholder: "Python, SQL…" })}
                              </Control>
                              <Control label={LABELS.background!} bind={bind("background")} wide>
                                {(aria) => {
                                  const b = bind("background");
                                  return (
                                    <textarea
                                      className={`${s.input} ${s.area}`}
                                      name="background"
                                      rows={4}
                                      value={b.value}
                                      onChange={b.onChange}
                                      onBlur={b.onBlur}
                                      maxLength={MAX.background}
                                      {...aria}
                                    />
                                  );
                                }}
                              </Control>
                            </div>
                          </fieldset>
                        )}

                        {isDemo && (
                          <fieldset className={s.group}>
                            <legend className={s.legend}>Timing</legend>
                            <Control label={LABELS.when!} bind={bind("when")} hint={tz ? `Times are in your time zone: ${tz}.` : undefined}>
                              {input("when", { type: "datetime-local", min, step: 900, "data-empty": !v.when ? "" : undefined })}
                            </Control>
                          </fieldset>
                        )}
                      </div>
                    </div>

                    <div className={s.consentWrap} data-invalid={shown("consent") ? "" : undefined}>
                      <label className={s.consent}>
                        <input
                          id="demo-consent"
                          type="checkbox"
                          name="consent"
                          checked={v.consent}
                          onChange={(e) => set("consent", e.target.checked)}
                          aria-invalid={shown("consent") ? true : undefined}
                          aria-describedby={shown("consent") ? "demo-consent-error" : undefined}
                          aria-required
                        />
                        <span className={s.box} aria-hidden="true">
                          <Icon name="check" strokeWidth={2.6} />
                        </span>
                        <span>
                          I agree to be contacted by {SITE.name}.
                          <span className={s.req} aria-hidden="true">
                            *
                          </span>
                        </span>
                      </label>
                      {shown("consent") && (
                        <p id="demo-consent-error" className={s.error}>
                          <Icon name="x" strokeWidth={2.2} />
                          {errors.consent}
                        </p>
                      )}
                    </div>

                    {/* Left empty by people; bots that fill every field are turned away. */}
                    <div className={s.trap} aria-hidden="true">
                      <label>
                        Fax
                        <input ref={trap} name="fax" tabIndex={-1} autoComplete="off" defaultValue="" />
                      </label>
                    </div>

                    {status === "error" && (
                      <div className={s.failure} role="alert">
                        <b>Your request was not sent.</b>
                        <p>
                          {failure === "network" ? "The connection dropped before it reached us." : "It could not be delivered just now."} Everything you entered is still here: try
                          again, or send the same details by email.
                        </p>
                        <a href={asEmail(v, tz)} className={s.failureLink}>
                          Email my request
                        </a>
                      </div>
                    )}

                    <div className={s.submitRow}>
                      <button type="submit" className={s.submit} disabled={status === "sending"} aria-disabled={status === "sending" || undefined}>
                        <span>{status === "sending" ? "Sending…" : status === "error" ? "Try again" : isDemo ? form.submit : "Send my request"}</span>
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
                      <p className={s.status} role="status" aria-live="polite">
                        {status === "sending" ? "Sending your request…" : problems ? `Please check ${problems === 1 ? "1 field" : `${problems} fields`} above.` : ""}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
