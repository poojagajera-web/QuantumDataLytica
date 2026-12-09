"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/feature/icons";
import s from "./Retail.module.scss";

type Mode = { icon: IconName; name: string; label: string };

const MODES: Mode[] = [
  { icon: "clock", name: "On a timetable", label: "Illustration: a day with three scheduled runs, at 06:00, 12:00 and 18:00." },
  { icon: "bolt", name: "From an event", label: "Illustration: a new export arrives, and the workflow runs." },
  { icon: "link", name: "After another workflow", label: "Illustration: one workflow collects the exports; when it finishes, the next prepares the comparison." },
];

const HOURS = ["00:00", "06:00", "12:00", "18:00", "24:00"];

/**
 * Retail's cadence picker: the three ways a workflow can start, each drawn as a small scene.
 * It moves on by itself every few seconds until someone chooses.
 */
export function RetailCadence() {
  const [i, setI] = useState(0);
  const held = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const r = root.current?.getBoundingClientRect();
      if (held.current || !r || r.bottom < 0 || r.top > innerHeight) return;
      setI((n) => (n + 1) % MODES.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const m = MODES[i];
  return (
    <div ref={root} className={s.cadence}>
      <div className={s.seg} role="tablist" aria-label="How a workflow can start">
        {MODES.map((x, n) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            id={`rt-tab-${n}`}
            aria-selected={n === i}
            aria-controls="rt-panel"
            className={s.segBtn}
            onClick={() => {
              held.current = true;
              setI(n);
            }}
          >
            <Icon name={x.icon} />
            {x.name}
          </button>
        ))}
        <span className={s.segThumb} style={{ translate: `${i * 100}% 0` }} aria-hidden="true" />
      </div>

      <div id="rt-panel" role="tabpanel" aria-labelledby={`rt-tab-${i}`} className={s.stage} key={m.name}>
        <div role="img" aria-label={m.label} className={s.scene}>
          {i === 0 && (
            <div className={s.day}>
              <div className={s.dayTrack}>
                {[25, 50, 75].map((x, n) => (
                  <span key={x} className={s.dayRun} style={{ left: `${x}%`, animationDelay: `${n * 0.25}s` }}>
                    <Icon name="play" />
                  </span>
                ))}
                <span className={s.dayNow} />
              </div>
              <div className={s.dayHours}>
                {HOURS.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </div>
          )}
          {i === 1 && (
            <div className={s.chain}>
              <span className={s.node}>
                <Icon name="file" />
                <span>
                  <b>A new export arrives</b>
                  <small>Store sales file</small>
                </span>
              </span>
              <span className={s.wire} />
              <span className={s.node} data-on="">
                <Icon name="bolt" />
                <span>
                  <b>The workflow runs</b>
                  <small>Started by the event</small>
                </span>
              </span>
            </div>
          )}
          {i === 2 && (
            <div className={s.chain}>
              <span className={s.node}>
                <Icon name="check" />
                <span>
                  <b>Collect the exports</b>
                  <small>Workflow finished</small>
                </span>
              </span>
              <span className={s.wire} />
              <span className={s.node} data-on="">
                <Icon name="table" />
                <span>
                  <b>Prepare the comparison</b>
                  <small>Runs next</small>
                </span>
              </span>
            </div>
          )}
        </div>
        <p className={s.stageNote}>Illustration: the right cadence depends on your systems and available connections</p>
        <span className={s.segProgress} data-held={held.current ? "" : undefined} />
      </div>
    </div>
  );
}
