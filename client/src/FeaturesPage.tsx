import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, Device, DownloadBlock, PageShell } from "@/components/Kit";
import { tracking } from "@/content/tracking";
import { featureGroups } from "@/content/features";
import { hrefFor } from "@/seo/routes";
import { APP_VERSION, MIN_IOS } from "@/site";

const quickFacts = [
  ["Price", "Free"],
  ["Platform", `iPhone and iPad, iOS ${MIN_IOS}+`],
  ["Current version", `Peak ${APP_VERSION}`],
  ["Account", "None required"],
  ["Ads and tracking", "None"],
  ["Where data lives", "On your device"],
];

const chipLabels: Record<string, string> = {
  logging: "Logging",
  history: "History",
  conditions: "Conditions",
  quiver: "Quiver",
  "apple-health": "Apple Watch",
  system: "Widgets and Siri",
  privacy: "Privacy",
  design: "Design",
};

function FeaturesPage() {
  return (
    <PageShell
      current="features"
      cta={<AppStoreLink location="features_header" />}
      stickyBar={<AppStoreLink location="features_sticky_bar" />}
      footnotes={[`Features listed are those in Peak ${APP_VERSION}, the version currently on the App Store.`]}
    >
      <section className="product-intro section-tight wrap" aria-labelledby="features-title">
        <header className="page-hero">
          <p className="section-label rise">Features</p>
          <h1 className="t-headline rise rise-1" id="features-title">
            How to track surfing on iPhone
          </h1>
          <p className="t-intro rise rise-2">
            Leave your Watch at home. Time your surf on iPhone or log it afterward with just a spot name.
            Add a board, conditions and a rating to compare days at the same break.
          </p>
          <ChevronLink href="#tracking">Compare three ways to log a surf</ChevronLink>
        </header>
        <div className="feature-visual rise">
          <Device screen="log" sizes="(max-width: 734px) 65vw, 278px" priority />
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 56 }} data-reveal>
        <dl className="facts">
          {quickFacts.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="wrap tracking" id="tracking" aria-labelledby="tracking-title">
        <h2 id="tracking-title" className="t-title">{tracking.question}</h2>
        <p className="t-body">{tracking.answer}</p>
        <table>
          <thead>
            <tr><th scope="col">Method</th><th scope="col">What you get</th><th scope="col">What you need</th></tr>
          </thead>
          <tbody>
            {tracking.options.map(({ method, records, needs }) => (
              <tr key={method}>
                <th scope="row">{method}</th>
                <td>{records}</td>
                <td>{needs}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ChevronLink href={hrefFor("appleWatch") + "#wave-detection"}>How Peak estimates waves from GPS</ChevronLink>
        <div className="guide-links">
          <ChevronLink href={hrefFor("journal")}>Download a blank surf log</ChevronLink>
          <ChevronLink href={hrefFor("stats")}>Calculate your surf days and hours</ChevronLink>
        </div>
      </section>

      <nav className="chipnav" aria-label="Feature sections">
        <ul>
          {featureGroups.map((group) => (
            <li key={group.id}>
              <a href={`#${group.id}`} className="chip">
                {chipLabels[group.id] ?? group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap" style={{ paddingBottom: 40 }}>
        {featureGroups.map((group) => (
          <section key={group.id} id={group.id} className="spec" aria-labelledby={`${group.id}-title`}>
            <div className="spec-head" data-reveal>
              <h2 id={`${group.id}-title`} className="t-card">
                {group.title}
              </h2>
              <p className="t-body">{group.summary}</p>
            </div>
            <div className="spec-body t-body" data-reveal="2">
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {group.link && <ChevronLink href={group.link.href}>{group.link.label}</ChevronLink>}
            </div>
          </section>
        ))}
      </div>

      <DownloadBlock
        gray
        title="Start your surf log."
        intro={
          <>
            Peak {APP_VERSION} is free on the App Store. Questions first?{" "}
            <a className="link" href={hrefFor("faq")}>
              Read the FAQ
            </a>
            .
          </>
        }
        badge={
          <AppStoreLink location="features_footer_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        }
        qr={<AppStoreQr />}
      />
    </PageShell>
  );
}

export default FeaturesPage;
