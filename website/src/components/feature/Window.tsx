import type { ReactNode } from "react";
import s from "./Window.module.scss";

/**
 * The large window under a feature page's opening, as on /platform/: a product-style frame
 * whose scene is drawn on a 1440 × 440 stage and scaled to fit. It leans back at first and
 * stands up as the page scrolls (PlatformHero does that to anything with `data-window`).
 * The scene is illustrative, so it is hidden from assistive tech and described by `label`.
 */
export function FeatureWindow({
  kind,
  name,
  status,
  tone = "ok",
  label,
  children,
}: {
  kind: string;
  name: string;
  status: string;
  tone?: "ok" | "run" | "warn";
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className={s.window} data-window role="img" aria-label={label}>
      <div className={s.bar} aria-hidden="true">
        <span className={s.dots}>
          <i />
          <i />
          <i />
        </span>
        <p className={s.name}>
          <span>{kind}</span>
          {name}
        </p>
        <p className={s.status} data-tone={tone}>
          {status}
        </p>
      </div>
      <div className={s.canvas} aria-hidden="true">
        <div className={s.stage}>{children}</div>
      </div>
    </figure>
  );
}
