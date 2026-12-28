import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { SurfGuide } from "@/components/SurfGuide";
import { ChevronLink } from "@/components/Kit";
import { hrefFor } from "@/seo/routes";
import { windows } from "@/content/guides";

export default function WindowsPage() {
  return (
    <SurfGuide
      guide={windows}
      cta={<AppStoreLink location="windows_header" />}
      stickyBar={<AppStoreLink location="windows_sticky_bar" />}
      badge={
        <AppStoreLink location="windows_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <figure className="guide-example">
        <figcaption>Same tide height, different surf</figcaption>
        <table>
          <thead>
            <tr>
              <th scope="col">North Point</th>
              <th scope="col">Day one</th>
              <th scope="col">Day two</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Swell", "3 ft at 12 s", "3 ft at 12 s"],
              ["Tide", "3 ft rising", "3 ft falling"],
              ["Wind", "4 mph NE", "14 mph W"],
              ["Rating", "5 / 5", "2 / 5"],
            ].map(([label, a, b]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="t-body">
          The wind and the tide direction both changed. Look for a third day with light wind and a falling tide to help
          separate the two.
        </p>
        <p className="t-caption">
          Two fictional entries to illustrate the comparison. A pair of sessions alone doesn’t establish a pattern.
        </p>
        <ChevronLink href={hrefFor("wind")}>Check the wind direction at your beach</ChevronLink>
      </figure>
    </SurfGuide>
  );
}
