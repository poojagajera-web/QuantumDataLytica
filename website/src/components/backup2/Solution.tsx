import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { BizDial } from "./BizDial";
import { home } from "@/content/backup2/home";
import s from "./Solution.module.scss";

/**
 * 02: one dashboard, four points round a central panel with the bill, in one app window. First
 * without QuantumDataLytica (four limits, the bill as it was), then, once the bill has come down
 * full screen (Business.tsx), with it: the points solved one by one, the new bill in the middle.
 *
 * The markup is the finished state. Live (Hero.tsx sets data-live) it is the last layer of
 * the hero's sticky stage, and forms with the scroll; without JS, or with reduced motion, it
 * is a plain section: the copy, and the finished dashboard.
 */

export function Solution({ cards }: { cards: ReactNode[] }) {
  const { connection } = home;
  const { before, bill } = connection;
  return (
    <section id="connection" className={s.solution} aria-labelledby="connection-title" data-solution>
      <div className={`container ${s.wrap}`}>
        <div className={s.copies}>
          {/* Without (live only). */}
          <div className={`${s.copy} ${s.copyWas}`} data-copywas aria-hidden="true">
            <div className={s.copyHead}>
              <p className="kicker" data-wkicker>
                {before.eyebrow}
              </p>
              <p className={`h2 display ${s.title}`} data-wtitle>
                {before.title[0]} <em>{before.title[1]}</em>
              </p>
            </div>
            <div className={s.copySide}>
              <p className={s.body} data-wbody>
                {before.body}
              </p>
              <p className={s.closing} data-wclosing>
                <span className={s.closingMark}>
                  <Icon name="x" strokeWidth={2.4} />
                </span>
                {before.closing}
              </p>
            </div>
          </div>

          <div className={s.copy}>
            <div className={s.copyHead}>
              <p className="kicker" data-skicker>
                {connection.eyebrow}
              </p>
              <h2 id="connection-title" className={s.title} data-stitle>
                {connection.title[0]} <em>{connection.title[1]}</em>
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
        </div>

        {/* The dashboard: one QuantumDataLytica window. */}
        <div className={s.window} data-window>
          <span className={s.frame} data-wframe aria-hidden="true" />
          <div className={s.bar} data-wbar aria-hidden="true">
            <span className={s.swap}>
              <span className={s.barName} data-was="">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 4.500h16v6H4zM4 13.500h16v6H4zM7.500 7.500h.01M7.500 16.500h.01M11 7.500h5M11 16.500h5" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {bill.window}
              </span>
              <img className={s.barLogo} src="/brand/logo-on-dark.svg" alt="" width={327} height={35} data-now="" />
            </span>
            <span className={s.tabs} data-tabs="">
              <i data-on>Overview</i>
              <i>Branches</i>
              <i>Reports</i>
              <i>Alerts</i>
            </span>
            <span className={`${s.swap} ${s.barTag}`}>
              <span className={s.liveTag} data-was="">
                <i className={s.liveDot} />
                {bill.tag[0]}
              </span>
              <span className={s.liveTag} data-now="">
                <i className={s.liveDot} />
                Live
              </span>
            </span>
          </div>

          <div className={s.bento}>
            {/* The centre: the bill, on one dial. */}
            <div className={s.panel} data-panel>
              {/* A soft light round it, drawn once. */}
              <span className={s.pHalo} aria-hidden="true" />
              <div className={s.pHead}>
                <span>
                  {/* Whose bill it is (user, 2026-12-04). */}
                  <img className={s.pClient} src={bill.client.logo} alt={bill.client.name} width={352} height={54} />
                  <b className={s.pTitle}>{bill.name}</b>
                  <span className={`${s.pSub} ${s.swap}`}>
                    <span data-was="" aria-hidden="true">
                      {bill.without}
                    </span>
                    <span data-now="">{bill.with}</span>
                  </span>
                </span>
                <span className={s.swap} aria-hidden="true">
                  <span className={s.pPill} data-was="">
                    <i />
                    {bill.tag[0]}
                  </span>
                  <span className={s.pPill} data-now="">
                    <i />
                    {bill.tag[1]}
                  </span>
                </span>
              </div>

              {/* The instrument: the bill on one dial (the full-screen scene opens from it, and
                  closes back onto it). */}
              <div className={s.pDialBox}>
                <BizDial tile />
              </div>

              {/* Why, in words. */}
              <div className={s.pInsight} aria-hidden="true">
                <span>
                  <em>Why</em>
                  <b className={s.swap}>
                    <span data-was="">{bill.line[0]}</span>
                    <span data-now="">{bill.line[1]}</span>
                  </b>
                </span>
                <i className={s.swap}>
                  <span data-was="">
                    <Icon name="x" strokeWidth={2.6} />
                  </span>
                  <span data-now="">
                    <Icon name="check" strokeWidth={2.6} />
                  </span>
                </i>
              </div>

              <div className={s.pStats} aria-hidden="true">
                <span className={s.swap}>
                  <span data-was="">
                    <b>{bill.counts[0][0]}</b>
                    <em>{bill.counts[0][1]}</em>
                  </span>
                  <span data-now="">
                    <b>{bill.counts[1][0]}</b>
                    <em>{bill.counts[1][1]}</em>
                  </span>
                </span>
                <span className={s.swap}>
                  <span data-was="">
                    <b>24×7</b>
                    <em>Running</em>
                  </span>
                  <span data-now="">
                    <b>${(bill.before - bill.after).toLocaleString("en-US")}</b>
                    <em>Less</em>
                  </span>
                </span>
              </div>
            </div>

            {/* The four points. */}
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
