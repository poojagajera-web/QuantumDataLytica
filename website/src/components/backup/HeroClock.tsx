"use client";

import { useEffect, useRef } from "react";

const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" });

/** Live local time at the Grapevine, TX office (written to the DOM, no re-renders). */
export function HeroClock({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tick = () => {
      if (ref.current) ref.current.textContent = `${fmt.format(new Date())} CT`;
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      --:-- CT
    </span>
  );
}
