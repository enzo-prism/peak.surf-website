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
          <div className="product-intro watch-intro wrap">
            <header className="page-hero">
              <p className="section-label rise">Apple Watch and Apple Health</p>
              <h1 id="watch-title" className="t-headline rise rise-1">
                How to track surfing with Apple Watch
              </h1>
              <p className="t-intro rise rise-2">
                Record a surfing workout with GPS on Apple Watch. Import it from Apple Health to see your estimated wave
                count, top speed, longest ride and paddle distance. Peak calculates them on iPhone.
              </p>
              <p className="t-body rise rise-3">
                Use a workout app on your Watch and an iPhone with iOS {MIN_IOS} or later. Peak has no Watch app of its
                own. Its phone timer records elapsed time.<sup>1</sup>
              </p>
            </header>
            <figure className="rise">
              <Device screen="session" sizes="(max-width: 734px) 68vw, 260px" priority />
              <figcaption className="t-caption">
                You can edit every estimate in the session.<sup>2</sup>
              </figcaption>
            </figure>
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
            <section id="missing-route" className="route-help">
              <h2 className="t-card">Why did the workout import without a wave count?</h2>
              <p>A duration tells Peak how long you were in the water. To estimate rides, Peak also needs a usable GPS route. Check whether your recording app saved one with the surfing workout and allowed Apple Health to share it with Peak.</p>
              <p>If you only used Peak’s phone timer, you have elapsed time. You can finish the log with your own observations and leave the estimates blank.</p>
              <ChevronLink href={hrefFor("journal")}>How to log a surf without a Watch</ChevronLink>
            </section>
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
                  Peak can also save sessions from your journal as surfing workouts in Apple Health.
                </p>
                <div className="flex flex-wrap gap-x-6">
                  <ChevronLink href={hrefFor("privacy")}>What Peak reads and writes</ChevronLink>
                  <ChevronLink href={`${hrefFor("faq")}#apple-watch`}>Apple Watch FAQ</ChevronLink>
                </div>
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
