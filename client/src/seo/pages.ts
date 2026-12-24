// Page registry: the one place that lists every page on the site.
//
// vite.config.ts uses it to write each page's <head> (title, description,
// canonical, Open Graph, structured data). scripts/prerender.mjs uses it to
// prerender each page and to generate sitemap.xml, llms.txt, and llms-full.txt.
// scripts/check-seo.mjs validates the built output against it.
//
// To add a page: add an entry here, create client/<file> with the
// `<!--peak:head-->` placeholder and one module script, add the file to
// build.rollupOptions.input in vite.config.ts, and link to it from the shared
// footer in components/SiteChrome.tsx.
//
// Imported by vite.config.ts, so keep imports relative.

import { cards } from "./social";
import { sourcesFor } from "../content/sources";
import { watchAnswers } from "../content/appleWatch";
import { guides } from "../content/guides";
import { screens } from "../content/screens";
import { allFaqItems } from "../content/faq";
import { hrefFor, routes, type PageKey } from "./routes";

export type { PageKey };
import {
  APP_DEVELOPER,
  APP_FIRST_RELEASED,
  APP_NAME,
  APP_STORE_ID,
  APP_STORE_NAME,
  APP_STORE_URL,
  APP_VERSION,
  APP_VERSION_RELEASED,
  MIN_IOS,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "../site";

export type SitePage = {
  key: PageKey;
  /** Public, extensionless URL path. Vercel cleanUrls serves `file` here. */
  path: string;
  /** HTML entry under client/ and output under dist/. */
  file: string;
  /** Page component module, relative to client/, for prerendering. */
  module: string;
  title: string;
  description: string;
  /** Shorter description for social cards; defaults to description. */
  socialDescription?: string;
  /** Name in breadcrumbs, llms.txt, and the footer. */
  label: string;
  /** One-line summary for llms.txt. */
  llmsSummary: string;
  /** ISO date the page content last changed meaningfully. */
  updated: string;
  indexable: boolean;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: number;
  /** Page uses Cloudinary images; adds a preconnect hint. */
  usesCloudinary?: boolean;
  webPageType?: string;
  article?: { headline: string; published: string };
};

export const pages: SitePage[] = [
  {
    key: "home",
    path: routes.home,
    file: "index.html",
    module: "/src/App.tsx",
    title: "Peak Surf — Free Surf Journal App for iPhone & iPad",
    description:
      "Keep a private surf journal on iPhone and iPad. Log a spot, compare boards at the same break, and revisit your photos. Free to download, with no account.",
    socialDescription:
      "Log surf sessions, track your boards, and keep your surf history private. Free on iPhone and iPad.",
    label: "Home",
    llmsSummary:
      "Overview of Peak: session logging, Best Window Today, Apple Health wave estimates, privacy, and a short FAQ.",
    updated: "2026-12-19",
    indexable: true,
    changefreq: "weekly",
    priority: 1,
    usesCloudinary: true,
  },
  {
    key: "features",
    path: routes.features,
    file: "features.html",
    module: "/src/FeaturesPage.tsx",
    title: "Surf Tracking on iPhone With or Without a Watch | Peak Surf",
    description:
      "Compare manual surf logs, the iPhone timer and Apple Health imports. See what Peak tracks without a Watch and when you need GPS for wave estimates.",
    socialDescription:
      "Session logging, conditions, Best Window Today, board comparisons, stats, Apple Watch wave estimates, and private export.",
    label: "Features",
    llmsSummary: `What Peak ${APP_VERSION} tracks with just an iPhone, what requires a GPS workout, and how to log gear, conditions and time.`,
    updated: "2026-12-19",
    indexable: true,
    changefreq: "monthly",
    priority: 0.9,
    webPageType: "CollectionPage",
  },
  {
    key: "appleWatch",
    article: { headline: "How to track surfing with Apple Watch", published: "2026-11-24" },
    path: routes.appleWatch,
    file: "apple-watch-surf-tracking.html",
    module: "/src/AppleWatchPage.tsx",
    title: "How to Track Surfing with Apple Watch & Apple Health | Peak",
    description:
      "Import a surfing workout from Apple Health into Peak on iPhone. Learn what GPS data you need for wave counts and how to troubleshoot missing rides.",
    socialDescription:
      "Record a surf with a separate Watch app. Import it through Apple Health to estimate wave count, speed and longest ride from GPS on iPhone.",
    label: "Apple Watch surf tracking",
    llmsSummary:
      "How Peak imports Apple Watch surfing workouts from Apple Health and estimates wave count, top speed, longest ride, and paddle distance on-device.",
    updated: "2026-12-19",
    indexable: true,
    changefreq: "monthly",
    priority: 0.8,
  },
  ...guides.map(
    (guide): SitePage => ({
      key: guide.key,
      path: hrefFor(guide.key),
      file: hrefFor(guide.key).slice(1) + ".html",
      module: guide.module,
      article: { headline: guide.heading, published: guide.published },
      title: guide.title,
      description: guide.description,
      label: guide.label,
      llmsSummary: guide.answer,
      updated: guide.updated,
      indexable: true,
    }),
  ),
  {
    key: "faq",
    path: routes.faq,
    file: "faq.html",
    module: "/src/FaqPage.tsx",
    title: "Peak Surf FAQ — Price, Privacy, Apple Watch & Your Data",
    description:
      "Answers about Peak, the private surf journal for iPhone and iPad: price, accounts, where your data lives, Apple Watch wave counts, surf conditions, and export.",
    label: "FAQ",
    llmsSummary:
      "Direct answers to common questions: price, requirements, accounts, data storage, export, Apple Watch, wave counting, forecasts, and support.",
    updated: "2026-12-19",
    indexable: true,
    changefreq: "monthly",
    priority: 0.8,
    webPageType: "FAQPage",
  },
  {
    key: "about",
    path: routes.about,
    file: "about.html",
    module: "/src/AboutPage.tsx",
    title: "About Peak Surf — From Senior Project to iPhone Surf Journal",
    description:
      "Meet Peak Surf, the private iPhone surf journal that started in 2022 as a Cal Poly San Luis Obispo senior project and launched on the App Store in 2026.",
    socialDescription: "The story behind Peak, the private iPhone surf journal built by a surfer.",
    label: "About",
    llmsSummary: "The story of Peak, from a 2022 Cal Poly senior project to a 2026 iPhone app.",
    updated: "2026-12-19",
    indexable: true,
    changefreq: "yearly",
    priority: 0.6,
    usesCloudinary: true,
    webPageType: "AboutPage",
  },
  {
    key: "changelog",
    path: routes.changelog,
    file: "changelog.html",
    module: "/src/ChangelogPage.tsx",
    title: "Peak Surf Changelog — Release Notes & What's New",
    description: `What's new in Peak, the private surf journal for iPhone and iPad: release notes for Peak ${APP_VERSION} and a live log of recent development work.`,
    label: "Changelog",
    llmsSummary: `Release notes for Peak ${APP_VERSION} and a live feed of recent development commits.`,
    updated: "2026-12-19",
    indexable: true,
    changefreq: "weekly",
    priority: 0.7,
  },
  {
    key: "privacy",
    path: routes.privacy,
    file: "privacy.html",
    module: "/src/PrivacyPage.tsx",
    title: "Peak Surf Privacy Policy — Your Surf History Stays Yours",
    description:
      "How the Peak Surf app keeps your surf sessions on-device, what optional features send, and how this website uses cookieless analytics.",
    socialDescription:
      "Peak is private by default. Learn how the app stores your surf history and handles optional features.",
    label: "Privacy",
    llmsSummary:
      "Privacy policy: on-device storage, no Peak server, optional Open-Meteo conditions, Apple Health, exports, and website analytics.",
    updated: "2026-11-30",
    indexable: true,
    changefreq: "yearly",
    priority: 0.5,
  },
  {
    key: "support",
    path: routes.support,
    file: "support.html",
    module: "/src/SupportPage.tsx",
    title: "Peak Surf Support — Backups, Surf Stats & Watch Imports",
    description:
      "Get help with missing Apple Watch wave counts, moving your surf log to a new phone, board comparisons or surf windows. Contact Peak Surf support.",
    socialDescription: "Get help with Peak Surf or share feedback with the team.",
    label: "Support",
    llmsSummary: "Troubleshooting guides for surf stats, Apple Watch, board comparisons, surf windows and backups, plus email support.",
    updated: "2026-12-19",
    indexable: true,
    changefreq: "yearly",
    priority: 0.5,
    webPageType: "ContactPage",
  },
  {
    key: "notFound",
    path: routes.notFound,
    file: "404.html",
    module: "/src/NotFoundPage.tsx",
    title: "Page Not Found — Peak Surf, the iPhone Surf Journal",
    description:
      "This page does not exist. Head back to Peak, the private surf journal for iPhone, or browse features, the FAQ, and support.",
    label: "Not found",
    llmsSummary: "",
    updated: "2026-11-24",
    indexable: false,
  },
];

export const indexablePages = pages.filter((page) => page.indexable);

export function pageByKey(key: PageKey): SitePage {
  const page = pages.find((candidate) => candidate.key === key);
  if (!page) throw new Error(`Unknown page key: ${key}`);
  return page;
}

export function pageByFile(file: string): SitePage | undefined {
  return pages.find((candidate) => candidate.file === file);
}

// --- Structured data ------------------------------------------------------

const ids = {
  website: `${SITE_URL}/#website`,
  developer: `${SITE_URL}/about#developer`,
  app: `${SITE_URL}/#app`,
};

const screenshots = [screens.log, screens.history, screens.stats, screens.quiver].map((screen) =>
  absoluteUrl(screen.base + ".png"),
);

function socialImage(page: SitePage) {
  return cards[page.key] ? absoluteUrl(`/social/${page.key}.jpg`) : OG_IMAGE;
}

function developerNode() {
  return {
    "@type": "Person",
    "@id": ids.developer,
    name: APP_DEVELOPER,
    alternateName: "Enzo Sison",
    url: absoluteUrl(hrefFor("about")),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    name: SITE_NAME,
    alternateName: [APP_NAME, APP_STORE_NAME],
    url: `${SITE_URL}/`,
    inLanguage: "en-US",
    publisher: { "@id": ids.developer },
  };
}

export function appNode() {
  return {
    "@type": "MobileApplication",
    "@id": ids.app,
    name: SITE_NAME,
    identifier: APP_STORE_ID,
    alternateName: [APP_NAME, APP_STORE_NAME],
    description:
      "A free, private surf journal for iPhone and iPad. Log surf sessions, track your boards and gear, record surf conditions, import Apple Watch surfing workouts, and see when your spot works, with no account and your journal kept on your device.",
    applicationCategory: "SportsApplication",
    applicationSubCategory: "Surfing",
    operatingSystem: `iOS ${MIN_IOS} or later, iPadOS ${MIN_IOS} or later`,
    softwareVersion: APP_VERSION,
    datePublished: APP_FIRST_RELEASED,
    dateModified: APP_VERSION_RELEASED,
    releaseNotes: absoluteUrl(hrefFor("changelog")),
    contentRating: "4+",
    inLanguage: "en",
    isAccessibleForFree: true,
    url: `${SITE_URL}/`,
    downloadUrl: APP_STORE_URL,
    installUrl: APP_STORE_URL,
    image: absoluteUrl("/favicon-256x256.png"),
    screenshot: screenshots,
    featureList: [
      "Log a surf session in seconds with spot, time in the water, gear, buddies, rating, notes, photos, and videos",
      "Elapsed-time timer with a Live Activity on the Lock Screen and in the Dynamic Island",
      "One-tap conditions auto-fill for wind, waves, swell, water temperature, and tide",
      "Best Window Today compares forecast hours with rated sessions at the same spot",
      "Stats, streaks, monthly goals, wave records, On This Day, and Year in Review",
      "Quiver tracking for boards, wetsuits, fins, and leashes, with board comparisons",
      "Apple Watch and Apple Health import with on-device wave count, top speed, longest ride, and paddle distance estimates",
      "Home Screen and Lock Screen widgets, Control Center, Siri, and Shortcuts",
      "On-device journal with no account, no ads and no in-app analytics",
      "Recovered drafts, on-device voice entry on supported devices, saved surf plans, and Surf Memories",
      "JSON or CSV exports and verified Files backups with photos and videos",
    ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: APP_STORE_URL,
    },
    sameAs: [APP_STORE_URL],
    publisher: { "@id": ids.developer },
    author: { "@id": ids.developer },
  };
}

function breadcrumbNode(page: SitePage) {
  const items = [{ name: SITE_NAME, url: `${SITE_URL}/` }];
  if (page.path !== "/") items.push({ name: page.label, url: absoluteUrl(page.path) });
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(page.path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function webPageNode(page: SitePage) {
  const url = absoluteUrl(page.path);
  const node: Record<string, unknown> = {
    "@type": page.webPageType ? ["WebPage", page.webPageType] : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-US",
    isPartOf: { "@id": ids.website },
    dateModified: page.updated,
    ...(page.key === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),

  };

  if (page.key === "home" || page.key === "features" || page.key === "appleWatch") {
    node.primaryImageOfPage = {
      "@type": "ImageObject",
      url: absoluteUrl((page.key === "features" ? screens.log : screens.session).base + ".png"),
    };
  }
  if (page.indexable) node.about = { "@id": ids.app };
  if (page.key === "home" || page.key === "features") node.mainEntity = { "@id": ids.app };
  if (page.key === "about") node.mainEntity = { "@id": ids.developer };
  if (page.article) {
    node.mainEntity = { "@id": `${url}#article` };
  }
  if (page.key === "faq") {
    node.mainEntity = allFaqItems.map((item) => ({
      "@type": "Question",
      "@id": `${url}#${item.id}`,
      url: `${url}#${item.id}`,
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }));
  }
  return node;
}

function articleNode(page: SitePage, headline: string, published: string) {
  const url = absoluteUrl(page.path);
  const sections = page.key === "appleWatch" ? watchAnswers : guides.find((guide) => guide.key === page.key)?.sections;
  return {
    "@type": "TechArticle",
    isAccessibleForFree: true,
    citation: sourcesFor(page.key).map((source) => source.url),
    hasPart: sections?.map(({ id, question }) => ({
      "@type": "WebPageElement",
      "@id": url + "#" + id,
      url: url + "#" + id,
      name: question,
    })),
    "@id": `${url}#article`,
    headline,
    description: page.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: socialImage(page),
    datePublished: published,
    dateModified: page.updated,
    publisher: { "@id": ids.developer },
    about: { "@id": ids.app },
    inLanguage: "en-US",
  };
}

export function structuredDataFor(page: SitePage) {
  const graph: Record<string, unknown>[] = [webPageNode(page), websiteNode(), developerNode()];
  if (page.key !== "home") graph.push(breadcrumbNode(page));
  if (page.indexable) {
    // Only repeat the full feature list on product pages. Other pages identify
    // the same app by its stable ID and official store listing.
    const app = appNode();
    if (["home", "features", "appleWatch", "faq"].includes(page.key)) graph.push(app);
    else
      graph.push({
        "@type": "MobileApplication",
        "@id": ids.app,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        sameAs: [APP_STORE_URL],
        softwareVersion: APP_VERSION,
        operatingSystem: app.operatingSystem,
        applicationCategory: "SportsApplication",
        offers: app.offers,
      });
  }
  if (page.article) graph.push(articleNode(page, page.article.headline, page.article.published));
  return { "@context": "https://schema.org", "@graph": graph };
}

// --- <head> ---------------------------------------------------------------

function escapeAttribute(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeText(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Render every SEO tag for a page's <head>. */
export function renderHead(page: SitePage) {
  const url = absoluteUrl(page.path);
  const social = page.socialDescription ?? page.description;
  const card = cards[page.key];
  const image = socialImage(page);
  const imageAlt = card ? `Peak Surf — ${card.lines.join(" ")}` : "Peak Surf app logo on a black background";
  const meta = (attr: "name" | "property", key: string, content: string) =>
    `<meta ${attr}="${key}" content="${escapeAttribute(content)}" />`;

  const tags = [
    `<title>${escapeText(page.title)}</title>`,
    meta("name", "description", page.description),
    meta(
      "name",
      "robots",
      page.indexable
        ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        : "noindex, follow",
    ),
  ];

  if (["home", "features", "appleWatch"].includes(page.key)) {
    tags.push(`<link rel="preload" as="image" href="/journal-swell.webp" fetchpriority="high" />`);
  }

  if (page.indexable) tags.push(`<link rel="canonical" href="${url}" />`);

  // Proves ownership to Google Search Console. It loads nothing and tracks no one; keep it to stay verified.
  if (page.key === "home") {
    tags.push(meta("name", "google-site-verification", "UPhk5SYXvhlj1kq09QsHehJGvh0sESRSmPFvbUiceYc"));
  }

  tags.push(
    meta("name", "apple-itunes-app", `app-id=${APP_STORE_ID}`),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:title", page.title),
    meta("property", "og:description", social),
    meta("property", "og:type", page.article ? "article" : "website"),
    ...(page.article
      ? [
          meta("property", "article:published_time", page.article.published),
          meta("property", "article:modified_time", page.updated),
        ]
      : []),
    meta("property", "og:locale", "en_US"),
    meta("property", "og:url", url),
    meta("property", "og:image", image),
    meta("property", "og:image:secure_url", image),
    meta("property", "og:image:type", card ? "image/jpeg" : "image/png"),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", social),
    meta("name", "twitter:image", image),
    meta("name", "twitter:image:alt", imageAlt),
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />`,
    `<link rel="shortcut icon" href="/favicon.ico" />`,
    `<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`,
    `<link rel="icon" type="image/png" sizes="256x256" href="/favicon-256x256.png" />`,
    meta("name", "theme-color", "#ffffff"),
    meta("name", "color-scheme", "light"),
  );

  if (page.usesCloudinary) {
    tags.push(`<link rel="preconnect" href="https://res.cloudinary.com" />`);
  }

  const json = JSON.stringify(structuredDataFor(page)).replace(/</g, "\\u003c");
  tags.push(`<script type="application/ld+json">\n${json}\n</script>`);

  return tags.join("\n    ");
}
