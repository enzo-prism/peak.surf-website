import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink } from "@/components/Kit";
import { hrefFor } from "@/seo/routes";
import { SurfGuide } from "@/components/SurfGuide";
import { journal } from "@/content/guides";
import { logFields, templatePath } from "@/content/logTemplate";

export default function JournalPage() {
  return (
    <SurfGuide
      guide={journal}
      cta={<AppStoreLink location="journal_header" />}
      stickyBar={<AppStoreLink location="journal_sticky_bar" />}
      badge={
        <AppStoreLink location="journal_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <figure className="guide-example">
        <figcaption>Sample surf log</figcaption>
        <p className="t-caption">The CSV includes all {logFields.length} headings. The fictional entry below shows how to fill in one row.</p>
        <a className="button mt-4" href={templatePath} download>Download blank CSV</a>
        <dl className="log-fields">
          {logFields.map(([field, value]) => (
            <div key={field}>
              <dt>{field}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ChevronLink href="#spreadsheet">Get the spreadsheet formulas</ChevronLink>
        <ChevronLink href={hrefFor("stats")}>Check your totals in the surf stats calculator</ChevronLink>
      </figure>
    </SurfGuide>
  );
}
