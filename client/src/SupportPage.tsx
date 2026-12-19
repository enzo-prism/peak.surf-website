import AppStoreLink from "@/components/AppStoreLink";
import { Mail } from "@/components/Icons";
import { ChevronLink, PageHero, PageShell } from "@/components/Kit";
import { hrefFor } from "@/seo/routes";
import { SUPPORT_EMAIL } from "@/site";

const issueDetails = ["App version", "iOS or iPadOS version", "Device model", "Steps to reproduce the issue"];
const conditionsDetails = [
  "Session date, time, and duration",
  "Surf break name",
  "Whether the surf break has a pinned location",
];

function SupportPage() {
  return (
    <PageShell
      current="support"
      cta={<AppStoreLink location="support_header" />}
      stickyBar={<AppStoreLink location="support_sticky_bar" />}
    >
      <PageHero
        center
        eyebrow="Peak Support"
        title="Help with Peak, from a real person."
        intro="Need help or want to share feedback? Send us an email and include the details below so we can respond quickly."
      >
        <a className="button" style={{ marginTop: 32, maxWidth: "100%" }} href={`mailto:${SUPPORT_EMAIL}`}>
          <Mail className="h-5 w-5 shrink-0" />
          <span style={{ overflowWrap: "anywhere" }}>Email {SUPPORT_EMAIL}</span>
        </a>
      </PageHero>

      <section className="wrap" style={{ paddingBottom: 72 }} aria-label="What to include">
        <div className="duo">
          <div className="card is-gray" data-reveal>
            <p className="t-label text-ink-2" style={{ margin: 0 }}>
              For any issue
            </p>
            <h2 className="t-card" style={{ margin: "6px 0 0" }}>
              Include these details.
            </h2>
            <ul className="check-list t-body">
              {issueDetails.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card is-gray" data-reveal="2">
            <p className="t-label text-ink-2" style={{ margin: 0 }}>
              Auto-fill Conditions
            </p>
            <h2 className="t-card" style={{ margin: "6px 0 0" }}>
              Add this context.
            </h2>
            <ul className="check-list t-body">
              {conditionsDetails.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 120, textAlign: "center" }} aria-labelledby="more-help">
        <h2 id="more-help" className="t-title" style={{ margin: 0 }} data-reveal>
          Help with common questions
        </h2>
        <div
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "4px 32px", marginTop: 16 }}
          data-reveal
        >
          <ChevronLink href={hrefFor("appleWatch") + "#missing-route"}>Missing wave count</ChevronLink>
          <ChevronLink href={hrefFor("backup")}>Move a log to a new iPhone</ChevronLink>
          <ChevronLink href={hrefFor("stats") + "#missing-time"}>Missing time in Stats</ChevronLink>
          <ChevronLink href={hrefFor("boards") + "#qualifying-sessions"}>Excluded board sessions</ChevronLink>
          <ChevronLink href={hrefFor("windows") + "#missing-window"}>No suggested surf window</ChevronLink>
          <ChevronLink href={hrefFor("faq")} large>
            Read the FAQ
          </ChevronLink>
          <ChevronLink href={hrefFor("changelog")} large>
            See what’s new
          </ChevronLink>
          <ChevronLink href={hrefFor("privacy")} large>
            Privacy policy
          </ChevronLink>
        </div>
      </section>
    </PageShell>
  );
}

export default SupportPage;
