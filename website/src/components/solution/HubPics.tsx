import { Icon, type IconName } from "@/components/feature/icons";
import { v } from "@/components/feature/Kit";
import { rosette } from "./guilloche";
import s from "./Hub.module.scss";

// The small pictures on the hub's industry cards, one per industry, each in its page's own
// colour and drawn with that page's idea (rates, a pulse, stock bars, a ledger, a term, two
// flows). Decoration only: the card's words say the same. Every figure is made up.

const YOU = [62, 56, 60, 44, 30, 22, 48];
const SET = [58, 58, 54, 48, 38, 30, 46];
const line = (y: number[]) => y.map((n, i) => `${i ? "L" : "M"}${20 + i * 60} ${n + 24}`).join(" ");
const band = `${line(SET.map((n) => n - 18))} ${SET.map((n, i) => `L${20 + i * 60} ${n + 42}`)
  .reverse()
  .join(" ")} Z`;

/** Hospitality: a week of rates against nearby hotels, and the week's reviews. */
export function RatesPic() {
  return (
    <span className={s.rates} aria-hidden="true">
      <span className={s.ratesHead}>
        <b>Room rates</b>
        <span>
          <i />
          You
        </span>
        <span data-k="set">
          <i />
          Nearby hotels
        </span>
      </span>
      <svg viewBox="0 0 400 128">
        <path className={s.ratesBand} d={band} />
        <path className={s.ratesSet} d={line(SET)} />
        <path className={s.ratesYou} d={line(YOU)} pathLength={1} />
        <circle cx="320" cy="46" r="5" />
      </svg>
      <span className={s.ratesDays}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <i key={d}>{d}</i>
        ))}
      </span>
      <span className={s.ratesFoot}>
        <b>Guest reviews</b>
        <span className={s.ratesStars}>★★★★★</span>
        <span className={s.ratesSplit}>
          <i />
        </span>
        78% positive
      </span>
    </span>
  );
}

const PULSE = "M0 66H64l9-13 9 13h12l7 9 11-55 13 78 9-32h30l9-13 9 13h12l7 9 11-55 13 78 9-32h96";

/** Healthcare: a pulse that ends in a checked dataset. */
export function PulsePic() {
  return (
    <span className={s.pic} aria-hidden="true">
      <svg viewBox="0 0 340 128" preserveAspectRatio="xMidYMid slice">
        <path className={s.pulseBase} d={PULSE} />
        <path className={s.pulseRun} d={PULSE} pathLength={100} />
      </svg>
      <span className={s.pulseEnd}>
        <Icon name="check" />
      </span>
    </span>
  );
}

/** Retail: what is left, by location. */
export function StockPic() {
  return (
    <span className={`${s.pic} ${s.stock}`} aria-hidden="true">
      {(
        [
          ["Store 12", 34, 30],
          ["Store 18", 8, 8],
          ["Online", 112, 100],
        ] as const
      ).map(([name, n, w]) => (
        <span key={name}>
          {name}
          <i>
            <i style={v({ width: `${w}%` })} />
          </i>
          <b>{n}</b>
        </span>
      ))}
    </span>
  );
}

const ROSE = rosette(30, 18, 38);

/** Financial Services: ledger rows over an engraved rosette. */
export function LedgerPic() {
  return (
    <span className={`${s.pic} ${s.ledger}`} aria-hidden="true">
      <svg viewBox="-60 -60 120 120">
        {ROSE.map((c, i) => (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.r} />
        ))}
      </svg>
      {(
        [
          ["Branch 01", "4,180.00", ""],
          ["Branch 02", "92,400.00", "To review"],
          ["Branch 03", "610.50", ""],
        ] as const
      ).map(([a, b, flag]) => (
        <span key={a} data-flag={flag ? "" : undefined}>
          {a}
          <b>{b}</b>
        </span>
      ))}
    </span>
  );
}

// Present by week and day, 0 (low) to 4 (full); -1 has no record.
const TERM = [
  [4, 3, 4, 3, 2, 4, 3, 4, 3, 4, 3, 4],
  [3, 2, 3, 4, 3, 3, 4, 3, -1, 3, 4, 3],
  [4, 4, 2, 3, 4, 3, 2, 4, 3, 4, 2, 3],
  [2, 3, 4, 2, 3, 4, 3, 2, 4, 3, 3, 4],
];

/** Education: a term of attendance. */
export function TermPic() {
  return (
    <span className={`${s.pic} ${s.term}`} aria-hidden="true">
      {TERM.flatMap((row, r) => row.map((n, c) => <i key={`${r}-${c}`} data-none={n < 0 ? "" : undefined} style={n < 0 ? undefined : v({ "--n": 0.16 + n * 0.2 })} />))}
    </span>
  );
}

/** Manufacturing: two sites' output joining in one report. */
export function FlowPic() {
  return (
    <span className={`${s.pic} ${s.flow}`} aria-hidden="true">
      <svg viewBox="0 0 340 128" preserveAspectRatio="xMidYMid slice">
        <path d="M0 26C110 26 110 54 206 54H340" />
        <path d="M0 102C110 102 110 76 206 76H340" />
        <path className={s.flowRun} d="M0 26C110 26 110 54 206 54H340" pathLength={100} />
        <path className={s.flowRun} d="M0 102C110 102 110 76 206 76H340" pathLength={100} />
      </svg>
      <b data-at="a">kg</b>
      <b data-at="b">lb</b>
      <b data-at="c">One report</b>
    </span>
  );
}

/** Another industry: a file, a database or an app is enough to start. */
export function AnyPic() {
  return (
    <span className={`${s.pic} ${s.any}`} aria-hidden="true">
      {(["file", "db", "app", "api"] as IconName[]).map((n) => (
        <span key={n}>
          <Icon name={n} />
        </span>
      ))}
    </span>
  );
}
