import { sourcesFor } from "@/content/sources";
import { hrefFor, type PageKey } from "@/seo/routes";
import { APP_VERSION } from "@/site";
import { ChevronLink } from "./Kit";

export function GuideSources({ page }: { page: PageKey }) {
  return (
    <aside className="guide-sources" aria-label="Sources">
      <h2 className="t-eyebrow">Sources for Peak {APP_VERSION}</h2>
      <ChevronLink href={hrefFor("changelog") + "#peak-" + APP_VERSION.replaceAll(".", "-")}>
        Release notes
      </ChevronLink>
      {sourcesFor(page).map(({ label, url }) => (
        <ChevronLink key={url} href={url} external>{label} on GitHub</ChevronLink>
      ))}
    </aside>
  );
}
