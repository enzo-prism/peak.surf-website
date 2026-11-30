import type { ReactElement, ReactNode } from "react";

import { Chevron } from "@/components/Icons";
import { MobileDownloadBar } from "@/components/MobileDownloadBar";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/SiteChrome";
import { screens, type ScreenKey } from "@/content/screens";
import type { PageKey } from "@/seo/routes";
import { useReveal } from "@/useReveal";

/**
 * Every page: skip link, sticky local nav, main, footer with footnotes, and
 * the phone download bar. Pass this page's own AppStoreLinks (static
 * analytics locations) as `cta` (nav Get button) and `stickyBar`.
 */
export function PageShell({
  current,
  cta,
  stickyBar,
  footnotes,
  children,
}: {
  current?: PageKey;
  cta: ReactElement;
  stickyBar: ReactElement;
  footnotes?: ReactNode[];
  children: ReactNode;
}) {
  const root = useReveal<HTMLDivElement>();
  return (
    <div ref={root} className="page">
      <SkipLink />
      <SiteHeader current={current} cta={cta} />
      <main id="main-content" tabIndex={-1} style={{ outline: "none" }}>
        {children}
      </main>
      <SiteFooter current={current} footnotes={footnotes} />
      <MobileDownloadBar link={stickyBar} />
    </div>
  );
}

/** "Learn more ›" style text link. */
export function ChevronLink({
  href,
  children,
  large = false,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  large?: boolean;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`link-chevron ${large ? "is-large" : ""} ${className}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <Chevron />
    </a>
  );
}

/** A real Peak screenshot in a titanium iPhone frame. */
export function Device({
  screen,
  sizes,
  priority = false,
  decorative = false,
  className = "",
}: {
  screen: ScreenKey;
  /** The rendered width of the screen, for srcset selection. */
  sizes: string;
  priority?: boolean;
  /** Hide from assistive tech when the same screen is described nearby. */
  decorative?: boolean;
  className?: string;
}) {
  const shot = screens[screen];
  return (
    <div className={`device-wrap ${className}`}>
      <div className={`device ${shot.dark ? "on-dark" : ""}`}>
        <div className={`device-screen ${shot.dark ? "is-dark" : ""}`}>
          <picture>
            <source type="image/webp" srcSet={`${shot.base}-660.webp 660w, ${shot.base}-990.webp 990w`} sizes={sizes} />
            <img
              src={`${shot.base}.png`}
              alt={decorative ? "" : shot.alt}
              width="1320"
              height="2868"
              sizes={sizes}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              {...(priority ? { fetchpriority: "high" } : {})}
            />
          </picture>
        </div>
      </div>
    </div>
  );
}

/** The Peak app icon with an iOS-style continuous corner. */
export function AppIcon({ className = "app-icon", size = 112 }: { className?: string; size?: number }) {
  return <img src="/favicon-256x256.png" alt="" width={size} height={size} className={className} />;
}

/** Centered page header for inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  center = false,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <header className={`page-hero wrap ${center ? "is-center" : ""}`}>
      {eyebrow && <p className="page-hero-eyebrow t-eyebrow rise">{eyebrow}</p>}
      <h1 className="t-headline rise rise-1">{title}</h1>
      {intro && <p className="t-intro rise rise-2">{intro}</p>}
      {children && <div className="rise rise-3">{children}</div>}
    </header>
  );
}

/**
 * The closing "get Peak" block: app icon, headline, App Store badge, and on
 * a computer, a QR code. Pass the page's badge link (static location).
 */
export function DownloadBlock({
  title,
  intro,
  badge,
  qr,
  extra,
  gray = false,
}: {
  title: ReactNode;
  intro: ReactNode;
  badge: ReactElement;
  qr?: ReactNode;
  extra?: ReactNode;
  gray?: boolean;
}) {
  return (
    <section className={`section download-block ${gray ? "bg-paper-2" : ""}`} aria-labelledby="download-title">
      <div className="wrap" data-reveal>
        <AppIcon />
        <h2 id="download-title" className="t-headline">
          {title}
        </h2>
        <p className="t-intro">{intro}</p>
        <div className="download-row">
          {badge}
          {qr}
        </div>
        {extra}
      </div>
    </section>
  );
}
