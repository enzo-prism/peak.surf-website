// Line icons drawn to sit beside SF Pro text: 1.6px strokes, round caps.
// Decorative; every icon is aria-hidden and paired with visible text.

type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function Chevron({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 8 13" className={className} aria-hidden="true" focusable="false">
      <path d="M1.5 1.5 6.5 6.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeft({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 8 13" className={className} aria-hidden="true" focusable="false">
      <path d="M6.5 1.5 1.5 6.5l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRight({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 8 13" className={className} aria-hidden="true" focusable="false">
      <path d="M1.5 1.5 6.5 6.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDown({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 13 8" className={className} aria-hidden="true" focusable="false">
      <path d="M1.5 1.5 6.5 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PersonOff({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <circle cx="16" cy="11" r="5" />
      <path d="M6.5 26.5c1.4-5 5-7.5 9.5-7.5s8.1 2.5 9.5 7.5" />
      <path d="M4 4l24 24" />
    </svg>
  );
}

export function Megaphone({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M5 13.5v5a1.5 1.5 0 0 0 1.5 1.5H10l9 5.5V6.5L10 12H6.5A1.5 1.5 0 0 0 5 13.5Z" />
      <path d="M23.5 11.5c1.4 1.2 2.2 2.8 2.2 4.5s-.8 3.3-2.2 4.5" />
      <path d="M3.5 3.5l25 25" />
    </svg>
  );
}

export function PhoneLock({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <rect x="8.5" y="3" width="15" height="26" rx="3.5" />
      <path d="M13.5 6h5" />
      <rect x="12.5" y="16" width="7" height="5.5" rx="1.2" />
      <path d="M13.8 16v-1.6a2.2 2.2 0 0 1 4.4 0V16" />
    </svg>
  );
}

export function FolderCheck({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M4 9.5A2.5 2.5 0 0 1 6.5 7h5.6l2.6 3h10.8a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 25.5 26h-19A2.5 2.5 0 0 1 4 23.5Z" />
      <path d="m12 18 3 3 5.5-5.5" />
    </svg>
  );
}

export function Mail({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <rect x="4" y="7" width="24" height="18" rx="3" />
      <path d="m5 9 11 8.5L27 9" />
    </svg>
  );
}

export function Timer({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <circle cx="16" cy="18" r="10" />
      <path d="M16 12v6l3.5 2.5M13 4h6" />
    </svg>
  );
}

export function Flashlight({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M11 4h10v5l-2.5 4v14a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5V13L11 9Z" />
      <path d="M11 9h10M16 17v3" />
    </svg>
  );
}

export function Moon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M25 19.5A10 10 0 0 1 12.5 7a10 10 0 1 0 12.5 12.5Z" />
    </svg>
  );
}

export function Camera({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} {...base}>
      <path d="M5 11.5A2.5 2.5 0 0 1 7.5 9h3l2-3h7l2 3h3a2.5 2.5 0 0 1 2.5 2.5v12A2.5 2.5 0 0 1 24.5 26h-17A2.5 2.5 0 0 1 5 23.5Z" />
      <circle cx="16" cy="17" r="4.5" />
    </svg>
  );
}

/** A padlock filled with the Peak ocean gradient, for privacy headers. */
export function GradientLock({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="peak-lock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f8bff" />
          <stop offset="0.5" stopColor="#2bb8d6" />
          <stop offset="1" stopColor="#38d39f" />
        </linearGradient>
      </defs>
      <path d="M22 31v-8a14 14 0 0 1 28 0v8" fill="none" stroke="url(#peak-lock)" strokeWidth="6" strokeLinecap="round" />
      <rect x="12" y="30" width="48" height="36" rx="9" fill="url(#peak-lock)" />
      <circle cx="36" cy="45" r="4.5" fill="#fff" />
      <path d="M36 48v7" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
