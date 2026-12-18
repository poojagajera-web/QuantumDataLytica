"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contact } from "@/content/contact";
import { SITE } from "@/lib/site";
import s from "./Contact.module.scss";

// The opening's three ways to reach the team, under the old page's headings (Call Us, Email,
// Location): glass tiles in a row. The whole tile is its link (call, write, directions); a small
// button beside the link copies the number, the address or the street address.

const { street, city, region, postalCode } = SITE.address;
const ADDRESS = `${street}, ${city}, ${region} ${postalCode}`;

const GLYPHS = {
  phone: "M5 4h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 5.9 5.9l1.5-2.3L20 15.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z",
  mail: "M3.5 6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5zM4 6.5l8 6 8-6",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z",
  copy: "M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",
  check: "M5 12.5 9.5 17 19 7",
};

type Channel = {
  key: string;
  title: string;
  action: string;
  lines: string[];
  href: string;
  copy: string;
  noun: string;
  glyph: keyof typeof GLYPHS;
  external?: boolean;
};

const { call, email, visit } = contact.channels;

const CHANNELS: Channel[] = [
  { key: "call", title: call.title, action: call.action, lines: [SITE.phone], href: SITE.phoneHref, copy: SITE.phone, noun: "phone number", glyph: "phone" },
  { key: "email", title: email.title, action: email.action, lines: [SITE.email], href: `mailto:${SITE.email}`, copy: SITE.email, noun: "email address", glyph: "mail" },
  {
    key: "visit",
    title: visit.title,
    action: visit.action,
    lines: [street, `${city}, ${region} ${postalCode}`],
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    copy: ADDRESS,
    noun: "address",
    glyph: "pin",
    external: true,
  },
];

function Glyph({ name }: { name: keyof typeof GLYPHS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={GLYPHS[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Copies text, with the old way for browsers that refuse the clipboard. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

export function Channels() {
  const [copied, setCopied] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async (c: Channel) => {
    if (!(await copyText(c.copy))) return;
    setCopied(c.key);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(""), 1800);
  };

  return (
    <ul className={s.channels}>
      {CHANNELS.map((c, i) => (
        <li key={c.key} className={s.channel} style={{ "--i": i } as CSSProperties}>
          <div className={s.channelHead}>
            <span className={s.channelIcon}>
              <Glyph name={c.glyph} />
            </span>
            <h3 className={s.channelTitle}>{c.title}</h3>
          </div>
          <p className={s.channelValue}>
            {c.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
          <div className={s.channelFoot}>
            <a
              href={c.href}
              className={s.channelLink}
              data-cta={c.action}
              data-cta-location="contact-hero"
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {c.action}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {c.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
            <button type="button" className={s.copy} onClick={() => onCopy(c)} data-done={copied === c.key ? "" : undefined} aria-label={`Copy the ${c.noun}`}>
              <Glyph name={copied === c.key ? "check" : "copy"} />
              <span aria-hidden="true">{copied === c.key ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {copied === c.key ? `The ${c.noun} is copied.` : ""}
          </span>
        </li>
      ))}
    </ul>
  );
}
