import { useRef, useState } from "react";
import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, DownloadBlock, PageHero, PageShell } from "@/components/Kit";
import { faqGroups } from "@/content/faq";
import { SUPPORT_EMAIL } from "@/site";

function FaqPage() {
  const field = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups = faqGroups
    .map((group) => ({
      ...group,
      items: group.items.filter(({ question, answer }) => {
        const text = [group.title, question, answer].join(" ").toLowerCase();
        return terms.every((term) => text.includes(term));
      }),
    }))
    .filter((group) => group.items.length > 0);
  const count = groups.reduce((total, group) => total + group.items.length, 0);

  return (
    <PageShell
      current="faq"
      cta={<AppStoreLink location="faq_header" />}
      stickyBar={<AppStoreLink location="faq_sticky_bar" />}
    >
      <PageHero center eyebrow="FAQ" title="Questions about Peak?">
        <div className="faq-search" role="search">
          <input
            ref={field}
            type="search"
            aria-label="Search questions and answers"
            placeholder="Search for Apple Watch, backups, boards…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <p role="status">
            {terms.length > 0 && (
              <>
                {count === 0 ? "No matching questions." : `${count} ${count === 1 ? "answer" : "answers"}`}
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    field.current?.focus();
                  }}
                >
                  Show all
                </button>
              </>
            )}
          </p>
        </div>
      </PageHero>

      {count > 0 && (
        <nav className="chipnav" aria-label="FAQ topics">
          <ul>
            {groups.map((group) => (
              <li key={group.title}>
                <a href={`#${slug(group.title)}`} className="chip">
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="wrap" style={{ paddingBottom: 48 }}>
        {groups.map((group) => (
          <section
            key={group.title}
            id={slug(group.title)}
            className="spec"
            aria-labelledby={`${slug(group.title)}-title`}
          >
            <div className="spec-head">
              <h2 id={`${slug(group.title)}-title`} className="t-card">
                {group.title}
              </h2>
            </div>
            <div>
              {group.items.map((item, index) => (
                <article
                  key={item.id}
                  id={item.id}
                  style={{
                    paddingBlock: index === 0 ? "0 28px" : "28px",
                    borderBottom: index === group.items.length - 1 ? 0 : "1px solid #e8e8ed",
                  }}
                >
                  <h3 className="t-eyebrow" style={{ margin: 0 }}>
                    <a className="answer-link" href={`#${item.id}`}>{item.question}<span aria-hidden="true">#</span></a>
                  </h3>
                  <p className="t-body text-ink-2" style={{ margin: "10px 0 0" }}>
                    {item.answer}
                  </p>
                  {item.id === "download-peak-surf" && (
                    <AppStoreLink location="faq_download_answer" className="app-badge-link mt-3" data-download-cta>
                      <AppStoreBadge />
                    </AppStoreLink>
                  )}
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
