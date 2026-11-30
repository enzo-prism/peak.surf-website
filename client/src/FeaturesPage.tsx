import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, DownloadBlock, PageHero, PageShell } from "@/components/Kit";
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
      <PageHero
        center
        eyebrow="Features"
        title="Everything Peak does."
        intro="Peak is a free surf log for iPhone and iPad. It records each session in a few taps, fills in the conditions, keeps your quiver organized, and turns your logbook into stats and a personal surf window, with no account and your data kept on your device."
      />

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
