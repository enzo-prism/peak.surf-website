import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { AndroidNote, AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import {
  Chevron,
  ChevronLeft,
  ChevronRight,
  FolderCheck,
  GradientLock,
  Megaphone,
  PersonOff,
  PhoneLock,
  Timer,
  Flashlight,
  Camera,
} from "@/components/Icons";
import { AppIcon, ChevronLink, Device, DownloadBlock, PageShell } from "@/components/Kit";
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
    href: `${hrefFor("features")}#logging`,
    screen: "log",
  },
  {
    eyebrow: "Best Window Today",
    title: (
      <>
        Know when your break tends to work.<sup>2</sup>
      </>
    ),
    href: `${hrefFor("features")}#conditions`,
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
    href: `${hrefFor("features")}#quiver`,
    screen: "quiver",
  },
  {
    eyebrow: "Stats",
    title: "Streaks, goals, and your surf in numbers.",
    href: `${hrefFor("features")}#history`,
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
  { icon: PhoneLock, title: "On your device", body: "Sessions, spots, gear, photos, and videos stay on your iPhone or iPad." },
  { icon: FolderCheck, title: "Backups you control", body: "Export to JSON or CSV, or save a verified backup to Files." },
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
      {/* Hero ---------------------------------------------------------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <AppIcon className="hero-icon rise" size={84} />
          <p className="hero-eyebrow t-eyebrow rise">Peak</p>
          <h1 id="hero-title" className="hero-title t-hero rise rise-1">
            Every wave. Worth keeping.
          </h1>
          <p className="hero-sub t-intro rise rise-2">
            The private surf journal for iPhone and iPad. Log a session with just a spot name, learn when your break
            tends to work, and keep your history entirely yours.
          </p>
          <div className="hero-actions rise rise-3">
            <AppStoreLink location="home_hero" data-download-cta className="app-badge-link">
              <AppStoreBadge className="h-[48px]" />
            </AppStoreLink>
            <ChevronLink href={hrefFor("features")}>See all features</ChevronLink>
          </div>
          <p className="hero-meta t-caption rise rise-3">
            Free · No account · Requires iOS or iPadOS {MIN_IOS} or later
          </p>
          <AndroidNote />
        </div>

        <div className="hero-stage" aria-hidden="false">
          <div className="hero-phone is-side is-left">
            <Device screen="history" sizes="(max-width: 734px) 42vw, 262px" decorative />
          </div>
          <div className="hero-phone is-center">
            <Device screen="log" sizes="(max-width: 734px) 52vw, 300px" priority />
          </div>
          <div className="hero-phone is-side is-right">
            <Device screen="stats" sizes="(max-width: 734px) 42vw, 262px" decorative />
          </div>
          <div className="hero-fade" />
        </div>
      </section>

      {/* Highlights gallery ------------------------------------------- */}
      <section className="section bg-paper-2" aria-labelledby="highlights-title" style={{ paddingBottom: 96 }}>
        <div className="wrap" data-reveal>
          <h2 id="highlights-title" className="t-headline" style={{ margin: 0 }}>
            Get to know Peak.<sup>1</sup>
          </h2>
        </div>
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

      {/* Apple Watch + Apple Health ------------------------------------ */}
      <section className="section theme-dark" aria-labelledby="health-title">
        <div className="wrap">
          <div className="section-head is-center" data-reveal>
            <p className="t-eyebrow text-gradient" style={{ margin: "0 0 14px", display: "inline-block" }}>
              Apple Watch and Apple Health
            </p>
            <h2 id="health-title" className="t-headline" style={{ margin: 0 }}>
              The numbers help.
              <br />
              You get the final word.<sup>3</sup>
            </h2>
            <p className="t-lead">
              With your permission, Peak reads surfing workouts from Apple Health, including ones recorded on Apple
              Watch. From the GPS route it estimates{" "}
              <strong>wave count, top speed, longest ride, and paddle distance</strong>, right on your iPhone. Every
              number is labelled, and your correction always wins.
            </p>
          </div>

          <div className="health-stage">
            <dl className="health-stats is-left" data-reveal>
              <HealthStat label="Waves" value="18" detail="Counted from the route" />
              <HealthStat label="Top speed" value="19" unit="mph" detail="Your fastest wave" />
            </dl>
            <div className="health-phone" data-reveal="2">
              <Device screen="session" sizes="(max-width: 734px) 62vw, 320px" />
            </div>
            <dl className="health-stats" data-reveal="3">
              <HealthStat label="Longest ride" value="34" unit="s" detail="The longest single ride" />
              <HealthStat label="In the water" value="1:35" unit="h" detail="From the workout" />
            </dl>
          </div>

          <p className="t-caption" style={{ margin: "56px auto 0", textAlign: "center", color: "var(--night-ink-2)" }}>
            Sample session with fictional data.
          </p>
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <ChevronLink href={hrefFor("appleWatch")} large>
              How Apple Watch surf tracking works
            </ChevronLink>
          </div>
        </div>
      </section>

      {/* Built into iPhone --------------------------------------------- */}
      <section className="section bg-paper-2" aria-labelledby="system-title">
        <div className="wrap-wide wrap">
          <div className="section-head" data-reveal>
            <h2 id="system-title" className="t-headline" style={{ margin: 0 }}>
              Built right into iPhone.
            </h2>
            <p className="t-lead">
              Start a session from Control Center, follow it in the Dynamic Island, and check your streak at a glance.{" "}
              <strong>Peak is ready before you unlock.</strong>
            </p>
          </div>

          <div className="bento">
            <article className="tile tile-4 is-ocean" data-reveal>
              <h3 className="t-card" style={{ margin: 0 }}>
                Live Activity and the Dynamic Island.<sup>4</sup>
              </h3>
              <p className="tile-copy t-body">
                Start the elapsed-time timer and follow the session on the Lock Screen and in the Dynamic Island,
                without opening the app.
              </p>
              <div className="tile-visual" style={{ flexDirection: "column" }} aria-hidden="true">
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
            </article>

            <article className="tile tile-2" data-reveal="2">
              <h3 className="t-card" style={{ margin: 0 }}>
                Siri and Shortcuts.
              </h3>
              <p className="tile-copy t-body">Log a session, start or end one, or ask when you last surfed.</p>
              <div className="tile-visual" style={{ flexDirection: "column" }} aria-hidden="true">
                <div className="siri-orb" />
                <div className="siri-bubble">“When did I last surf?”</div>
              </div>
            </article>

            <article className="tile tile-2" data-reveal>
              <h3 className="t-card" style={{ margin: 0 }}>
                Widgets.
              </h3>
              <p className="tile-copy t-body">Your week streak and last session, right on the Home Screen.</p>
              <div className="tile-visual" aria-hidden="true">
                <div className="widget-stack">
                  <div className="widget">
                    <span className="widget-label">Streak</span>
                    <span>
                      <span className="widget-value">3</span>
                      <span className="widget-small" style={{ display: "block", marginTop: 4 }}>
                        weeks in a row
                      </span>
                    </span>
                  </div>
                  <div className="widget is-dark">
                    <span className="widget-label">Last surf</span>
                    <span>
                      <span style={{ display: "block", fontSize: 19, fontWeight: 600, lineHeight: 1.15 }}>Trestles</span>
                      <span className="widget-small" style={{ display: "block", marginTop: 4 }}>
                        Mon · ★★★★★
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </article>

            <article className="tile tile-2" data-reveal="2">
              <h3 className="t-card" style={{ margin: 0 }}>
                Control Center.
              </h3>
              <p className="tile-copy t-body">Start a session with one tap, without opening the app.</p>
              <div className="tile-visual" aria-hidden="true">
                <div className="control-grid">
                  <span className="control">
                    <Flashlight />
                  </span>
                  <span className="control">
                    <Timer />
                  </span>
                  <span className="control is-on">
                    <img src="/apple-touch-icon.png" alt="" width="36" height="36" />
                  </span>
                  <span className="control">
                    <Camera />
                  </span>
                </div>
              </div>
            </article>

            <article className="tile tile-2 is-dark" data-reveal="3">
              <h3 className="t-card" style={{ margin: 0 }}>
                Lock Screen.
              </h3>
              <p className="tile-copy t-body">See your streak and last session the moment you pick up your phone.</p>
              <div className="tile-visual" style={{ flexDirection: "column", gap: 14 }} aria-hidden="true">
                <span className="lock-time">9:41</span>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="lock-ring">
                    <svg viewBox="0 0 112 112">
                      <circle cx="56" cy="56" r="48" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="8" />
                      <circle
                        cx="56"
                        cy="56"
                        r="48"
                        fill="none"
                        stroke="url(#ring-gradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="301.6"
                        strokeDashoffset="90"
                      />
                      <defs>
                        <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#2f8bff" />
                          <stop offset="1" stopColor="#38d39f" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span>
                      <span className="lock-ring-value">3</span>
                      <span className="lock-ring-unit">WEEKS</span>
                    </span>
                  </span>
                  <span style={{ textAlign: "left" }}>
                    <span style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--night-ink-2)" }}>LAST SURF</span>
                    <span style={{ display: "block", marginTop: 2, fontSize: 17, fontWeight: 600 }}>Trestles</span>
                    <span style={{ display: "block", fontSize: 13, color: "var(--night-ink-2)" }}>Monday · 1h 35m</span>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Privacy ------------------------------------------------------- */}
      <section className="section" aria-labelledby="privacy-title">
        <div className="wrap">
          <div className="section-head is-center" data-reveal>
            <GradientLock className="privacy-glyph" />
            <h2 id="privacy-title" className="t-headline" style={{ margin: 0 }}>
              Your surf history.
              <br />
              Kept entirely yours.
            </h2>
            <p className="t-lead">
              Peak is private by design. There’s{" "}
              <strong>no account to create, no Peak server, and no tracking in the app.</strong> Your journal lives
              on your device, and only you decide when it leaves.
            </p>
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
          <div style={{ textAlign: "center", marginTop: 48 }} data-reveal>
            <ChevronLink href={hrefFor("privacy")} large>
              Read the privacy policy
            </ChevronLink>
          </div>
        </div>
      </section>

      {/* Cinematic photo ----------------------------------------------- */}
      <section className="cinema" aria-labelledby="sea-title">
        <img
          src={sunset}
          srcSet={[800, 1200, 1600, 2000].map((w) => `${sunset.replace("w_2000", `w_${w}`)} ${w}w`).join(", ")}
          sizes="100vw"
          alt="A surfer sitting on a board in the ocean at sunset, with hills on the horizon"
          width="2000"
          height="1600"
          loading="lazy"
          decoding="async"
        />
        <div className="cinema-copy wrap" data-reveal>
          <h2 id="sea-title" className="t-headline" style={{ margin: 0 }}>
            Less screen.
            <br />
            More sea.
          </h2>
          <p className="t-intro">
            Logging takes seconds, so you can put your phone away and get back in the water.
          </p>
        </div>
      </section>

      {/* FAQ ----------------------------------------------------------- */}
      <section id="faq" className="section bg-paper-2" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head-row" data-reveal>
            <h2 id="faq-title" className="t-headline" style={{ margin: 0, maxWidth: 640 }}>
              Good to know before you paddle out.
            </h2>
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
          <div style={{ marginTop: 28 }}>
            <ChevronLink href={hrefFor("faq")} large>
              Read all questions
            </ChevronLink>
          </div>
        </div>
      </section>

      <DownloadBlock
        title="Start your surf history today."
        intro={
          <>
            Peak {APP_VERSION} is free on the App Store. No account, no ads, and your history stays on your devices.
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

function HealthStat({ label, value, unit, detail }: { label: string; value: string; unit?: string; detail: string }) {
  return (
    <div className="health-stat">
      <dt>{label}</dt>
      <dd>
        <span className="health-number text-gradient">
          {value}
          {unit && <small>{unit}</small>}
        </span>
        <span className="health-detail">{detail}</span>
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
      <ul ref={scroller} className="gallery" aria-label={label} tabIndex={0} role="list">
        {children}
      </ul>
      <div className="gallery-paddles">
        <button type="button" className="paddle" onClick={() => page(-1)} disabled={edges.start} aria-label="Previous">
          <ChevronLeft />
        </button>
        <button type="button" className="paddle" onClick={() => page(1)} disabled={edges.end} aria-label="Next">
          <ChevronRight />
        </button>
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
        <path
          d="M0 96C30 70 52 40 90 40s62 62 100 74 60-40 90-60 30-10 40-8V150H0Z"
          fill="url(#tide-fill)"
        />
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
