import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { SurfGuide } from "@/components/SurfGuide";
import { backup } from "@/content/guides";

export default function BackupPage() {
  return (
    <SurfGuide
      guide={backup}
      cta={<AppStoreLink location="backup_header" />}
      stickyBar={<AppStoreLink location="backup_sticky_bar" />}
      badge={
        <AppStoreLink location="backup_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <figure className="guide-example">
        <figcaption>Which file do I need?</figcaption>
        <table aria-label="Peak export formats">
          <thead>
            <tr>
              <th scope="col">Format</th>
              <th scope="col">Best for</th>
              <th scope="col">Media</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Full backup</th><td>Moving phones</td><td>Yes</td></tr>
            <tr><th scope="row">JSON</th><td>Restoring records</td><td>No</td></tr>
            <tr><th scope="row">CSV</th><td>Spreadsheets</td><td>No</td></tr>
          </tbody>
        </table>
        <p className="t-caption">Only a full backup includes saved photos and videos. Keep a copy off your phone.</p>
        <a href="#restore" className="link-chevron">Check before restoring →</a>
      </figure>
    </SurfGuide>
  );
}
