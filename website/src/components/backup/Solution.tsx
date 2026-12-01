import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { BizDial } from "./BizDial";
import { ChartMark } from "./ChartMark";
import { home } from "@/content/backup";
import s from "./Solution.module.scss";

/**
 * 02 / Bring it together: the end of the hero's story. The eight pieces of "The reality"
 * connect to one core, the QuantumDataLytica mark, and become one dashboard: every
 * piece, solved, round a central "Your business" panel, in one app window.
 *
 * The markup is the finished state. Live (Hero.tsx sets data-live), the hero's own eight
 * cards fly into the empty cells, and the core and its connectors come in; the static
 * cards (`cards`, the same widgets in their solved state) are only for no JS or reduced
 * motion, when this is a plain section: the copy, and the finished dashboard.
 */

const STATS = [
  ["7", "Branches"],
  ["8", "Sources"],
  ["0", "Open issues"],
];

export function Solution({ cards }: { cards: ReactNode[] }) {
  const { connection } = home;
  return (
    <section id="connection" className={s.solution} aria-labelledby="connection-title" data-solution>
      {/* The connectors from each card into the core (live only). */}
      <div className={s.links} aria-hidden="true">
        {cards.map((_, i) => (
          <span key={i} className={s.link} data-link>
            <i className={s.linkLine} data-link-line />
            <i className={s.node} data-node />
            <i className={s.end} data-end />
            <i className={s.pulse} data-pulse />
            <i className={s.pulse} data-pulse />
          </span>
        ))}
      </div>

      {/* The core (live only): the QuantumDataLytica chart mark, large, on a calm glow. It
          builds in as the core appears (the bars rise, the line draws, the nodes fill), a
          fine sheen passes over it now and then, and when the last piece is solved it
          shines (one sweep of light, masked to it), its halo blooms, and it sends out one
          wave. In the merge it flies into the dashboard, to be its central panel's emblem. */}
      <div className={s.core} data-core aria-hidden="true">
        <span className={s.glow} />
        <span className={s.lit} data-core-lit />
        <span className={s.wave} data-wave />
        <span className={s.mark} data-core-mark>
          <ChartMark />
          <span className={s.sheen}>
            <i />
          </span>
          <span className={s.shine}>
            <i data-shine-band />
          </span>
        </span>
        <span className={s.count}>
          <b data-count>0</b> of {cards.length} {connection.connected.toLowerCase()}
        </span>
      </div>

      <div className={`container ${s.wrap}`}>
        <div className={s.copy}>
          <div className={s.copyHead}>
            <p className="kicker" data-skicker>
              {connection.eyebrow}
            </p>
            <h2 id="connection-title" className={s.title} data-stitle>
              Bring every piece <em>together.</em>
            </h2>
          </div>
          <div className={s.copySide}>
            <p className={s.body} data-sbody>
              {connection.body}
            </p>
            <p className={s.closing} data-sclosing>
              <span className={s.closingMark} aria-hidden="true">
                <Icon name="check" strokeWidth={2.4} />
              </span>
              {connection.closing}
            </p>
          </div>
        </div>

        {/* The dashboard: one QuantumDataLytica window. */}
        <div className={s.window} data-window>
          <span className={s.frame} data-wframe aria-hidden="true" />
          <div className={s.bar} data-wbar aria-hidden="true">
            <img className={s.barLogo} src="/brand/logo-on-dark.svg" alt="" width={327} height={35} />
            <span className={s.tabs}>
              <i data-on>Overview</i>
              <i>Branches</i>
              <i>Reports</i>
              <i>Alerts</i>
            </span>
            <span className={s.liveTag}>
              <i className={s.liveDot} />
              Live
            </span>
          </div>

          <div className={s.bento}>
            {/* The centre, and the result of the whole story: the whole business at a
                glance, on one dial, and it ends on a clear decision. */}
            <div className={s.panel} data-panel>
              {/* A soft light round it, drawn once. */}
              <span className={s.pHalo} aria-hidden="true" />
              <div className={s.pHead}>
                <span>
                  <b className={s.pTitle}>{connection.center}</b>
                  <span className={s.pSub}>{connection.centerSub}</span>
                </span>
                <span className={s.pPill} aria-hidden="true">
                  <i />
                  All branches · Live
                </span>
              </div>

              {/* The instrument: the whole business on one dial, its health arc and the
                  eight sources lit round it (the full-screen scene opens from it, and
                  closes back onto it). */}
              <div className={s.pDialBox}>
                <BizDial tile />
              </div>

              {/* Where it all leads: one clear decision. */}
              <div className={s.pInsight} aria-hidden="true">
                <span>
                  <em>Clear decision</em>
                  <b>Restock 3 low items at Branch 2 before Friday.</b>
                </span>
                <i>
                  <Icon name="arrowDown" strokeWidth={2.2} />
                </i>
              </div>

              <div className={s.pStats} aria-hidden="true">
                {STATS.map(([n, label]) => (
                  <span key={label}>
                    <b>{n}</b>
                    <em>{label}</em>
                  </span>
                ))}
              </div>
            </div>

            {/* Every piece, solved. (Live, the hero's own cards fly into these cells.) */}
            {cards.map((card, i) => (
              <div key={i} className={s.cell} data-cell>
                {card}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
