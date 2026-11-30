import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, Device, DownloadBlock, PageShell } from "@/components/Kit";
import { appleWatchMetrics, appleWatchPrinciples, appleWatchSteps } from "@/content/appleWatch";
import { hrefFor } from "@/seo/routes";
import { MIN_IOS } from "@/site";

function AppleWatchPage() {
  return (
    <PageShell
      current="appleWatch"
      cta={<AppStoreLink location="apple_watch_header" />}
      stickyBar={<AppStoreLink location="apple_watch_sticky_bar" />}
      footnotes={[
        "Ride estimates need a surfing workout with a GPS route in Apple Health. Peak has no Apple Watch app; record the surf with a workout app on your Watch.",
        "Screen shows a sample session with fictional data.",
      ]}
    >
      <article>
        <section className="theme-dark" aria-labelledby="watch-title">
          <header className="page-hero wrap is-center" style={{ paddingBottom: 0 }}>
            <p className="page-hero-eyebrow t-eyebrow text-gradient rise" style={{ display: "inline-block" }}>
              Apple Watch Surf Tracking
            </p>
            <h1 id="watch-title" className="t-headline rise rise-1">
              Track surfing with Apple Watch. Keep the log private.
            </h1>
            <p className="t-intro rise rise-2" style={{ color: "var(--night-ink-2)" }}>
              Peak turns the surfing workouts your Apple Watch saves to Apple Health into a full surf log. From each
              workout's GPS route, Peak estimates your wave count, top speed, longest ride, and paddle distance on your
              iPhone, and you can edit every number.
            </p>
            <p className="t-body rise rise-3" style={{ margin: "16px auto 0", maxWidth: 640, color: "var(--night-ink-2)" }}>
              You need an iPhone running iOS {MIN_IOS} or later. Record with a workout app on your Watch and import the
              surf through Apple Health. Peak has no Watch companion. Its phone timer tracks elapsed time.<sup>1</sup>
            </p>
          </header>

          <div className="wrap" style={{ paddingTop: 64 }}>
            <div style={{ width: "min(68vw, 320px)", margin: "0 auto" }} className="rise rise-3">
              <Device screen="session" sizes="(max-width: 734px) 68vw, 320px" priority />
            </div>
            <p className="t-caption" style={{ textAlign: "center", margin: "28px 0 0", color: "var(--night-ink-2)" }}>
              Estimates appear on the session, labelled and editable.<sup>2</sup>
            </p>
          </div>

          <div className="wrap section" aria-labelledby="estimates-title">
            <h2 id="estimates-title" className="t-title" style={{ margin: 0 }} data-reveal>
              What Peak estimates from a surf workout.
            </h2>
            <dl className="metrics">
              {appleWatchMetrics.map((metric, index) => (
                <div key={metric.label} data-reveal={String(index + 1)}>
                  <dt className="text-gradient" style={{ display: "inline-block" }}>
                    {metric.label}
                  </dt>
                  <dd>{metric.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section bg-paper-2" aria-labelledby="steps-title">
          <div className="wrap">
            <h2 id="steps-title" className="t-headline" style={{ margin: 0 }} data-reveal>
              How to log an Apple Watch surf in Peak.
            </h2>
            <ol className="steps">
              {appleWatchSteps.map((step, index) => (
                <li key={step.title} data-reveal={String((index % 2) + 1)}>
                  <h3 className="t-eyebrow">{step.title}</h3>
                  <p className="t-body">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="principles-title">
          <div className="wrap">
            <div className="spec" style={{ paddingBlock: 0 }}>
              <div className="spec-head" data-reveal>
                <h2 id="principles-title" className="t-title">
                  The numbers help. You get the final word.
                </h2>
              </div>
              <div data-reveal="2">
                <ul className="check-list t-body" style={{ marginTop: 0 }}>
                  {appleWatchPrinciples.map((principle) => (
                    <li key={principle}>{principle}</li>
                  ))}
                </ul>
                <p className="t-body text-ink-2" style={{ marginTop: 24 }}>
                  Peak can also save the sessions you log as surfing workouts in Apple Health. See the{" "}
                  <a className="link" href={hrefFor("privacy")}>
                    privacy policy
                  </a>{" "}
                  for exactly what Peak reads and writes, or the{" "}
                  <a className="link" href={`${hrefFor("faq")}#apple-watch`}>
                    Apple Watch FAQ
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </article>

      <DownloadBlock
        gray
        title="Bring your Watch surfs into one logbook."
        intro="Peak is free, has no account, and keeps your surf history on your iPhone."
        badge={
          <AppStoreLink location="apple_watch_footer_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        }
        qr={<AppStoreQr />}
        extra={
          <div style={{ marginTop: 20 }}>
            <ChevronLink href={hrefFor("features")}>See every feature</ChevronLink>
          </div>
        }
      />
    </PageShell>
  );
}

export default AppleWatchPage;
