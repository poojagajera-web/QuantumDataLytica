import type { ReactNode } from "react";
import { home } from "@/content/home";

// The workflows of the hero's slider: the user's own, sent 2026-12-01 and 2026-12-02, their
// steps and links exactly (turned to run left to right, and top to bottom, as in the product, on
// phones). Each is drawn three times: for wide screens, for smaller laptops and tablets (upright
// cards), and for phones.

export type Box = { x: number; y: number; w: number; h: number };
export type Layout = { W: number; H: number; box: Record<string, Box> };
export type Step = {
  id: string;
  name: string;
  kind: "dark" | "white";
  /** The column it stands in: its turn in the entrance. */
  col: number;
  /** When it runs (s): start, finish. */
  run: [number, number];
  art: ReactNode;
  /** What pops up by it once it has run. */
  pill?: string;
  /** What it sends on, by the line leaving it, once it has run: an alert, or everything. */
  note?: { title: string; line: string; tone: "alert" | "all"; side: "above" | "below" };
};
export type Link = {
  from: string;
  to: string;
  /** When the run sets out along it (s), and how long one pass takes. */
  at: number;
  d: number;
  /** A way round what stands between: the two control points, from its start and its end. */
  bend?: (p: { u1: number; v1: number; u2: number; v2: number; key: LayoutKey; box: Record<string, Box> }) => [number, number][];
};
export type LayoutKey = "w" | "c" | "v";
export type Flow = {
  key: string;
  tab: string;
  label: string;
  steps: Step[];
  links: Link[];
  /** The finished run stands until here (s), the lights between its steps going round twice more meanwhile; then the next slide. */
  hold: number;
  /** Upright cards (picture over name) at every size, not only on smaller screens: for a long
   * single chain whose names would not fit side by side. */
  upright?: boolean;
  layouts: Record<LayoutKey, Layout>;
};

const at = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });
const mid = (x: number, cy: number, w: number, h: number): Box => at(x, cy - h / 2, w, h);

// Small glyphs on the dark cards (24 × 24).
const glyph = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none">
    <path d={d} stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PLAY = glyph("M8.5 5.5v13l10.500-6.500z");
const LOCK = glyph("M5.500 10.500h13v9.500h-13zM8.300 10.500V8a3.700 3.700 0 0 1 7.400 0v2.500M12 14v2.500");
// Output: an arrow leaving a box (the tray before it read as a download: user, 2026-12-04).
const OUTPUT = glyph("M13 4.500H6.500a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H13M10 12h10M16.500 8.500 20 12l-3.500 3.500");
const DATA = glyph(
  "M12 9.500c4.100 0 7.500-1.300 7.500-3s-3.400-3-7.500-3-7.500 1.300-7.500 3 3.400 3 7.500 3ZM4.500 6.500v11c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-11M4.500 12c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3",
);
// The third workflow's steps, after their icons in the product: a cloud of figures (choice
// standardization), a list (summary), a light (insights), a rising line (forecast), a calendar,
// a price tag (pricing).
const CLOUD = glyph("M7.200 18.500h10a4 4 0 0 0 .700-7.940 6 6 0 0 0-11.500-1.200A4.600 4.600 0 0 0 7.200 18.500ZM10 15.500v-2.300M12.500 15.500v-4.300M15 15.500v-1.600");
const LIST = glyph("M4.500 5h15v14h-15zM8 9h8M8 12h8M8 15h5");
const LIGHT = glyph("M9.500 18h5M10.300 21h3.400M12 3a6 6 0 0 0-3.600 10.800c.700.500 1.100 1.300 1.100 2.200h5c0-.900.400-1.700 1.100-2.200A6 6 0 0 0 12 3Z");
const RISE = glyph("M4 17.500 9 12.500l3.500 3.500L20 8.500M15 8.500h5v5");
const CALENDAR = glyph("M5 6h14v13.500H5zM5 10h14M9 4v4M15 4v4M8.500 13.500h2M13.500 13.500h2M8.500 16.500h2");
const TAG = glyph("M4 13 11.500 5.500H19V13l-7.500 7.500zM15.200 9.300a.600.600 0 1 0 0-1.200.600.600 0 0 0 0 1.200Z");
// On the white cards: a page becoming rows, a page being written (72 × 48). OpenAI, Gmail,
// Google Drive (user, 2026-12-01), Google, Booking.com and Delta Dental (2026-12-02) wear their
// own logos, unmodified; Delta Dental's is framed to its symbol.
const FILE = (
  <svg viewBox="0 0 72 48">
    <path d="M4 4h14l8 8v32H4zM18 4v8h8M9.500 21h11M9.500 28h11M9.500 35h7M33 24h7.500M37 20l4 4-4 4M47 9h21v30H47zM47 19h21M47 29h21M57 9v30" />
  </svg>
);
const PDF = (
  <svg viewBox="0 0 72 48">
    <path d="M20 4h20l9 9v31H20zM40 4v9h9M26.500 22h16M26.500 29h16M26.500 36h9M54 27l5 5-11 11-6 1 1-6z" />
  </svg>
);
const OPENAI = <img src="/brand/apps/openai.svg" width={46} height={46} alt="" />;
const GMAIL = <img src="/brand/apps/gmail.svg" width={25} height={19} alt="" />;
const DRIVE = <img src="/brand/apps/google-drive.svg" width={46} height={46} alt="" />;
const GOOGLE = <img src="/brand/apps/google.svg" width={24} height={24} alt="" />;
const BOOKING = <img src="/brand/apps/booking-com.svg" width={24} height={24} alt="" />;
const DELTA = <img src="/brand/apps/delta-dental-mark.svg" width={24} height={24} alt="" style={{ borderRadius: 5 }} />;

const [hotel, dental, revenue] = home.hero.flows;

/** 1. Hotel reviews, read by OpenAI and emailed. (The data source and the output: user, for the
 * product's two circles.) */
const HOTEL: Flow = {
  key: "hotel",
  tab: hotel.tab,
  label: hotel.label,
  hold: 16.8,
  steps: [
    { id: "starter", name: hotel.nodes.starter, kind: "dark", col: 0, run: [0, 0.7], art: PLAY },
    { id: "source", name: hotel.nodes.source, kind: "dark", col: 1, run: [1.35, 2.1], art: DATA },
    { id: "google", name: hotel.nodes.google, kind: "dark", col: 2, run: [3.1, 4.15], art: GOOGLE },
    { id: "booking", name: hotel.nodes.booking, kind: "dark", col: 2, run: [3.1, 4.45], art: BOOKING },
    { id: "file1", name: hotel.nodes.file1, kind: "white", col: 3, run: [4.85, 5.55], art: FILE },
    { id: "file2", name: hotel.nodes.file2, kind: "white", col: 3, run: [5.15, 5.85], art: FILE },
    { id: "ai1", name: hotel.nodes.ai1, kind: "white", col: 4, run: [7.15, 8.25], art: OPENAI, note: { ...hotel.notes!.ai1, tone: "alert", side: "above" } },
    { id: "ai2", name: hotel.nodes.ai2, kind: "white", col: 4, run: [7.15, 8.45], art: OPENAI, note: { ...hotel.notes!.ai2, tone: "all", side: "below" } },
    { id: "vault", name: hotel.nodes.vault, kind: "dark", col: 5, run: [9.45, 10.15], art: LOCK },
    { id: "mail1", name: hotel.nodes.mail1, kind: "dark", col: 6, run: [11.15, 11.85], art: GMAIL },
    { id: "mail2", name: hotel.nodes.mail2, kind: "dark", col: 6, run: [11.15, 11.95], art: GMAIL, pill: hotel.pill },
    { id: "output", name: hotel.nodes.output, kind: "dark", col: 7, run: [12.95, 13.75], art: OUTPUT },
  ],
  links: [
    { from: "starter", to: "source", at: 0.7, d: 0.7 },
    { from: "source", to: "google", at: 2.1, d: 1.1 },
    { from: "source", to: "booking", at: 2.1, d: 1.1 },
    { from: "google", to: "file1", at: 4.15, d: 0.8 },
    { from: "booking", to: "file2", at: 4.45, d: 0.8 },
    { from: "file1", to: "ai1", at: 5.55, d: 1 },
    { from: "file1", to: "ai2", at: 5.55, d: 1.4 },
    { from: "file2", to: "ai2", at: 5.85, d: 1 },
    { from: "file2", to: "ai1", at: 5.85, d: 1.4 },
    { from: "ai1", to: "mail1", at: 8.25, d: 2 },
    {
      from: "ai2",
      to: "mail1",
      at: 8.45,
      d: 2.1,
      // Bends up before the vault and runs in above it.
      bend: ({ u1, v1, v2, key, box }) => {
        const g = (key === "v" ? box.vault.y : box.vault.x) - u1;
        return [
          [u1 + g * 1.06, v1],
          [u1 - g * 0.87, v2 - (key === "v" ? 16 : 6)],
        ];
      },
    },
    { from: "ai2", to: "vault", at: 8.45, d: 1.1 },
    { from: "ai2", to: "mail2", at: 8.45, d: 2 },
    { from: "vault", to: "mail1", at: 10.15, d: 1.1 },
    { from: "vault", to: "mail2", at: 10.15, d: 1.1 },
    { from: "mail1", to: "output", at: 11.85, d: 1.1 },
    { from: "mail2", to: "output", at: 11.95, d: 1.1 },
  ],
  layouts: {
    w: {
      W: 1942,
      H: 396,
      box: {
        starter: mid(4, 179, 162, 80),
        source: mid(216, 179, 176, 80),
        google: mid(492, 58, 246, 80),
        booking: mid(492, 300, 246, 80),
        file1: mid(792, 58, 142, 114),
        file2: mid(792, 300, 142, 114),
        ai1: mid(1034, 58, 142, 114),
        ai2: mid(1034, 300, 142, 114),
        vault: mid(1262, 179, 186, 80),
        mail1: mid(1524, 58, 168, 80),
        mail2: mid(1524, 300, 168, 80),
        output: mid(1770, 179, 168, 80),
      },
    },
    c: {
      W: 1308,
      H: 404,
      box: {
        starter: mid(2, 179, 104, 108),
        source: mid(146, 179, 116, 108),
        google: mid(316, 58, 148, 114),
        booking: mid(316, 300, 148, 114),
        file1: mid(514, 58, 114, 114),
        file2: mid(514, 300, 114, 114),
        ai1: mid(692, 58, 112, 114),
        ai2: mid(692, 300, 112, 114),
        vault: mid(866, 179, 114, 108),
        mail1: mid(1034, 58, 108, 108),
        mail2: mid(1034, 300, 108, 108),
        output: mid(1202, 179, 104, 108),
      },
    },
    v: {
      W: 342,
      H: 910,
      box: {
        starter: at(97, 4, 148, 60),
        source: at(97, 92, 148, 60),
        google: at(0, 200, 166, 66),
        booking: at(176, 200, 166, 66),
        file1: at(23, 306, 120, 100),
        file2: at(199, 306, 120, 100),
        ai1: at(23, 462, 120, 100),
        ai2: at(199, 462, 120, 100),
        vault: at(105, 624, 132, 60),
        mail1: at(7, 732, 152, 60),
        mail2: at(183, 732, 152, 60),
        output: at(97, 846, 148, 60),
      },
    },
  },
};

/** 2. Dental records, written to a PDF and saved. (The data source and the output: user.) */
const DENTAL: Flow = {
  key: "dental",
  tab: dental.tab,
  label: dental.label,
  hold: 15.6,
  steps: [
    { id: "starter", name: dental.nodes.starter, kind: "dark", col: 0, run: [0, 0.7], art: PLAY },
    { id: "source", name: dental.nodes.source, kind: "dark", col: 1, run: [1.35, 2.1], art: DATA },
    { id: "vault1", name: dental.nodes.vault1, kind: "dark", col: 2, run: [3.1, 3.8], art: LOCK },
    { id: "vault2", name: dental.nodes.vault2, kind: "dark", col: 2, run: [3.1, 3.9], art: LOCK },
    { id: "drive1", name: dental.nodes.drive1, kind: "white", col: 3, run: [4.9, 5.8], art: DRIVE },
    { id: "scraper", name: dental.nodes.scraper, kind: "dark", col: 3, run: [5, 6.3], art: DELTA },
    { id: "pdf", name: dental.nodes.pdf, kind: "white", col: 4, run: [7.5, 8.6], art: PDF },
    { id: "drive2", name: dental.nodes.drive2, kind: "white", col: 5, run: [9.9, 10.9], art: DRIVE, pill: dental.pill },
    { id: "output", name: dental.nodes.output, kind: "dark", col: 6, run: [11.85, 12.6], art: OUTPUT },
  ],
  links: [
    { from: "starter", to: "source", at: 0.7, d: 0.7 },
    { from: "source", to: "vault1", at: 2.1, d: 1.1 },
    { from: "source", to: "scraper", at: 2.1, d: 2.1 },
    { from: "source", to: "vault2", at: 2.1, d: 1.1 },
    { from: "vault1", to: "drive1", at: 3.8, d: 1.1 },
    {
      from: "vault1",
      to: "drive2",
      at: 3.8,
      d: 3.2,
      // Dips under the first Google Drive and runs on above the rest.
      bend: ({ u1, v1, key }) =>
        key === "w"
          ? [
              [u1 + 158, v1],
              [u1 + 98, v1 + 76],
            ]
          : key === "c"
            ? [
                [u1 + 80, v1],
                [u1 + 30, v1 + 112],
              ]
            : [
                [u1 + 30, v1 + 115],
                [u1 + 250, v1 + 85],
              ],
    },
    { from: "vault2", to: "scraper", at: 3.9, d: 1.1 },
    { from: "drive1", to: "pdf", at: 5.8, d: 1.6 },
    { from: "scraper", to: "pdf", at: 6.3, d: 1.2 },
    { from: "pdf", to: "drive2", at: 8.6, d: 1.3 },
    { from: "drive2", to: "output", at: 10.9, d: 1 },
  ],
  layouts: {
    w: {
      W: 1942,
      H: 352,
      box: {
        starter: mid(4, 190, 162, 80),
        source: mid(216, 190, 176, 80),
        vault1: mid(488, 92, 186, 80),
        vault2: mid(488, 308, 186, 80),
        drive1: mid(860, 58, 142, 114),
        scraper: mid(808, 238, 246, 80),
        pdf: mid(1202, 238, 142, 114),
        drive2: mid(1488, 164, 142, 114),
        output: mid(1770, 190, 168, 80),
      },
    },
    c: {
      W: 1308,
      H: 366,
      box: {
        starter: mid(2, 190, 104, 108),
        source: mid(146, 190, 116, 108),
        vault1: mid(318, 82, 114, 108),
        vault2: mid(318, 308, 114, 108),
        drive1: mid(532, 58, 114, 114),
        scraper: mid(514, 250, 150, 114),
        pdf: mid(778, 250, 114, 114),
        drive2: mid(1000, 162, 114, 114),
        output: mid(1202, 190, 104, 108),
      },
    },
    v: {
      W: 342,
      H: 860,
      box: {
        starter: at(97, 4, 148, 60),
        source: at(97, 92, 148, 60),
        vault1: at(0, 200, 160, 60),
        vault2: at(182, 200, 160, 60),
        drive1: at(10, 322, 120, 100),
        scraper: at(176, 332, 166, 66),
        pdf: at(199, 482, 120, 100),
        drive2: at(111, 642, 120, 100),
        output: at(97, 796, 148, 60),
      },
    },
  },
};

/**
 * 3. Hotel data to a pricing engine (user, 2026-12-03): one chain of the product's own steps,
 * with the data source and the output added as in the others. Nine in a row: upright cards in
 * a gentle zig-zag, so their long names fit.
 */
const REVENUE_IDS = ["starter", "source", "choice", "summary", "insights", "forecast", "calendar", "pricing", "output"] as const;
const REVENUE_ART = [PLAY, DATA, CLOUD, LIST, LIGHT, RISE, CALENDAR, TAG, OUTPUT];
// When each runs (start, finish): one after another, each link 0.8s (the first 0.7s).
const REVENUE_RUN: [number, number][] = [
  [0, 0.7],
  [1.35, 2.1],
  [2.85, 3.85],
  [4.6, 5.5],
  [6.25, 7.15],
  [7.9, 8.9],
  [9.65, 10.45],
  [11.2, 12.2],
  [12.95, 13.75],
];
// Placed along a row, every other one a little lower: the card's size, the step between them,
// and the two heights of their centres.
const chain = (w: number, h: number, step: number, hi: number, lo: number) =>
  Object.fromEntries(REVENUE_IDS.map((id, i) => [id, mid(2 + i * step, i % 2 ? lo : hi, w, h)]));
const REVENUE: Flow = {
  key: "revenue",
  tab: revenue.tab,
  label: revenue.label,
  hold: 16.9,
  upright: true,
  steps: REVENUE_IDS.map((id, i) => ({
    id,
    name: revenue.nodes[id],
    kind: "dark",
    col: i,
    run: REVENUE_RUN[i],
    art: REVENUE_ART[i],
    ...(id === "pricing" ? { pill: revenue.pill } : {}),
  })),
  links: REVENUE_IDS.slice(1).map((to, i) => ({ from: REVENUE_IDS[i], to, at: REVENUE_RUN[i][1], d: i === 0 ? 0.7 : 0.8 })),
  layouts: {
    w: { W: 1942, H: 320, box: chain(172, 132, 221, 138, 182) },
    c: { W: 1560, H: 340, box: chain(140, 140, 177, 148, 192) },
    // (Phones: one under another, with room under the pricing engine for what it says.)
    v: { W: 342, H: 852, box: Object.fromEntries(REVENUE_IDS.map((id, i) => [id, at(21, 4 + i * 92 + (id === "output" ? 44 : 0), 300, 60)])) },
  },
};

export const FLOWS: Flow[] = [HOTEL, DENTAL, REVENUE];
