import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import type { Feature } from "@/content/features";
import { Rich } from "./FeatureStory";
import k from "./StoryKit.module.scss";

// Parts for the feature pages' own-design sections (QmStory, DiStory): a drawing stage scaled
// to its column, the section title and its paragraphs, and the shared layouts (in `k`).

export { k };
export type Sec = Feature["sections"][number];

export const vars = (o: Record<string, string | number>) => o as CSSProperties;

/** Absolute placement in stage pixels. */
export const at = (x: number, y: number, w?: number, h?: number, extra?: Record<string, string | number>) =>
  vars({ left: x, top: y, ...(w !== undefined && { width: w }), ...(h !== undefined && { height: h }), ...extra });

/**
 * A drawing on a w × h stage, scaled to its column. It is one image for assistive tech, and it
 * carries `data-io`, so it gets `data-in` once it scrolls into view.
 */
export function Stage({
  w,
  h,
  label,
  className,
  children,
  io = "top 80%",
  extra,
  css,
}: {
  w: number;
  h: number;
  label: string;
  className?: string;
  children: ReactNode;
  io?: string;
  extra?: Record<string, string>;
  css?: Record<string, string | number>;
}) {
  return (
    <div className={`${k.stage} ${className ?? ""}`} style={vars({ "--w": w, "--h": h, ...css })} role="img" aria-label={label} data-io={io} {...extra}>
      <div className={k.inner} aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function Title({ sec, className }: { sec: Sec; className?: string }) {
  return (
    <SplitHeading className={`${k.title} ${className ?? ""}`}>
      {sec.title[0]} <em>{sec.title[1]}</em>
    </SplitHeading>
  );
}

export function Body({ sec }: { sec: Sec }) {
  return (
    <>
      {sec.body.map((p) => (
        <Reveal key={p} delay={0.05} y={28} rotateX={0}>
          <Rich text={p} />
        </Reveal>
      ))}
    </>
  );
}
