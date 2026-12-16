import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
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
        <dl className="log-fields">
          {logFields.map(([field, value]) => (
            <div key={field}>
              <dt>{field}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <a className="button" href={templatePath} download>
          Download blank CSV
        </a>
        <p className="t-caption">Free spreadsheet template with all 11 columns. The example above is fictional.</p>
      </figure>
    </SurfGuide>
  );
}
