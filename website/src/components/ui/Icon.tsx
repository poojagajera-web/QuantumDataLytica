const PATHS = {
  building: "M4 21V5.5L12 3l8 2.5V21M3 21h18M9.5 21v-4h5v4M8 8h1.5M8 11.5h1.5M14.5 8H16M14.5 11.5H16",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 12.5h6M10 16h6",
  sheet: "M4 4h16v16H4zM4 9.5h16M4 15h16M10 4v16",
  note: "M9 3.5h6v3H9zM7 5H5.5v15.5h13V5H17M8.5 11.5h7M8.5 15h4.5",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.6.8 2.7 2.6 3 5.2",
  coin: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM14.6 9.4c-.5-1-1.5-1.6-2.7-1.6-1.6 0-2.7.9-2.7 2 0 2.8 5.7 1.4 5.7 4.3 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.6-2.9-1.6M12 6.2v1.6M12 16.2v1.6",
  pin: "M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6Z",
  spark: "M6 3h8l4 4v4.5M6 3v18h6.5M14 3v4h4M9 11h5M9 14.5h3M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z",
  merge: "M4 4.5l8 7 8-7M12 11.5V21M8.5 17.5 12 21l3.5-3.5",
  gauge: "M4.2 17.5a8.5 8.5 0 1 1 15.6 0M12 13.2l4.2-4.2M12 14.6a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z",
  target: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01",
  check: "M5 12.5l4.2 4.2L19 7",
  x: "M6.5 6.5l11 11M17.5 6.5l-11 11",
  repeat: "M16.5 3l3 3-3 3M4.5 11V9.5a3.5 3.5 0 0 1 3.5-3.5h11.5M7.5 21l-3-3 3-3M19.5 13v1.5a3.5 3.5 0 0 1-3.5 3.5H4.5",
  arrowDown: "M12 4v16M6 14l6 6 6-6",
  chart: "M4 20V10M10 20V4M16 20v-7M21 20H3",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z",
  bolt: "M13.5 2.5 5 13.5h6.5l-1 8 8.5-11h-6.5l1-8Z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className, strokeWidth = 1.6 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
