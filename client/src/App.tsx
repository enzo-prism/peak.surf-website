import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { AndroidNote, AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { Chevron, ChevronLeft, ChevronRight, FolderCheck, Megaphone, PersonOff, PhoneLock } from "@/components/Icons";
import { ChevronLink, Device, DownloadBlock, PageShell } from "@/components/Kit";
import { featuredFaqItems } from "@/content/faq";
import type { ScreenKey } from "@/content/screens";
import { hrefFor } from "@/seo/routes";
import { APP_VERSION, MIN_IOS } from "@/site";

type Highlight = {
  eyebrow: string;
  title: ReactNode;
  href: string;
  theme?: "dark" | "ocean";
  screen?: ScreenKey;
  visual?: ReactNode;
};

const highlights: Highlight[] = [
  {
    eyebrow: "Log",
    title: "Save a surf with just a spot name.",
    href: hrefFor("journal"),
    screen: "log",
  },
  {
    eyebrow: "Best Window Today",
    title: (
      <>
        Know when your break tends to work.<sup>2</sup>
      </>
    ),
    href: hrefFor("windows"),
    theme: "ocean",
    visual: <WindowChart />,
  },
  {
    eyebrow: "History",
    title: "Find any session by spot, board, or buddy.",
    href: `${hrefFor("features")}#history`,
    screen: "history",
  },
  {
    eyebrow: "Quiver",
    title: "See which board works where.",
    href: hrefFor("boards"),
    screen: "quiver",
  },
  {
    eyebrow: "Stats",
    title: "Streaks, goals, and your surf in numbers.",
    href: hrefFor("stats"),
    screen: "stats",
  },
  {
    eyebrow: "Year in Review",
    title: "Relive the whole season.",
    href: `${hrefFor("features")}#history`,
    theme: "dark",
    screen: "yearInReview",
  },
];

const privacyPoints = [
  { icon: PersonOff, title: "No account", body: "Start logging right away. There is no sign-up and no profile." },
  { icon: Megaphone, title: "No ads or tracking", body: "The app has no ads, no analytics, and no tracking SDKs." },
  {
    icon: PhoneLock,
    title: "On your device",
    body: "Sessions, spots, gear, photos, and videos stay on your iPhone or iPad.",
  },
  {
    icon: FolderCheck,
    title: "Backups you control",
    body: "Export to JSON or CSV, or save a verified backup to Files.",
  },
];

const sunset =
  "https://res.cloudinary.com/dhqpqfw6w/image/upload/c_crop,h_0.8,g_north/f_auto,q_auto,w_2000/v1768584769/Frame_30_odkhgc.webp";

const footnotes: ReactNode[] = [
  "Screens show Peak with fictional sample surf data.",
  "Best Window Today appears only when your rated sessions at a break support it. The chart shown is illustrative.",
  <>
    Ride estimates need a surfing workout with a GPS route saved to Apple Health, for example one recorded with a
    workout app on Apple Watch. Peak has no Watch app. Figures are calculated on iPhone and can be edited.{" "}
    <a className="link" href={hrefFor("appleWatch")}>
      How Apple Watch surf tracking works
    </a>
  </>,
  "The Dynamic Island is available on supported iPhone models.",
];

function App() {
  return (
    <PageShell
      current="home"
      cta={<AppStoreLink location="home_header" />}
      stickyBar={<AppStoreLink location="home_sticky_bar" />}
      footnotes={footnotes}
    >
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-wave" src="/journal-swell.webp" width="1120" height="746" alt="" />
        <div className="hero-copy">
          <p className="hero-eyebrow rise">
            <svg width="34" height="18" viewBox="0 0 34 18" fill="none" aria-hidden="true">
              {[5, 12].map((y) => (
                <path
                  key={y}
                  d={`M1 ${y} q4 -4 8 0 t8 0 t8 0 t8 0`}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </svg>
            Peak Surf
          </p>
          <h1 id="hero-title" className="hero-title rise rise-1">
            Your private{" "}
            <br />
            surf journal.
          </h1>
          <p className="hero-sub rise rise-2">
            Download peak.surf free on iPhone and iPad. Log your sessions, compare boards and see which conditions work at your break.
          </p>
          <div className="hero-actions rise rise-3">
            <AppStoreLink location="home_hero" data-download-cta className="app-badge-link">
              <AppStoreBadge className="h-[50px]" />
            </AppStoreLink>
            <a href="#highlights" className="explore">
              Explore Peak
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M10 2v15m-6-6 6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
          <p className="hero-meta rise rise-3">No account · No ads · Stored on your device</p>
        </div>
        <ScreenPreview />
      </section>

      <section id="highlights" className="highlights" aria-labelledby="highlights-title">
        <Gallery label="Peak highlights">
          {highlights.map((item) => (
            <li key={item.eyebrow}>
              <a
                href={item.href}
                className={`gcard ${item.theme === "dark" ? "is-dark" : item.theme === "ocean" ? "is-ocean" : ""}`}
              >
                <div className="gcard-copy">
                  <p className="gcard-eyebrow">{item.eyebrow}</p>
                  <h3 className="gcard-title t-card">{item.title}</h3>
                </div>
                <div className="gcard-visual">
                  {item.screen ? (
                    <div className="gcard-phone">
                      <Device screen={item.screen} sizes="(max-width: 734px) 212px, 250px" decorative />
                    </div>
                  ) : (
                    item.visual
                  )}
                </div>
                <span className="gcard-more" aria-hidden="true">
                  <Chevron />
                </span>
              </a>
            </li>
          ))}
        </Gallery>
      </section>

      <section className="session-story theme-dark" aria-labelledby="health-title">
        <img
          src={sunset}
          srcSet={[800, 1200, 1600, 2000].map((w) => `${sunset.replace("w_2000", `w_${w}`)} ${w}w`).join(", ")}
          sizes="100vw"
          alt=""
          width="2000"
          height="1600"
          loading="lazy"
          decoding="async"
        />
        <div className="story-copy" data-reveal>
          <p className="section-label">Apple Watch and Apple Health</p>
          <h2 id="health-title" className="t-headline">
            How long was that ride?<sup>3</sup>
          </h2>
          <p className="t-intro">
            Record a GPS surfing workout with a separate app on Apple Watch. With your permission, Peak reads the route from Apple Health
            and estimates your rides on iPhone. You can edit every estimate.
          </p>
          <ChevronLink href={hrefFor("appleWatch")}>How Apple Watch surf tracking works</ChevronLink>
        </div>
        <div className="sample" data-reveal>
          <p>Trestles · Sample session</p>
          <dl>
            <HealthStat label="Waves" value="18" />
            <HealthStat label="Top speed" value="19" unit="mph" />
            <HealthStat label="Longest ride" value="34" unit="s" />
            <HealthStat label="In the water" value="1:35" unit="h" />
          </dl>
        </div>
      </section>

      <section className="home-pair system-story" aria-labelledby="system-title">
        <div data-reveal>
          <p className="section-label">On iPhone</p>
          <h2 id="system-title" className="t-headline">
            Time your surf on iPhone.
          </h2>
          <p className="t-intro">
            No Watch needed. Start an elapsed-time timer from Control Center or ask Siri. Check it on the Lock Screen or in the Dynamic Island.
            <sup>4</sup> Back on shore, a widget shows your streak and last surf.
          </p>
          <ChevronLink href={hrefFor("features") + "#tracking"}>Compare ways to log a surf</ChevronLink>
        </div>
        <div className="activity-demo" aria-hidden="true" data-reveal>
          <div className="island">
            <img src="/apple-touch-icon.png" alt="" width="32" height="32" />
            <span className="island-time">1:12:08</span>
          </div>
          <div className="live-activity">
            <div className="live-activity-row">
              <img src="/apple-touch-icon.png" alt="" width="38" height="38" />
              <div>
                <div className="live-activity-name">Trestles</div>
                <div className="live-activity-sub">Session in progress</div>
              </div>
              <div className="live-activity-time">1:12:08</div>
            </div>
            <div className="live-activity-bar" />
          </div>
        </div>
      </section>

      <section className="home-pair privacy-story" aria-labelledby="privacy-title">
        <div data-reveal>
          <p className="section-label">Privacy</p>
          <h2 id="privacy-title" className="t-headline">
            Your spots stay yours.
          </h2>
          <p className="t-intro">Your journal lives on your device. There’s no Peak server and no public feed.</p>
          <nav className="grid justify-items-start" aria-label="Your data">
            <ChevronLink href={hrefFor("backup")}>Back up your surf log</ChevronLink>
            <ChevronLink href={hrefFor("privacy")}>Read the privacy policy</ChevronLink>
          </nav>
        </div>
        <div className="privacy-grid">
          {privacyPoints.map((point, index) => (
            <div key={point.title} className="privacy-point" data-reveal={String(index + 1)}>
              <point.icon />
              <h3 className="t-label">{point.title}</h3>
              <p className="t-body">{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="faq" className="home-pair home-faq" aria-labelledby="faq-title">
        <div data-reveal>
          <p className="section-label">FAQ</p>
          <h2 id="faq-title" className="t-headline">
            Questions about Peak Surf
          </h2>
          <ChevronLink href={hrefFor("faq")}>Read all questions</ChevronLink>
          <nav className="guide-links" aria-label="Surf guides">
            <ChevronLink href={hrefFor("journal")}>Free surf journal template</ChevronLink>
            <ChevronLink href={hrefFor("stats")}>Surf stats calculator</ChevronLink>
            <ChevronLink href={hrefFor("boards")}>How to compare surfboards</ChevronLink>
            <ChevronLink href={hrefFor("wind")}>Is the wind offshore? Try the calculator</ChevronLink>
            <ChevronLink href={hrefFor("windows")}>How to find your best time to surf</ChevronLink>
          </nav>
        </div>
        <div className="faq-list" data-reveal>
          {featuredFaqItems.map((item, index) => (
            <details key={item.id} className="faq-item" open={index === 0}>
              <summary className="faq-summary">
                <h3 className="t-eyebrow">{item.question}</h3>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-answer t-body">
                <p>{item.answer}</p>
                {item.link && (
                  <ChevronLink href={item.link.href} className="mt-1">
                    {item.link.label}
                  </ChevronLink>
                )}
              </div>
            </details>
          ))}
        </div>
      </section>

      <DownloadBlock
        title="Log your next surf."
        intro={
          <>
            Peak {APP_VERSION} is free for iPhone and iPad.
            <br />
            Requires iOS or iPadOS {MIN_IOS} or later.
          </>
        }
        badge={
          <AppStoreLink location="home_footer_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        }
        qr={<AppStoreQr />}
        extra={<AndroidNote />}
      />
    </PageShell>
  );
}

const previews = [
  { screen: "session", label: "Session" },
  { screen: "history", label: "History" },
  { screen: "stats", label: "Stats" },
] as const;

function ScreenPreview() {
  const [selected, select] = useState<ScreenKey>("session");
  return (
    <div className="hero-preview rise">
      <div className="hero-stage" aria-live="polite">
        {previews.map(({ screen }) => (
          <div className="hero-phone" key={screen} aria-hidden={selected !== screen}>
            <Device screen={screen} sizes="(max-width: 734px) 224px, 288px" priority={screen === "session"} />
          </div>
        ))}
      </div>
      <div className="preview-picker" role="group" aria-label="Preview an app screen">
        {previews.map(({ screen, label }) => (
          <button key={screen} type="button" aria-pressed={selected === screen} onClick={() => select(screen)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function HealthStat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value}
        {unit && <small>{unit}</small>}
      </dd>
    </div>
  );
}

/** Horizontal card gallery with previous/next paddles. */
function Gallery({ label, children }: { label: string; children: ReactNode }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const element = scroller.current;
    if (!element) return;
    const max = element.scrollWidth - element.clientWidth;
    setEdges({ start: element.scrollLeft <= 4, end: element.scrollLeft >= max - 4 });
  }, []);

  useEffect(() => {
    const element = scroller.current;
    if (!element) return;
    update();
    element.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      element.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const page = (direction: 1 | -1) => {
    const element = scroller.current;
    const card = element?.querySelector("li");
    if (!element || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap || "20");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="gallery-head">
        <div data-reveal>
          <p className="section-label">Inside Peak</p>
          <h2 id="highlights-title" className="t-headline">
            What’s in a surf log?<sup>1</sup>
          </h2>
        </div>
        <div className="gallery-paddles">
          <button
            type="button"
            className="paddle"
            onClick={() => page(-1)}
            disabled={edges.start}
            aria-label="Previous"
          >
            <ChevronLeft />
          </button>
          <button type="button" className="paddle" onClick={() => page(1)} disabled={edges.end} aria-label="Next">
            <ChevronRight />
          </button>
        </div>
      </div>
      <ul ref={scroller} className="gallery" aria-label={label} tabIndex={0} role="list">
        {children}
      </ul>
      <div className="gallery-all">
        <ChevronLink href={hrefFor("features")}>See all features</ChevronLink>
      </div>
    </>
  );
}

/** Illustrative Best Window Today card: a tide curve with the window marked. */
function WindowChart() {
  return (
    <div className="window-chart" aria-hidden="true">
      <div className="window-chip">
        <span>
          Best window today
          <strong>6:40 – 8:10 AM</strong>
        </span>
      </div>
      <svg viewBox="0 0 320 150">
        <defs>
          <linearGradient id="window-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5ee6c1" stopOpacity="0.55" />
            <stop offset="1" stopColor="#5ee6c1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tide-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 80, 160, 240, 320].map((x) => (
          <path key={x} d={`M${x} 0V150`} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        ))}
        <rect x="88" y="0" width="22" height="150" rx="6" fill="url(#window-band)" />
        <path d="M0 96C30 70 52 40 90 40s62 62 100 74 60-40 90-60 30-10 40-8V150H0Z" fill="url(#tide-fill)" />
        <path
          d="M0 96C30 70 52 40 90 40s62 62 100 74 60-40 90-60 30-10 40-8"
          fill="none"
          stroke="#fff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="98" cy="40.6" r="6" fill="#5ee6c1" stroke="#0b3c5d" strokeWidth="3" />
      </svg>
      <div className="window-axis">
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
        <span>12 AM</span>
      </div>
    </div>
  );
}

export default App;
