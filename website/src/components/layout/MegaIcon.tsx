// The mega menu's line icons (24 by 24), one per page, found by the page's address. Every
// path has a length of 1, so hovering a link can draw its icon again.
const ICONS: Record<string, string[]> = {
  // Platform
  "/platform/": ["M12 3.5 3.5 8l8.5 4.5L20.5 8z", "M3.5 12l8.5 4.5 8.5-4.5", "M3.5 16l8.5 4.5 8.5-4.5"],
  "/platform/workflow-designer/": ["M4 4.5h6v5H4z", "M14 14.5h6v5h-6z", "M7 9.5v4a3 3 0 0 0 3 3h4"],
  "/platform/quantum-machines/": ["M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2z", "M4.5 7.2 12 11.4l7.5-4.2", "M12 11.4V21"],
  "/platform/data-integration/": ["M5 4c0 5 7 4.5 7 9.5V20", "M19 4c0 5-7 4.5-7 9.5", "M9 17l3 3 3-3"],
  "/platform/scheduling/": ["M5 5.5h14v14H5z", "M5 10h14", "M9 3.5v4", "M15 3.5v4", "M12 12.8v2.7l2 1.2"],
  "/platform/quantumloop/": ["M17 3.5l3 3-3 3", "M20 6.5H8a4 4 0 0 0-4 4v1", "M7 20.5l-3-3 3-3", "M4 17.5h12a4 4 0 0 0 4-4v-1"],
  "/platform/nested-workflows/": ["M3.5 3.5h17v17h-17z", "M7.5 7.5h9v9h-9z", "M10.7 10.7h2.6v2.6h-2.6z"],
  "/platform/monitoring/": ["M3 12h4l2.5-7 5 14L17 12h4"],
  "/platform/security/": ["M12 3 5 5.8v5.4c0 4.4 2.9 7.9 7 9.8 4.1-1.9 7-5.4 7-9.8V5.8z", "M9 12l2.2 2.2 4-4.2"],
  // Solutions
  "/solutions/hospitality/": ["M5 20.5V5.5L13 3v17.5", "M13 9h6v11.5", "M3 20.5h18", "M8 8.5h2", "M8 12h2", "M8 15.5h2", "M15.6 12.5h.9", "M15.6 16h.9"],
  "/solutions/healthcare/": ["M12 20S4 15.2 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3C20 15.2 12 20 12 20z", "M7.6 12h2.2l1.4-2.6 1.8 4.2 1.2-1.6h2.2"],
  "/solutions/retail/": ["M5.5 8h13l1 12.5h-15z", "M9 10.8V7a3 3 0 0 1 6 0v3.8"],
  "/solutions/financial-services/": ["M4 20.5h16", "M12 3.8 4.5 9.5h15z", "M7 12.5v5", "M12 12.5v5", "M17 12.5v5"],
  "/solutions/manufacturing/": ["M3.5 20.5v-11l5.6 4v-4l5.6 4v-4l5.8 4.2v6.8z", "M8 17h1.4", "M13.4 17h1.4"],
  "/solutions/education/": ["M12 5 2.5 9.5 12 14l9.5-4.5z", "M6.5 11.8V16c1.6 1.6 3.4 2.3 5.5 2.3s3.9-.7 5.5-2.3v-4.2", "M21.5 9.5V15"],
};

// (`x`, `y` and `size` place it inside another drawing.)
export function MegaIcon({ href, x, y, size }: { href: string; x?: number; y?: number; size?: number }) {
  const paths = ICONS[href];
  if (!paths) return null;
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}
