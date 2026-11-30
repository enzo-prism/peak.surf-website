import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { Chevron } from "@/components/Icons";
import { PageHero, PageShell } from "@/components/Kit";
import { hrefFor } from "@/seo/routes";

const suggestions = [
  { href: hrefFor("home"), label: "Overview", detail: "What Peak is and how it works" },
  { href: hrefFor("features"), label: "Features", detail: "Everything the app does" },
  { href: hrefFor("faq"), label: "FAQ", detail: "Price, privacy, Apple Watch, and more" },
  { href: hrefFor("support"), label: "Support", detail: "Email a real person" },
];

function NotFoundPage() {
  return (
    <PageShell
      current="notFound"
      cta={<AppStoreLink location="not_found_header" />}
      stickyBar={<AppStoreLink location="not_found_sticky_bar" />}
    >
      <PageHero
        center
        eyebrow="404"
        title="This wave already broke."
        intro="The page you are looking for does not exist or has moved. Try one of these instead."
      />
      <div className="wrap" style={{ paddingBottom: 120 }}>
        <ul className="duo" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {suggestions.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="link-card">
                <span className="t-label">
                  {item.label}
                  <Chevron />
                </span>
                <span className="t-body">{item.detail}</span>
              </a>
            </li>
          ))}
        </ul>
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <AppStoreLink location="not_found_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        </div>
      </div>
    </PageShell>
  );
}

export default NotFoundPage;
