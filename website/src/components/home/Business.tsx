import { home } from "@/content/home";
import { BizDial } from "./BizDial";
import s from "./Business.module.scss";

/**
 * The bill, full screen: the end of the hero's story, where the dark story turns into light.
 * One instrument in the middle, a watch-grade dial, in a fine engraved scale. Above, the title;
 * below, the result in words.
 *
 * Live (Hero.tsx sets data-live on the story), the central tile of 02's dashboard opens to fill
 * the screen, its dial growing into this one with the bill on it as it is, and the scene builds
 * by scroll: the figure gives way to the mark, which builds in the middle of the dial and rises
 * to twelve as the bill runs down (the dial's four lume plots turning green with it), and it ends
 * on the result. Scrolling on, it closes back into the tile. Without JS (or with reduced motion)
 * it simply follows 02, solved.
 *
 * (Until 2026-12-31 the four points stood round the dial as plaques, each joined to its lume
 * plot by a thread that solved it: the story showed the same four points four times. They are
 * now shown once, on 02's dashboard, which turns them from limits into benefits.)
 */

const { bill } = home.connection;

const r2 = (n: number) => Math.round(n * 100) / 100;

// A fine scale engraved in the paper round the dial, like the outer ring of a watch.
const SCALE = Array.from({ length: 120 }, (_, i) => {
  const a = (i * 3 * Math.PI) / 180;
  const r1 = i % 5 === 0 ? 310 : 306;
  return `M${r2(Math.cos(a) * 300)} ${r2(Math.sin(a) * 300)}L${r2(Math.cos(a) * r1)} ${r2(Math.sin(a) * r1)}`;
}).join("");
// (The scale's box, round the dial's centre.)
const TW = 640;
const TH = 640;

export function Business() {
  return (
    <section className={s.biz} data-biz data-header="light" aria-labelledby="biz-title">
      {/* Live: the dark story dims behind the scene as it opens. */}
      <span className={s.scrim} data-biz-scrim aria-hidden="true" />
      <div className={s.clip} data-biz-clip>
        <div className={s.scene}>
          {/* The paper: cool porcelain, a faint white light from above, a faint green
              bloom behind the dial, and fine grain. */}
          <span className={s.paper} aria-hidden="true" />

          <header className={s.top} data-bz="title">
            <p className={s.eyebrow}>
              {/* Whose bill it is (user, 2026-12-04). */}
              <img src={bill.client.logo} alt={bill.client.name} width={352} height={54} />
              <span aria-hidden="true">·</span>
              {bill.name}
            </p>
            <h2 id="biz-title" className={s.title}>
              {bill.title[0]} <em>{bill.title[1]}</em>
            </h2>
          </header>

          {/* Everything round the dial is placed from its centre. */}
          <div className={s.orbit} data-bz-orbit>
            <svg
              className={s.threads}
              data-bz="threads"
              viewBox={`${-TW / 2} ${-TH / 2} ${TW} ${TH}`}
              width={TW}
              height={TH}
              aria-hidden="true"
            >
              <circle className={s.ring} r="300" />
              <path className={s.scale} d={SCALE} />
            </svg>

            <div className={s.dialBox}>
              <BizDial />
            </div>
          </div>

          <div className={s.decision} data-bz="dec">
            <span className={s.decShadow} aria-hidden="true" />
            <span className={s.decLabel}>
              <i aria-hidden="true" />
              The result
            </span>
            <p className={s.decText}>{bill.result}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
