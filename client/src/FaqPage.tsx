import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, DownloadBlock, PageHero, PageShell } from "@/components/Kit";
import { faqGroups } from "@/content/faq";
import { SUPPORT_EMAIL } from "@/site";

function FaqPage() {
  return (
    <PageShell
      current="faq"
      cta={<AppStoreLink location="faq_header" />}
      stickyBar={<AppStoreLink location="faq_sticky_bar" />}
    >
      <PageHero
        center
        eyebrow="Questions and Answers"
        title="Questions about Peak, answered."
        intro="Peak is a free, private surf journal for iPhone and iPad. Here is what it costs, what it needs, where your data lives, and how it works with Apple Watch."
      />

      <nav className="chipnav" aria-label="FAQ topics">
        <ul>
          {faqGroups.map((group) => (
            <li key={group.title}>
              <a href={`#${slug(group.title)}`} className="chip">
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="wrap" style={{ paddingBottom: 48 }}>
        {faqGroups.map((group) => (
          <section
            key={group.title}
            id={slug(group.title)}
            className="spec"
            aria-labelledby={`${slug(group.title)}-title`}
          >
            <div className="spec-head" data-reveal>
              <h2 id={`${slug(group.title)}-title`} className="t-card">
                {group.title}
              </h2>
            </div>
            <div>
              {group.items.map((item, index) => (
                <article
                  key={item.id}
                  id={item.id}
                  data-reveal
                  style={{
                    paddingBlock: index === 0 ? "0 28px" : "28px",
                    borderBottom: index === group.items.length - 1 ? 0 : "1px solid #e8e8ed",
                  }}
                >
                  <h3 className="t-eyebrow" style={{ margin: 0 }}>
                    {item.question}
                  </h3>
                  <p className="t-body text-ink-2" style={{ margin: "10px 0 0" }}>
                    {item.answer}
                  </p>
                  {item.link && <ChevronLink href={item.link.href}>{item.link.label}</ChevronLink>}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <DownloadBlock
        gray
        title="Still have a question?"
        intro={
          <>
            Email{" "}
            <a className="link" style={{ overflowWrap: "anywhere" }} href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>{" "}
            and a real person will reply. Or download Peak and try it. It’s free.
          </>
        }
        badge={
          <AppStoreLink location="faq_footer_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        }
        qr={<AppStoreQr />}
      />
    </PageShell>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default FaqPage;
