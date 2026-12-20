// Line icons (red, reference style) — inline SVG, currentColor.
const PATHS = {
  building: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0",
  pin: "M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  phone: "M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  bed: "M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 21v-3m18 3v-3M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2",
  calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4m8-4v4",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21l5-2.5L17 21l-1.5-7M9.5 9l2 2 3.5-3.5",
  trees: "M7 21v-6m0 0a4 4 0 1 1 4-4M7 15a4 4 0 0 1-4-4 4 4 0 0 1 4-4 4 4 0 0 1 4 4M17 21v-5m0 0a3.5 3.5 0 1 1 3.5-3.5M17 16a3.5 3.5 0 0 1-3.5-3.5A3.5 3.5 0 0 1 17 9a3.5 3.5 0 0 1 3.5 3.5",
  chart: "M4 20V10m6 10V4m6 16v-8m4 8H2M14 6l4-3 3 3",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M17.5 14.5a6.5 6.5 0 0 1 4 5.5",
  diamond: "M7 4h10l4 5-9 11L3 9zM3 9h18M12 20 8.5 9 12 4l3.5 5z",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4",
  leaf: "M5 19C5 10 11 4 20 4c0 9-5 15-14 15M5 19c3-6 7-10 12-12",
  home: "M3 11l9-7 9 7M5 9.5V21h14V9.5M10 21v-6h4v6",
  search: "M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM20 20l-4-4",
  download: "M12 4v11m0 0 4-4m-4 4-4-4M4 20h16",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  check: "M4 12.5 9.5 18 20 6.5",
  layers: "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5",
  shop: "M4 10v10h16V10M3 6l1.5-2h15L21 6c0 2-1.5 3.5-3.5 3.5S14 8 12 8s-3.5 1.5-5.5 1.5S3 8 3 6zM9 20v-6h6v6",
  bag: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2",
  school: "M12 4 2 9l10 5 10-5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6",
  hospital: "M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M3 21h18M12 7v6m-3-3h6",
  road: "M6 21 9 3m9 18L15 3M12 18v-2m0-3v-2m0-3V6",
  pool: "M2 17c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M2 21c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M8 15V5a2 2 0 0 1 4 0M14 15V5a2 2 0 0 1 4 0",
  gym: "M7 8v8m10-8v8M4 10v4m16-4v4M7 12h10",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",
  headset: "M4 13a8 8 0 0 1 16 0M4 13v3a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 2zM20 13v3a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 2zM17 18v1a3 3 0 0 1-3 3h-3",
  handshake: "M8 12l3.5 3.5a2 2 0 0 0 3 0L18 12M3 8l5-3 4 4 4-4 5 3-3 5-2-1.5M6 13l-2.5 2.5a2 2 0 0 0 3 3L9 16",
  crown: "M3 18h18M4 18 3 8l5.5 4L12 5l3.5 7L21 8l-1 10z",
  sofa: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v4H3zM5 21v-4m14 4v-4",
  expand: "M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5",
  star: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z",
  map: "M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14m6-12v14",
  key: "M14 10a4 4 0 1 0 4 4c.5 0 1-.1 1.4-.3L21 15v-3h-3v-3h-3.2A4 4 0 0 0 14 10zM11 13 4 20",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5m-5 4h5",
};
export default function Icon({ name, size = 26, className = "" }) {
  return (
    <svg
      className={"ah-icon " + className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name] || PATHS.building} />
    </svg>
  );
}
