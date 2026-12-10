import type { SVGProps } from "react";

export type IconName =
  | "activity"
  | "arrow"
  | "calendar"
  | "chart"
  | "check"
  | "clock"
  | "close"
  | "cloud"
  | "drop"
  | "fire"
  | "grid"
  | "home"
  | "leaf"
  | "lock"
  | "moon"
  | "pause"
  | "play"
  | "plus"
  | "refresh"
  | "spark"
  | "target"
  | "trash"
  | "wind";

const paths: Record<IconName, string> = {
  activity: "M3 12h4l3-8 4 16 3-8h4",
  arrow: "M7 17 17 7M7 7h10v10",
  calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z",
  chart: "M3 3v18h18M8 15l4-4 4 3 5-7",
  check: "m5 12 4 4L19 6",
  clock: "M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  close: "m18 6-12 12M6 6l12 12",
  cloud: "M7 18a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18.5 12h.5a3 3 0 1 1 0 6Z",
  drop: "M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z",
  fire: "M12 22a7 7 0 0 0 7-7c0-3-2-5-5-8 0 3-1 4-2 5 0-5-2-8-5-10 1 5-3 8-3 13a8 8 0 0 0 8 7Z",
  grid: "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1Z",
  leaf: "M20 4c-9 0-15 4-15 11a5 5 0 0 0 5 5c7 0 11-7 10-16ZM5 20c2-5 5-8 10-11",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z",
  pause: "M8 5h3v14H8zM15 5h3v14h-3z",
  play: "m8 5 12 7-12 7z",
  plus: "M12 5v14m-7-7h14",
  refresh:
    "M20 7v5h-5M4 17v-5h5m-4-3a8 8 0 0 1 13-3l2 2M4 15l2 2a8 8 0 0 0 13-3",
  spark:
    "m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Zm7 12 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z",
  target:
    "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01",
  trash: "M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6",
  wind: "M3 8h13a3 3 0 1 0-3-3M2 12h17a3 3 0 1 1-3 3M4 16h6a3 3 0 1 1-3 3",
};

export function Icon({
  name,
  size = 18,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
    >
      <circle cx="16" cy="16" r="13.5" stroke="#B6A1F4" strokeWidth="1.5" />
      <ellipse
        cx="16"
        cy="16"
        rx="13.5"
        ry="5.5"
        stroke="#8ADCCB"
        strokeWidth="1.5"
        transform="rotate(-42 16 16)"
      />
      <circle cx="16" cy="16" r="3" fill="#F4C990" />
    </svg>
  );
}
