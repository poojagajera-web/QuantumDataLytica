"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SITE } from "@/lib/site";
import s from "./HeroContact.module.scss";

// The opening's right side (user, 2026-12-11: move the contact panel "in hero section right side",
// then "redesign this section in nice way and premium way"): one glass card made like a fine watch.
// On top, the office clock: a steel dial whose hands keep the time in Grapevine (US Central), with
// the digital time and date beside it over faint contour lines. Below, the old page's three ways to
// reach the team as rows with a copy button; a hovered row turns to the light theme, the white
// growing out from the pointer.
// The time is worked out in the browser, so the server sends placeholders and the hands stay hidden
// until the first reading.

const { street, city, region, postalCode } = SITE.address;
const ADDRESS = `${street}, ${city}, ${region} ${postalCode}`;
const ZONE = "America/Chicago";

type Item = {
  key: string;
  label: string;
  action: string;
  lines: string[];
  href: string;
  copy: string;
  noun: string;
  icon: keyof typeof PATHS;
  external?: boolean;
};

const ITEMS: Item[] = [
  { key: "call", label: "Call us", action: "Call now", lines: [SITE.phone], href: SITE.phoneHref, copy: SITE.phone, noun: "phone number", icon: "phone" },
  { key: "email", label: "Email", action: "Send email", lines: [SITE.email], href: `mailto:${SITE.email}`, copy: SITE.email, noun: "email address", icon: "mail" },
  {
    key: "visit",
    label: "Location",
    action: "Directions",
    lines: [street, `${city}, ${region} ${postalCode}`],
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
    copy: ADDRESS,
    noun: "address",
    icon: "pin",
    external: true,
  },
];

const PATHS = {
  phone: "M5 4h3.5l1.8 4.6-2.3 1.5a11 11 0 0 0 5.9 5.9l1.5-2.3L20 15.5V19a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4Z",
  mail: "M3.5 6.5A1.5 1.5 0 0 1 5 5h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5zM4 6.5l8 6 8-6",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z",
  copy: "M9 9.5A1.5 1.5 0 0 1 10.5 8h8A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 9 18.5zM15 8V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H9",
  check: "M5 12.5 9.5 17 19 7",
};

function Glyph({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={PATHS[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The dial's minute marks; 12 o'clock is a double bar and the 3 o'clock index gives way to the date
// window, as on a watch.
const MARKS = Array.from({ length: 60 }, (_, i) => i).filter((i) => i !== 0 && i !== 15);

// Contour lines behind the clock, centred on the dial (drawn once, rounded so server and browser agree).
const CONTOURS = Array.from({ length: 9 }, (_, k) => {
  const r0 = 64 + k * 34;
  const pts = Array.from({ length: 90 }, (_, i) => {
    const a = (i / 90) * Math.PI * 2;
    const r = r0 * (1 + 0.075 * Math.sin(3 * a + k * 0.8) + 0.045 * Math.sin(5 * a - k * 1.7) + 0.02 * Math.sin(9 * a + k));
    return `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a) * 0.86).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
});

type Reading = { time: string; period: string; zone: string; date: string; day: string };

/** Keeps the dial's hands on the office's time (one tick a second) and returns the text to show. */
function useOfficeClock() {
  const hour = useRef<HTMLElement>(null);
  const minute = useRef<HTMLElement>(null);
  const second = useRef<HTMLElement>(null);
  const [now, setNow] = useState<Reading | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: ZONE,
      hourCycle: "h23",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      weekday: "long",
      month: "long",
      day: "numeric",
      timeZoneName: "short",
    });
    let timer = 0;
    let base = -1; // seconds since midnight in Grapevine at the first reading
    let start = 0; // the browser's whole second at that reading
    let last = -1;
    let shown = "";

    const tick = () => {
      const at = Date.now();
      const parts = fmt.formatToParts(at);
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
      const h = Number(get("hour"));
      const m = Number(get("minute"));
      const sec = Number(get("second"));
      const whole = Math.floor(at / 1000);
      if (base < 0) {
        base = h * 3600 + m * 60 + sec;
        start = whole;
      }
      // Counted on from the first reading, so the hands never run backwards at the top of a minute.
      const total = base + (whole - start);
      const jump = last >= 0 && total - last !== 1; // first reading, or back from a hidden tab
      last = total;

      if (second.current) {
        second.current.style.transition = jump ? "none" : "";
        second.current.style.transform = `rotate(${total * 6}deg)`;
      }
      if (minute.current) minute.current.style.transform = `rotate(${total / 10}deg)`;
      if (hour.current) hour.current.style.transform = `rotate(${total / 120}deg)`;

      const key = `${h}:${m}`;
      if (key !== shown) {
        shown = key;
        setNow({
          time: `${h % 12 || 12}:${String(m).padStart(2, "0")}`,
          period: h < 12 ? "AM" : "PM",
          zone: get("timeZoneName"),
          date: `${get("weekday")}, ${get("month")} ${get("day")}`,
          day: get("day"),
        });
      }
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 8);
    };

    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return { now, hour, minute, second };
}

/** Copies text, with the old way as a fallback where the clipboard API is not allowed. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export function HeroContact() {
  const { now, hour, minute, second } = useOfficeClock();
  const [copied, setCopied] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const reset = useRef(0);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  const copy = async (item: Item) => {
    const ok = await copyText(item.copy);
    window.clearTimeout(reset.current);
    setCopied(ok ? item.key : null);
    setSaid(ok ? `The ${item.noun} is copied.` : `Could not copy the ${item.noun}. Select it to copy it instead.`);
    reset.current = window.setTimeout(() => setCopied(null), 1800);
  };

  // The light under the pointer, for the row it is over.
  const follow = (e: PointerEvent<HTMLUListElement>) => {
    const row = (e.target as Element).closest("li");
    if (!row) return;
    const box = row.getBoundingClientRect();
    row.style.setProperty("--x", `${e.clientX - box.left}px`);
    row.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <aside className={s.wrap} aria-label="Contact details">
      <span className={s.halo} aria-hidden="true" />
      <div className={s.panel}>
        {/* The office clock. */}
        <div className={s.head}>
          <svg className={s.contours} viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {CONTOURS.map((d, k) => (
              <path key={k} d={d} />
            ))}
          </svg>
          <span className={s.dialGlow} aria-hidden="true" />

          <div className={s.dial} data-ready={now ? "" : undefined} aria-hidden="true">
            <div className={s.face}>
              <span className={s.sunburst} />
              <svg className={s.marks} viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" />
                {MARKS.map((i) => {
                  const major = i % 5 === 0;
                  return (
                    <line
                      key={i}
                      x1="100"
                      y1="13"
                      x2="100"
                      y2={major ? 29 : 18}
                      transform={`rotate(${i * 6} 100 100)`}
                      className={major ? s.major : undefined}
                    />
                  );
                })}
                <line x1="95.5" y1="13" x2="95.5" y2="31" className={s.major} />
                <line x1="104.5" y1="13" x2="104.5" y2="31" className={s.major} />
              </svg>
              <span className={s.faceName}>{city}</span>
              <span className={s.faceZone}>US Central</span>
              <span className={s.date}>{now ? now.day : ""}</span>
              <span className={s.hands}>
                <i className={s.hour} ref={hour} />
                <i className={s.minute} ref={minute} />
                <i className={s.second} ref={second} />
              </span>
              <i className={s.cap} />
            </div>
          </div>

          <div className={s.now}>
            <span className={s.live}>
              <i aria-hidden="true" />
              Local time in {city}, TX
            </span>
            <p className={s.time}>
              {now ? now.time : "--:--"}
              <span>{now ? now.period : ""}</span>
            </p>
            <p className={s.day}>{now ? now.date : " "}</p>
            <p className={s.zone}>{now ? `US Central Time · ${now.zone}` : "US Central Time"}</p>
          </div>
        </div>

        {/* The three ways to reach the team. */}
        <ul className={s.list} onPointerMove={follow}>
          {ITEMS.map((item) => (
            <li key={item.key} className={s.item}>
              <span className={s.tag} aria-hidden="true">
                <span className={s.glyph}>
                  <Glyph name={item.icon} />
                </span>
                <span className={s.roll}>
                  <span>{item.label}</span>
                  <span>{item.action}</span>
                </span>
              </span>
              <a
                href={item.href}
                className={s.link}
                data-cta={item.action}
                data-cta-location="request-demo-hero-contact"
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="sr-only">{item.label}: </span>
                {item.lines.map((line) => (
                  <span key={line} className={s.line}>
                    {line}
                  </span>
                ))}
                {item.external ? <span className="sr-only"> (opens Google Maps in a new tab)</span> : null}
              </a>
              <span className={s.tools}>
                <button
                  type="button"
                  className={s.copy}
                  data-done={copied === item.key ? "" : undefined}
                  aria-label={`Copy the ${item.noun}`}
                  onClick={() => copy(item)}
                >
                  <Glyph name={copied === item.key ? "check" : "copy"} />
                  <span className={s.tip} aria-hidden="true">
                    {copied === item.key ? "Copied" : "Copy"}
                  </span>
                </button>
                <span className={s.go} aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path d="M4 12 12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className="sr-only" aria-live="polite">
          {said}
        </p>
      </div>
    </aside>
  );
}
