import type { ReactElement, ReactNode } from "react";
import { GuideSources } from "./GuideSources";
import { AppStoreQr } from "./AppStoreBadge";
import { ChevronLink, DownloadBlock, PageShell } from "./Kit";
import { guides, type Guide } from "@/content/guides";
import { hrefFor } from "@/seo/routes";
import { APP_VERSION, formatLongDate } from "@/site";
import "./guide.css";

type Props = {
  guide: Guide;
  cta: ReactElement;
  stickyBar: ReactElement;
  badge: ReactElement;
  children: ReactNode;
};

export function SurfGuide({ guide, cta, stickyBar, badge, children }: Props) {
  return (
    <PageShell current={guide.key} cta={cta} stickyBar={stickyBar}>
      <article className="guide">
        <header className="guide-cover">
          <div>
            <p className="section-label">Peak Surf · Field guide</p>
            <h1 className="t-headline">{guide.heading}</h1>
            <p className="t-intro">{guide.answer}</p>
            <p className="t-caption">
              Peak {APP_VERSION} · Updated <time dateTime={guide.updated}>{formatLongDate(guide.updated)}</time>
            </p>
          </div>
          {children}
        </header>
        <div className="guide-body">
          <nav aria-label="In this guide">
            <p className="section-label">In this guide</p>
            {guide.sections.map(({ id, question }) => (
              <a key={id} href={`#${id}`}>
                {question}
              </a>
            ))}
          </nav>
          <div>
            {guide.sections.map(({ id, question, paragraphs }) => (
              <section id={id} key={id} aria-labelledby={`${id}-title`}>
                <h2 className="t-card" id={`${id}-title`}>
                  {question}
                </h2>
                {paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </section>
            ))}
            <ChevronLink href={`${hrefFor("features")}#${guide.feature}`}>{guide.featureLabel}</ChevronLink>
            <GuideSources page={guide.key} />
            <aside className="guide-related" aria-label="More surf guides">
              <h2 className="t-card">More surf guides</h2>
              {guides
                .filter((other) => other.key !== guide.key)
                .map((other) => (
                  <ChevronLink key={other.key} href={hrefFor(other.key)}>
                    {other.heading}
                  </ChevronLink>
                ))}
              <ChevronLink href={hrefFor("appleWatch")}>How to track a surf with Apple Watch</ChevronLink>
            </aside>
          </div>
        </div>
      </article>
      <DownloadBlock
        title="Keep your surf journal in Peak."
        intro="Free for iPhone and iPad. Start with a spot name, no account required."
        badge={badge}
        qr={<AppStoreQr />}
      />
    </PageShell>
  );
}
