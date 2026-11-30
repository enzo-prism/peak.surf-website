import { usePlatform } from "./usePlatform";

/**
 * Apple's official "Download on the App Store" badge (black, US English),
 * from Apple's marketing toolbox. Apple's guidelines: show it at 40px tall or
 * more, keep clear space around it, and never recolor or redraw it. Wrap it
 * in an AppStoreLink; the alt text gives the link its accessible name.
 */
export function AppStoreBadge({ className = "h-[52px]" }: { className?: string }) {
  return (
    <img
      src="/app-store-badge.svg"
      alt="Download Peak on the App Store"
      width="120"
      height="40"
      className={`w-auto ${className}`}
    />
  );
}

/**
 * A QR code that opens Peak's App Store listing, for visitors on a computer.
 * Shown from the `lg` breakpoint up. Regenerate public/app-store-qr.svg if the
 * App Store ID changes (see AGENTS.md).
 */
export function AppStoreQr({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="hidden items-center gap-4 text-left lg:flex">
      <img
        src="/app-store-qr.svg"
        alt="QR code that opens Peak on the App Store"
        width="88"
        height="88"
        loading="lazy"
        className="h-[88px] w-[88px] rounded-xl bg-white p-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
      />
      <p className="t-caption m-0 max-w-[10rem]" style={{ color: tone === "light" ? "var(--ink-2)" : "var(--night-ink-2)" }}>
        On a computer? Scan with your iPhone or iPad camera to get Peak.
      </p>
    </div>
  );
}

/** Tells Android visitors where to download Peak. Renders nothing elsewhere. */
export function AndroidNote({ tone = "light" }: { tone?: "light" | "dark" }) {
  const platform = usePlatform();
  if (platform !== "android") return null;

  return (
    <p
      role="note"
      className="t-caption mx-auto mt-5 max-w-md rounded-2xl px-4 py-3 text-left"
      style={
        tone === "light"
          ? { background: "var(--paper-2)", color: "var(--ink)" }
          : { background: "rgba(255,255,255,0.1)", color: "var(--night-ink)" }
      }
    >
      Peak is available for iPhone and iPad. Open this page on either device to download it from the App Store.
    </p>
  );
}
