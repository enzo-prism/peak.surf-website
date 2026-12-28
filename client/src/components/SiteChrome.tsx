import { cloneElement, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";

import { Chevron, ChevronDown } from "@/components/Icons";
import { hrefFor, type PageKey } from "@/seo/routes";
import { MAKER_NAME, MAKER_URL, SUPPORT_EMAIL } from "@/site";

// The sticky local nav, its phone menu, and the footer shared by every page.
// Each page passes its own AppStoreLink for the nav's Get button so every App
// Store link keeps a static, page-specific analytics `location` (enforced by
// scripts/check-analytics.mjs).

type NavItem = { key: PageKey; label: string };

const navItems: NavItem[] = [
  { key: "home", label: "Overview" },
  { key: "features", label: "Features" },
  { key: "appleWatch", label: "Apple Watch" },
  { key: "faq", label: "FAQ" },
  { key: "about", label: "About" },
];

const menuItems: NavItem[] = [
  ...navItems,
  { key: "journal", label: "Surf journal template" },
  { key: "changelog", label: "What’s New" },
  { key: "support", label: "Support" },
];

/** Footer directory. Every page is linked from here, site-wide. */
export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore Peak",
    items: [
      { key: "home", label: "Overview" },
      { key: "features", label: "Features" },
      { key: "appleWatch", label: "Apple Watch Surf Tracking" },
    ],
  },
  {
    title: "Learn",
    items: [
      { key: "journal", label: "Surf journal template" },
      { key: "boards", label: "Compare surfboards" },
      { key: "stats", label: "Surf stats calculator" },
      { key: "wind", label: "Surf wind calculator" },
      { key: "windows", label: "Find a surf window" },
    ],
  },
  {
    title: "About",
    items: [
      { key: "faq", label: "Questions and Answers" },
      { key: "changelog", label: "What’s New" },
      { key: "about", label: "About Peak" },
    ],
  },
  {
    title: "Help",
    items: [
      { key: "backup", label: "Backups and exports" },
      { key: "support", label: "Support" },
      { key: "privacy", label: "Privacy Policy" },
    ],
  },
];

const pageLabels: Partial<Record<PageKey, string>> = {
  features: "Features",
  appleWatch: "Apple Watch",
  journal: "Surf journal template",
  boards: "Compare surfboards",
  stats: "Surf stats",
  backup: "Backups and exports",
  wind: "Surf wind calculator",
  windows: "Find a surf window",
  faq: "FAQ",
  about: "About",
  changelog: "What’s New",
  privacy: "Privacy Policy",
  support: "Support",
  notFound: "Page Not Found",
};

export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      Skip to content
    </a>
  );
}

export function SiteHeader({
  current,
  cta,
}: {
  current?: PageKey;
  /** This page's AppStoreLink (static location). Rendered as the blue Get pill. */
  cta: ReactElement;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    if (current !== "home") return;
    const update = () => setAtTop(window.scrollY < 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [current]);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const root = document.documentElement;
    root.classList.add("menu-open");
    firstLinkRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !navRef.current) return;
      // Keep keyboard focus inside the nav and its open menu.
      const focusable = Array.from(
        navRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      root.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isMenuOpen]);

  return (
    <nav
      ref={navRef}
      className="localnav"
      aria-label="Peak"
      data-menu-open={isMenuOpen}
      data-over-wave={current === "home" && atTop && !isMenuOpen}
    >
      <div className="localnav-inner">
        <a href={hrefFor("home")} className="localnav-title" aria-current={current === "home" ? "page" : undefined}>
          <img src="/Transparent.png" alt="" width="46" height="46" />
          Peak
        </a>

        <div className="localnav-menu">
          <ul className="localnav-links" role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={hrefFor(item.key)}
                  className="localnav-link"
                  aria-current={item.key === current ? "page" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {cloneElement(cta, {
            className: "localnav-cta",
            "aria-label": "Get Peak on the App Store",
            children: (
              <span className="localnav-cta-pill">
                Get Peak
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 13 13 3M4 3h9v9"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            ),
          })}

          <button
            ref={toggleRef}
            type="button"
            className="localnav-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="localnav-sheet"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <ChevronDown />
          </button>
        </div>
      </div>

      <div id="localnav-sheet" className="localnav-sheet">
        <ul role="list">
          {menuItems.map((item, index) => (
            <li key={item.key}>
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                href={hrefFor(item.key)}
                aria-current={item.key === current ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
                <Chevron />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="localnav-backdrop" aria-hidden="true" onClick={() => setIsMenuOpen(false)} />
    </nav>
  );
}

export function SiteFooter({ current, footnotes = [] }: { current?: PageKey; footnotes?: ReactNode[] }) {
  const crumb = current && current !== "home" ? pageLabels[current] : undefined;
  const year = new Date().getUTCFullYear();

  return (
    <footer className="sitefooter">
      <div className="sitefooter-inner">
        {footnotes.length > 0 && (
          <ol className="footnotes" aria-label="Footnotes">
            {footnotes.map((note, index) => (
              <li key={index} id={`footnote-${index + 1}`} data-mark={index + 1}>
                {note}
              </li>
            ))}
          </ol>
        )}

        <div className="footer-breadcrumbs">
          <a href={hrefFor("home")} aria-label="Peak home">
            <img src="/apple-touch-icon.png" alt="" width="20" height="20" />
          </a>
          <Chevron />
          {crumb ? (
            <>
              <a href={hrefFor("home")}>Peak</a>
              <Chevron />
              <span aria-current="page">{crumb}</span>
            </>
          ) : (
            <span aria-current="page">Peak</span>
          )}
        </div>

        <nav className="footer-directory" aria-label="Footer">
          {footerNav.map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.items.map((item) => (
                  <li key={item.key}>
                    <a href={hrefFor(item.key)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`}>Email Support</a>
              </li>
              <li>
                <a href={MAKER_URL} target="_blank" rel="noreferrer">
                  Made by {MAKER_NAME}
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <p className="footer-shop">
          Peak is free on the App Store for iPhone and iPad. No account, no ads, and your surf history stays on your
          device.
        </p>

        <div className="footer-legal">
          <p style={{ margin: 0 }}>
            Copyright © {year} {MAKER_NAME}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <a href={hrefFor("privacy")}>Privacy Policy</a>
            <a href={hrefFor("support")}>Support</a>
            <a href={hrefFor("changelog")}>What’s New</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
