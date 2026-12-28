// Prerender every page to static HTML at build time, then write the
// machine-readable files crawlers and AI assistants use.
//
// The site is a plain Vite + React multi-page build, so every built page
// shipped an empty <div id="root"></div>. Google can execute JS, but most other
// crawlers (Bing, social unfurlers, LLM crawlers) cannot. This renders each page
// component with react-dom/server and bakes the markup into dist/*.html; the
// client then hydrates it.
//
// Effects do not run during renderToString, so components that load remote data
// (the changelog's GitHub commit feed) prerender in their loading state and fill
// in on hydration. Everything that matters for search lives in static content.
//
// Pages come from client/src/seo/pages.ts. This script also writes:
//   dist/sitemap.xml    every indexable page with its lastmod
//   dist/llms.txt       a short, linked overview for AI assistants (llmstxt.org)
//   dist/llms-full.txt  the full product facts, features, and FAQ as Markdown

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");

const ROOT_DIV = '<div id="root"></div>';

const vite = await createServer({
  configFile: path.join(projectRoot, "vite.config.ts"),
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  // SSR rendering does not need a browser dependency scan during shutdown.
  optimizeDeps: { noDiscovery: true },
  logLevel: "warn",
});

let failures = 0;

try {
  const registry = await vite.ssrLoadModule("/src/seo/pages.ts");
  const site = await vite.ssrLoadModule("/src/site.ts");
  const { allFaqItems, faqGroups } = await vite.ssrLoadModule("/src/content/faq.ts");
  const { featureGroups } = await vite.ssrLoadModule("/src/content/features.ts");
  const { releases } = await vite.ssrLoadModule("/src/content/releases.ts");
  const { guides } = await vite.ssrLoadModule("/src/content/guides.ts");
  const { logFields, templatePath } = await vite.ssrLoadModule("/src/content/logTemplate.ts");
  const csvColumns = logFields.map(([label]) => `"${label.replaceAll('"', '""')}"`);
  await fs.writeFile(path.join(distDir, templatePath), csvColumns.join(",") + "\r\n", "utf8");
  const { sourcesFor } = await vite.ssrLoadModule("/src/content/sources.ts");
  const { tracking } = await vite.ssrLoadModule("/src/content/tracking.ts");
  const appleWatch = await vite.ssrLoadModule("/src/content/appleWatch.ts");

  const screenshots = new Map();
  for (const page of registry.pages) {
    const htmlPath = path.join(distDir, page.file);
    const html = await fs.readFile(htmlPath, "utf8");

    if (!html.includes(ROOT_DIV)) {
      console.error(`prerender: ${page.file} has no empty ${ROOT_DIV} to fill; skipping`);
      failures += 1;
      continue;
    }

    const loaded = await vite.ssrLoadModule(page.module);
    const markup = renderToString(React.createElement(loaded.default));

    if (!markup.trim()) {
      console.error(`prerender: ${page.module} rendered empty markup`);
      failures += 1;
      continue;
    }

    // Only submit screenshots present in the page, once per URL.
    const images = [...markup.matchAll(/<img [^>]*?src="(\/app-screens\/[\w./-]+\.png)"/g)];
    screenshots.set(page.path, [...new Set(images.map((match) => match[1]))]);

    await fs.writeFile(htmlPath, html.replace(ROOT_DIV, `<div id="root">${markup}</div>`), "utf8");
    console.log(`prerender: ${page.file} <- ${page.module} (${markup.length} bytes)`);
  }

  const url = (pagePath) => site.absoluteUrl(pagePath);

  // sitemap.xml ------------------------------------------------------------
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...registry.indexablePages.map((page) =>
      [
        "  <url>",
        `    <loc>${url(page.path)}</loc>`,
        `    <lastmod>${page.updated}</lastmod>`,
        ...(screenshots.get(page.path) ?? []).map((src) =>
          `    <image:image><image:loc>${url(src)}</image:loc></image:image>`,
        ),
        "  </url>",
      ].join("\n"),
    ),
    "</urlset>",
    "",
  ].join("\n");
  await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemap, "utf8");
  console.log(`prerender: sitemap.xml (${registry.indexablePages.length} urls)`);

  // llms.txt ---------------------------------------------------------------
  const facts = [
    `- Name: ${site.SITE_NAME} (also called ${site.APP_NAME}; listed as "${site.APP_STORE_NAME}" on the App Store)`,
    `- What it is: a free, private surf journal and surf session log for iPhone and iPad`,
    `- App Store developer: ${site.APP_DEVELOPER}`,
    `- Price: Free on the App Store, no ads`,
    `- Requirements: iPhone or iPad with iOS or iPadOS ${site.MIN_IOS} or later. Apple Watch workout import is optional via Apple Health on iPhone`,
    `- Current version: ${site.APP_VERSION}, released ${site.formatLongDate(site.APP_VERSION_RELEASED)}`,
    `- First released: ${site.formatLongDate(site.APP_FIRST_RELEASED)}`,
    "- Journal storage: on device. No account, advertising or tracking in the app.",
    "- Conditions requests send pinned coordinates and time to Open-Meteo. Automatic refresh starts off.",
    "- Apple Watch: use a separate workout app. Ride estimates require a GPS route. The Peak phone timer measures elapsed time.",
    `- Not available on Android`,
    `- App Store: ${site.APP_STORE_URL}`,
    `- Support: ${site.SUPPORT_EMAIL}`,
  ];

  const pageLinks = (filter) =>
    registry.indexablePages.filter(filter).map((page) => `- [${page.label}](${url(page.path)}): ${page.llmsSummary}`);

  const guideKeys = new Set(guides.map((guide) => guide.key));
  const primaryKeys = new Set(["home", "features", "appleWatch", "faq"]);
  const llms = [
    `# ${site.SITE_NAME}`,
    "",
    `> ${site.SITE_NAME} is a free, private surf journal for iPhone and iPad. Start with a spot name, compare boards at the same break, revisit Surf Memories, or back up saved sessions and media to Files. Peak can import surfing workouts from Apple Health and estimate rides from GPS routes on iPhone. No account is required and the logbook stays on the device.`,
    "",
    `The App Store lists the app as ${site.APP_STORE_NAME} by ${site.APP_DEVELOPER}. Peak ${site.APP_VERSION} requires iOS or iPadOS ${site.MIN_IOS} or later. Recording a GPS workout requires a separate app. The wind calculator and CSV template are free website tools.`,
    "",
    "## Downloads",
    "",
    `- [Peak Surf on the App Store](${site.APP_STORE_URL}): Free for iPhone and iPad`,
    `- [Blank surf log CSV](${url(templatePath)}): ${logFields.length} columns for Google Sheets, Excel or Numbers`,
    "",
    "## Pages",
    "",
    ...pageLinks((page) => primaryKeys.has(page.key)),
    "",
    "## Surf guides",
    "",
    ...pageLinks((page) => guideKeys.has(page.key)),
    "",
    "## Optional",
    "",
    ...pageLinks((page) => !primaryKeys.has(page.key) && !guideKeys.has(page.key)),
    `- [Full product reference](${site.SITE_URL}/llms-full.txt): every feature and FAQ answer in one Markdown file`,
    "",
  ].join("\n");
  await fs.writeFile(path.join(distDir, "llms.txt"), llms, "utf8");

  // llms-full.txt ----------------------------------------------------------
  const latest = releases[0];
  const watchUrl = url(registry.pageByKey("appleWatch").path);
  const featureUrl = url(registry.pageByKey("features").path);
  const sourceLinks = (key) => sourcesFor(key).map(({ label, url }) => `- [${label}](${url})`);
  const sectionAnswers = (source, sections) =>
    sections.flatMap(({ question, id, paragraphs }) => [
      `#### [${question}](${source}#${id})`,
      "",
      ...paragraphs,
      "",
    ]);
  const full = [
    `# ${site.SITE_NAME}: full product reference`,
    "",
    `> Source: ${site.SITE_URL}/ — generated from the website's content at build time. Answers describe Peak ${site.APP_VERSION}, the version currently on the App Store.`,
    "",
    "## Key facts",
    "",
    ...facts,
    "",
    "## Website",
    "",
    ...pageLinks((page) => !guideKeys.has(page.key)),
    "",
    "## Features",
    "",
    `### [${tracking.question}](${featureUrl}#tracking)`,
    "",
    tracking.answer,
    "",
    ...tracking.options.map(({ method, records, needs }) => `- ${method}. ${records} ${needs}`),
    "",
    ...featureGroups.flatMap((group) => [
      `### ${group.title}`,
      "",
      `[Feature details](${featureUrl}#${group.id})`,
      "",
      group.summary,
      "",
      ...group.items.map((item) => `- ${item}`),
      "",
    ]),
    "## Surf guides",
    "",
    ...guides.flatMap((guide) => {
      const source = url(registry.pageByKey(guide.key).path);
      return [
        `### [${guide.heading}](${source})`,
        "",
        guide.answer,
        "",
        ...(guide.key === "journal" ? [
          `[Free surf journal CSV](${url(templatePath)})`,
          "",
          "Fictional example session",
          ...logFields.map(([label, value]) => `- ${label}: ${value}`),
          "",
        ] : []),
        ...sectionAnswers(source, guide.sections),
        ...sourceLinks(guide.key),
        "",
      ];
    }),
    "## Apple Watch surf tracking",
    "",
    `[Apple Watch import steps](${watchUrl}#steps-title)`,
    "",
    "What Peak estimates from an Apple Watch surfing workout's GPS route:",
    "",
    ...appleWatch.appleWatchMetrics.map((metric) => `- ${metric.label}: ${metric.detail}`),
    "",
    "How to log an Apple Watch surf:",
    "",
    ...appleWatch.appleWatchSteps.map((step, index) => `${index + 1}. ${step.title}. ${step.body}`),
    "",
    ...appleWatch.appleWatchPrinciples.map((principle) => `- ${principle}`),
    "",
    ...sectionAnswers(watchUrl, appleWatch.watchAnswers),
    ...sourceLinks("appleWatch"),
    "",
    "## Frequently asked questions",
    "",
    ...faqGroups.flatMap((group) => [
      `### ${group.title}`,
      "",
      ...group.items.flatMap((item) => [
        `[${item.question}](${url(registry.pageByKey("faq").path)}#${item.id})`,
        "",
        item.answer,
        "",
      ]),
    ]),
    `## Latest release: Peak ${latest.version} (${site.formatLongDate(latest.released)})`,
    "",
    `[Release notes](${url(registry.pageByKey("changelog").path)})`,
    "",
    latest.summary,
    "",
    ...latest.sections.flatMap((section) => [
      `### ${section.title}`,
      "",
      ...section.items.map((item) => `- ${item}`),
      "",
    ]),
  ].join("\n");
  await fs.writeFile(path.join(distDir, "llms-full.txt"), full, "utf8");
  console.log(
    `prerender: llms.txt and llms-full.txt (${featureGroups.length} feature groups, ${allFaqItems.length} FAQ answers)`,
  );
} finally {
  await vite.close();
}

if (failures > 0) {
  process.exitCode = 1;
}
