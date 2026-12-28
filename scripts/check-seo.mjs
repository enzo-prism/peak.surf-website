// Validate the built site (dist/) for search and answer-engine readiness.
// Runs at the end of `npm run build`, so a regression fails the deploy.
//
// Checks every page registered in client/src/seo/pages.ts for: title and
// description length and uniqueness, canonical and og:url, robots directives,
// one non-empty <h1> in the prerendered body, parseable JSON-LD that matches
// the current app version, FAQ structured data that matches visible text,
// internal links that resolve, and image alt attributes. It also checks
// sitemap.xml, robots.txt, llms.txt, llms-full.txt, and vercel.json.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createServer } from "vite";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(projectRoot, "dist");

const LIMITS = {
  title: [30, 62],
  description: [110, 160],
};

const failures = [];
const warnings = [];
const fail = (where, message) => failures.push(`${where}: ${message}`);

function decode(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function metaContent(html, attr, key) {
  const pattern = new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`, "i");
  const match = html.match(pattern);
  return match ? decode(match[1]) : null;
}

function bodyOf(html) {
  const start = html.indexOf('<div id="root">');
  const end = html.lastIndexOf("</body>");
  return start === -1 ? "" : html.slice(start, end);
}

function visibleText(markup) {
  return decode(
    markup
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " "),
  ).trim();
}

const vite = await createServer({
  configFile: path.join(projectRoot, "vite.config.ts"),
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
  logLevel: "warn",
});

try {
  const registry = await vite.ssrLoadModule("/src/seo/pages.ts");
  const site = await vite.ssrLoadModule("/src/site.ts");
  const { allFaqItems } = await vite.ssrLoadModule("/src/content/faq.ts");

  const { guides } = await vite.ssrLoadModule("/src/content/guides.ts");
  const { logFields, templatePath } = await vite.ssrLoadModule("/src/content/logTemplate.ts");
  const { watchAnswers } = await vite.ssrLoadModule("/src/content/appleWatch.ts");
  const { compass, readWind } = await vite.ssrLoadModule("/src/content/wind.ts");
  for (const facing of compass.keys()) {
    for (const from of compass.keys()) {
      const { angle, label } = readWind(facing, from);
      const projection = -Math.cos((from - facing) * Math.PI / 8);
      const expected = Math.abs(projection) < 1e-8 ? "Cross-shore"
        : projection === 1 ? "Offshore" : projection === -1 ? "Onshore"
        : projection > 0 ? "Cross-offshore" : "Cross-onshore";
      if (label !== expected || Math.abs(Math.cos(angle * Math.PI / 180) - projection) > 1e-8) {
        fail("wind", `incorrect result for beach facing ${compass[facing]} and wind from ${compass[from]}`);
      }
    }
  }
  const { tracking } = await vite.ssrLoadModule("/src/content/tracking.ts");
  const { sourcesFor, reviewedVersion } = await vite.ssrLoadModule("/src/content/sources.ts");
  if (reviewedVersion !== site.APP_VERSION) {
    fail("sources.ts", "check guide claims and pin sources to the public iOS release");
  }
  const idsByPath = new Map();
  const fullText = await fs.readFile(path.join(distDir, "llms-full.txt"), "utf8");
  const contextualLinks = new Set();
  const fragments = [];
  const distFiles = new Set();
  async function walk(directory) {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(absolute);
      else distFiles.add(`/${path.relative(distDir, absolute).split(path.sep).join("/")}`);
    }
  }
  await walk(distDir);

  const pagePaths = new Set(registry.pages.map((page) => page.path));
  const titles = new Map();
  const descriptions = new Map();
  const socialImages = new Set();

  for (const page of registry.pages) {
    const where = page.file;
    let html;
    try {
      html = await fs.readFile(path.join(distDir, page.file), "utf8");
    } catch {
      fail(where, "missing from dist");
      continue;
    }

    const expectedUrl = site.absoluteUrl(page.path);
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
    const description = metaContent(html, "name", "description");
    const robots = metaContent(html, "name", "robots");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const ogUrl = metaContent(html, "property", "og:url");

    if ((html.match(/<title>/g) ?? []).length !== 1) fail(where, "expected exactly one <title>");
    if (!title) fail(where, "missing <title>");
    else {
      const text = decode(title);
      if (text.length < LIMITS.title[0] || text.length > LIMITS.title[1]) {
        fail(where, `title is ${text.length} chars (want ${LIMITS.title.join("–")}): "${text}"`);
      }
      if (titles.has(text)) fail(where, `title duplicates ${titles.get(text)}`);
      titles.set(text, where);
    }

    if (!description) fail(where, "missing meta description");
    else {
      if (description.length < LIMITS.description[0] || description.length > LIMITS.description[1]) {
        fail(where, `description is ${description.length} chars (want ${LIMITS.description.join("–")})`);
      }
      if (descriptions.has(description)) fail(where, `description duplicates ${descriptions.get(description)}`);
      descriptions.set(description, where);
    }

    if (ogUrl !== expectedUrl) fail(where, `og:url is ${ogUrl}, expected ${expectedUrl}`);
    if (decode(title ?? "") !== page.title || page.description !== description) fail(where, "registry copy mismatch");
    if ((html.match(/<link rel="canonical"/g) ?? []).length !== Number(page.indexable)) {
      fail(where, "unexpected number of canonical tags");
    }
    if (page.key === "home" && !metaContent(html, "name", "google-site-verification")) {
      fail(where, "missing Search Console verification");
    }

    const image = metaContent(html, "property", "og:image");
    const alt = metaContent(html, "property", "og:image:alt");
    const social = page.socialDescription ?? page.description;
    const required = {
      name: {
        description: page.description, robots, "twitter:card": "summary_large_image",
        "twitter:title": page.title, "twitter:description": social, "twitter:image": image,
        "twitter:image:alt": alt, "apple-itunes-app": `app-id=${site.APP_STORE_ID}`,
      },
      property: {
        "og:title": page.title, "og:description": social, "og:url": expectedUrl,
        "og:type": page.article ? "article" : "website", "og:site_name": site.SITE_NAME,
        "og:locale": "en_US", "og:image": image, "og:image:secure_url": image,
        "og:image:width": "1200", "og:image:height": "630", "og:image:alt": alt,
        "og:image:type": page.indexable ? "image/jpeg" : "image/png",
      },
    };
    for (const [attr, tags] of Object.entries(required)) {
      for (const [key, expected] of Object.entries(tags)) {
        if (!expected || html.split(`<meta ${attr}="${key}"`).length !== 2 || metaContent(html, attr, key) !== expected) {
          fail(where, `missing, duplicate or incorrect ${key}`);
        }
      }
    }
    if (page.indexable) {
      if (image !== site.absoluteUrl(`/social/${page.key}.jpg`) || socialImages.has(image)) {
        fail(where, "expected a unique page-specific social card");
      }
      socialImages.add(image);
    }
    if (!image?.startsWith(site.SITE_URL + "/") || !distFiles.has(new URL(image).pathname)) {
      fail(where, "social preview asset missing");
    } else if (page.indexable) {
      const jpeg = await fs.readFile(path.join(distDir, new URL(image).pathname));
      // Baseline or progressive JPEG frame. The generator encodes 8-bit RGB.
      const frame = jpeg.toString("latin1").match(/\xff[\xc0\xc2]\x00\x11\x08/);
      if (jpeg.readUInt16BE(0) !== 0xffd8 || !frame ||
          jpeg.readUInt16BE(frame.index + 5) !== 630 || jpeg.readUInt16BE(frame.index + 7) !== 1200) {
        fail(where, "social JPEG dimensions disagree with Open Graph");
      }
    }

    if (page.indexable) {
      if (!robots?.startsWith("index, follow")) fail(where, `robots is "${robots}"`);
      if (canonical !== expectedUrl) fail(where, `canonical is ${canonical}, expected ${expectedUrl}`);
    } else {
      if (!robots?.startsWith("noindex")) fail(where, `non-indexable page has robots "${robots}"`);
      if (canonical) fail(where, "non-indexable page should not declare a canonical");
    }

    // Prerendered body ----------------------------------------------------
    const body = bodyOf(html);
    const text = visibleText(body);
    if (text.length < 400) fail(where, `prerendered body has only ${text.length} chars of text`);

    const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => visibleText(match[1]));
    if (h1s.length !== 1) fail(where, `expected one <h1>, found ${h1s.length}`);
    else if (!h1s[0]) fail(where, "<h1> is empty");

    const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    if (new Set(ids).size !== ids.length) fail(where, "duplicate element IDs");
    idsByPath.set(page.path, new Set(ids));
    const main = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    let previousHeading = 0;
    for (const [, level] of main.matchAll(/<h([1-6])\b/g)) {
      if (Number(level) > previousHeading + 1) fail(where, `heading jumps from h${previousHeading} to h${level}`);
      previousHeading = Number(level);
    }
    if (page.indexable) {
      for (const [, href] of main.matchAll(/href="(\/[^"]*)"/g)) {
        const target = new URL(href, site.SITE_URL).pathname;
        if (target !== page.path) contextualLinks.add(target);
      }
    }
    if (page.key === "features") {
      const facts = [tracking.answer, ...tracking.options.flatMap((row) => Object.values(row))];
      for (const fact of facts) {
        if (!text.includes(fact) || !fullText.includes(fact)) fail(where, `missing tracking fact: ${fact}`);
      }
    }
    const guide = guides.find((item) => item.key === page.key);
    const sections = page.key === "appleWatch" ? watchAnswers : guide?.sections;
    if (sections) {
      if (guide && !text.includes(guide.answer)) fail(where, "missing guide answer in prerendered HTML");
      for (const section of sections) {
        const anchor = `[${section.question}](${expectedUrl}#${section.id})`;
        if (!fullText.includes(anchor) || !section.paragraphs.every((p) => fullText.includes(p))) {
          fail(where, `missing text reference for ${section.id}`);
        }
        if (
          !ids.includes(section.id) ||
          !text.includes(section.question) ||
          section.paragraphs.some((paragraph) => !text.includes(paragraph))
        ) {
          fail(where, `missing section or answer for ${section.id}`);
        }
      }
    }
    for (const img of body.match(/<img\b[^>]*>/g) ?? []) {
      if (!/\salt="/.test(img)) fail(where, `image without alt: ${img.slice(0, 90)}`);
    }

    for (const match of html.matchAll(/\shref="([^"]+)"/g)) {
      const href = decode(match[1]);
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const { pathname, hash } = new URL(href, site.SITE_URL);
      if (hash) fragments.push({ where, pathname, hash });
      if (/\.html$/.test(pathname)) {
        fail(where, `internal link uses a .html URL: ${href}`);
        continue;
      }
      if (pagePaths.has(pathname) || distFiles.has(pathname)) continue;
      if (distFiles.has(`${pathname}.html`)) continue;
      fail(where, `internal link does not resolve: ${href}`);
    }

    for (const match of body.matchAll(/\shref="#([^"]+)"/g)) {
      if (!body.includes(`id="${match[1]}"`)) fail(where, `in-page anchor #${match[1]} has no target`);
    }

    // Structured data -----------------------------------------------------
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (blocks.length === 0) fail(where, "no JSON-LD");
    for (const block of blocks) {
      let data;
      try {
        data = JSON.parse(block[1]);
      } catch (error) {
        fail(where, `JSON-LD does not parse: ${error.message}`);
        continue;
      }
      if (data["@context"] !== "https://schema.org") fail(where, "JSON-LD missing schema.org @context");
      const graph = data["@graph"] ?? [data];
      const types = graph.flatMap((node) => [].concat(node["@type"]));

      const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList")?.itemListElement;
      if (page.key === "home") {
        if (crumbs) fail(where, "homepage must not have a single-item breadcrumb trail");
      } else if (
        !crumbs ||
        crumbs.length < 2 ||
        crumbs.at(-1).item !== expectedUrl ||
        crumbs[0].item !== site.absoluteUrl("/") ||
        crumbs.some((item, i) => item.position !== i + 1)
      ) {
        fail(where, "breadcrumb must lead from the homepage to this canonical URL");
      }
      if (page.indexable && !types.includes("MobileApplication")) fail(where, "missing app identity");
      if (page.key === "faq" && !types.includes("FAQPage")) fail(where, "missing FAQPage");
      const webPage = graph.find((node) => [].concat(node["@type"]).includes("WebPage"));
      if (!webPage) fail(where, "JSON-LD has no WebPage");
      else if (webPage.url !== expectedUrl) fail(where, `WebPage url is ${webPage.url}`);

      if (guide || page.key === "appleWatch" || page.article) {
        const article = graph.find((node) => node["@type"] === "TechArticle");
        const citations = sourcesFor(page.key);
        if (!citations.length || citations.some(({ url }) =>
          !article?.citation?.includes(url) || !main.includes(`href="${url}"`) || !fullText.includes(`](${url})`)
        )) fail(where, "release source missing in article, structured data or text reference");
        if (!sections || article?.hasPart?.length !== sections.length ||
          sections.some(({ id, question }, i) => {
            const part = article?.hasPart?.[i];
            return part?.name !== question || part.url !== expectedUrl + "#" + id || part["@id"] !== part.url;
          })) fail(where, "article section URLs and headings disagree");
        if (
          !article ||
          article.headline !== h1s[0] ||
          article.image !== image ||
          article.url !== expectedUrl ||
          article.datePublished > page.updated ||
          metaContent(html, "property", "og:type") !== "article" ||
          metaContent(html, "property", "article:published_time") !== article.datePublished ||
          metaContent(html, "property", "article:modified_time") !== page.updated ||
          webPage?.mainEntity?.["@id"] !== article["@id"] ||
          article.dateModified !== page.updated
        ) {
          fail(where, "article and visible heading or page identity disagree");
        }
      }
      for (const node of graph.filter((candidate) => candidate["@type"] === "MobileApplication")) {
        if (node["@id"] !== site.absoluteUrl("/") + "#app" || !node.sameAs?.includes(site.APP_STORE_URL)) {
          fail(where, "wrong app identity or store URL");
        }
        for (const image of node.screenshot ?? []) {
          if (!distFiles.has(new URL(image).pathname)) fail(where, `missing screenshot ${image}`);
        }
        if (node.softwareVersion !== site.APP_VERSION) {
          fail(where, `softwareVersion ${node.softwareVersion} != APP_VERSION ${site.APP_VERSION}`);
        }
        if (node.offers?.price !== "0") fail(where, "app offer must state price 0");
        if (!node.operatingSystem?.includes(site.MIN_IOS)) fail(where, "operatingSystem lacks MIN_IOS");
      }

      if (types.includes("FAQPage")) {
        const questions = webPage?.mainEntity ?? [];
        if (questions.length !== allFaqItems.length) {
          fail(where, `FAQPage has ${questions.length} questions, content has ${allFaqItems.length}`);
        }
        for (const question of questions) {
          const item = allFaqItems.find((candidate) => candidate.question === question.name);
          const target = item && `${expectedUrl}#${item.id}`;
          if (
            !item ||
            !ids.includes(item.id) ||
            question.url !== target ||
            question["@id"] !== target ||
            question.acceptedAnswer?.text !== item.answer
          )
            fail(where, `FAQ citation mismatch: ${question.name}`);
          if (!text.includes(question.name)) fail(where, `FAQ question not visible: ${question.name}`);
          if (!text.includes(question.acceptedAnswer.text)) {
            fail(where, `FAQ answer not visible word for word: ${question.name}`);
          }
        }
      }
    }

    if (/\b3\.2\b/.test(text) && !/\b3\.2\b/.test(site.APP_VERSION)) {
      warnings.push(`${where}: visible text mentions 3.2; check for a stale version`);
    }
  }

  for (const { where, pathname, hash } of fragments) {
    if (!idsByPath.get(pathname)?.has(hash.slice(1))) fail(where, `broken link to ${pathname}${hash}`);
  }

  for (const page of registry.indexablePages) {
    if (page.key !== "home" && !contextualLinks.has(page.path)) {
      fail(page.file, "no link from the main content of another indexable page");
    }
  }
  const csv = await fs.readFile(path.join(distDir, templatePath), "utf8").catch(() => "");
  if (csv.trim() !== logFields.map(([label]) => `"${label.replaceAll('"', '""')}"`).join(",")) {
    fail(templatePath, "template must contain just the column headings from the visible example");
  }

  // Site files -------------------------------------------------------------
  const sitemap = await fs.readFile(path.join(distDir, "sitemap.xml"), "utf8").catch(() => "");
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expectedSitemap = registry.indexablePages.map((page) => site.absoluteUrl(page.path));
  if (sitemapUrls.join("\n") !== expectedSitemap.join("\n")) {
    fail("sitemap.xml", `urls ${JSON.stringify(sitemapUrls)} != indexable pages`);
  }

  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  for (const [index, page] of registry.indexablePages.entries()) {
    const entry = entries[index]?.[1] ?? "";
    if (!entry.includes(`<lastmod>${page.updated}</lastmod>`) || page.updated > new Date().toISOString().slice(0, 10)) {
      fail(page.file, "invalid sitemap revision date");
    }
    const html = await fs.readFile(path.join(distDir, page.file), "utf8");
    for (const [, src] of html.matchAll(/<img [^>]*?src="(\/app-screens\/[^"]+)"/g)) {
      if (!distFiles.has(src) || !entry.includes(`<image:loc>${site.absoluteUrl(src)}</image:loc>`)) {
        fail(page.file, `missing screenshot or sitemap image ${src}`);
      }
    }
  }

  const robots = await fs.readFile(path.join(distDir, "robots.txt"), "utf8").catch(() => "");
  if (!robots.includes(`Sitemap: ${site.SITE_URL}/sitemap.xml`)) fail("robots.txt", "missing Sitemap line");
  if (/^disallow:\s*\//im.test(robots) || !robots.includes("User-agent: *\nAllow: /")) {
    fail("robots.txt", "public site must allow crawling");
  }

  const llms = await fs.readFile(path.join(distDir, "llms.txt"), "utf8").catch(() => "");
  if (!llms.startsWith(`# ${site.SITE_NAME}`)) fail("llms.txt", "missing H1");
  for (const pageUrl of expectedSitemap) {
    if (!llms.includes(`](${pageUrl})`)) fail("llms.txt", `does not link ${pageUrl}`);
  }
  if (!llms.includes(`Peak ${site.APP_VERSION} requires`) || !llms.includes(`](${site.APP_STORE_URL})`) ||
      !llms.includes(`](${site.absoluteUrl(templatePath)})`)) fail("llms.txt", "stale version or missing downloads");

  for (const item of allFaqItems) {
    const source = site.absoluteUrl(registry.pageByKey("faq").path) + "#" + item.id;
    if (!fullText.includes(`[${item.question}](${source})`)) fail("llms-full.txt", `missing source for ${item.id}`);
    if (!fullText.includes(item.answer)) fail("llms-full.txt", `missing FAQ answer: ${item.question}`);
  }

  for (const guide of guides) {
    if (!fullText.includes(guide.answer)) fail("llms-full.txt", `missing answer for ${guide.key}`);
  }
  for (const match of (llms + "\n" + fullText).matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
    const { origin, pathname, hash } = new URL(match[1]);
    if (origin !== site.SITE_URL) continue;
    if (hash ? !idsByPath.get(pathname)?.has(hash.slice(1)) : !(pagePaths.has(pathname) || distFiles.has(pathname))) {
      fail("llms", `broken source link ${match[1]}`);
    }
  }
  const vercel = JSON.parse(await fs.readFile(path.join(projectRoot, "vercel.json"), "utf8"));
  if (vercel.cleanUrls !== true) fail("vercel.json", "cleanUrls must be true (canonicals are extensionless)");
  if (vercel.trailingSlash !== false) fail("vercel.json", "trailingSlash must be false");

  if (!distFiles.has("/404.html")) fail("dist", "missing 404.html");
} finally {
  await vite.close();
}

for (const warning of warnings) console.warn(`seo-check warning: ${warning}`);
if (failures.length > 0) {
  for (const failure of failures) console.error(`seo-check: ${failure}`);
  console.error(`seo-check: ${failures.length} problem(s)`);
  process.exitCode = 1;
} else {
  console.log("seo-check: all pages, structured data, sitemap, robots, and llms files passed");
}
