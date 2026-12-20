import type React from "react";
import type { IconName } from "../../content/home";

const PATHS: Record<IconName | "arrow" | "tick" | "plus" | "mail", React.ReactNode> = {
  fork: (
    <>
      <path d="M7 3v18M4.5 3v5.5a2.5 2.5 0 0 0 5 0V3" />
      <path d="M17 21V3c-2 1.3-3 3.8-3 7 0 1.7 1.2 3 3 3" />
    </>
  ),
  boat: (
    <>
      <path d="M12 3v13M12 4.5 18 14h-6" />
      <path d="M12 7.5 7.5 14H12" />
      <path d="M3 17h18l-2 3.5H5z" />
    </>
  ),
  car: (
    <>
      <path d="M4 16.5v-3.2L6.2 8h11.6l2.2 5.3v3.2z" />
      <path d="M4 13.3h16" />
      <circle cx="7.5" cy="17.5" r="1.6" />
      <circle cx="16.5" cy="17.5" r="1.6" />
    </>
  ),
  dome: (
    <>
      <path d="M4 21V9.5L7 6l3 3.5V21M14 21V9.5L17 6l3 3.5V21" />
      <path d="M10 21v-5a2 2 0 0 1 4 0v5M3 21h18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="9" r="3.5" />
      <path d="M12 2.5v1.5M5.2 5.2l1 1M18.8 5.2l-1 1M3 12h1.5M19.5 12H21" />
      <path d="M3 17.5c2 0 2-1.4 4.5-1.4s2.5 1.4 4.5 1.4 2-1.4 4.5-1.4 2.5 1.4 4.5 1.4M3 21c2 0 2-1.4 4.5-1.4S10 21 12 21s2-1.4 4.5-1.4S19 21 21 21" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="m5.6 5.6 3.7 3.7M14.7 14.7l3.7 3.7M18.4 5.6l-3.7 3.7M9.3 14.7l-3.7 3.7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 19 6v5.5c0 4.6-3 7.9-7 9.5-4-1.6-7-4.9-7-9.5V6z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.4 2.6 2.6L16 9.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.4 2.6 3.7 5.6 3.7 9s-1.3 6.4-3.7 9c-2.4-2.6-3.7-5.6-3.7-9S9.6 5.6 12 3z" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4z" />
      <path d="m8.8 10.2 2 2 4.4-4.2" />
    </>
  ),
  train: (
    <>
      <rect x="6" y="3" width="12" height="13" rx="3" />
      <path d="M6 10h12M9.5 6.5h5" />
      <circle cx="9.3" cy="13" r=".9" />
      <circle cx="14.7" cy="13" r=".9" />
      <path d="m8.5 16-2.5 5M15.5 16l2.5 5M7.2 18.5h9.6" />
    </>
  ),
  home: (
    <>
      <path d="M4 11 12 4l8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  store: (
    <>
      <path d="M4 9.5 5.5 4h13L20 9.5" />
      <path d="M4 9.5c0 1.4 1.1 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.1 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1 2.5 2.6 2.5S20 10.9 20 9.5" />
      <path d="M5.5 12v8h13v-8M10 20v-4.5h4V20" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  tick: <path d="m5 12.5 4.2 4.2L19 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }: { name: keyof typeof PATHS; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {PATHS[name]}
    </svg>
  );
}
