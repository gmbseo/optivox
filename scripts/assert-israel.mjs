import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const files = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else files.push(path);
  }
}

walk(root);

let failed = 0;
function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL ${message}`);
    failed += 1;
  }
}

function isEnglishHtml(path) {
  return path.endsWith(".html") && (path === "dist/en/index.html" || path.includes("/en/"));
}

function toNeutral(distHtmlPath) {
  let rel = distHtmlPath.replace(/^dist/, "");
  rel = rel.replace(/index\.html$/, "");
  if (rel.endsWith(".html")) rel = rel.slice(0, -".html".length);
  if (!rel.endsWith("/")) rel += "/";
  if (rel === "/en/") return "/";
  if (rel.startsWith("/en/")) return rel.slice(3);
  return rel;
}

const html = files.filter((path) => path.endsWith(".html"));
const englishNeutrals = new Set(html.filter(isEnglishHtml).map(toNeutral));

for (const path of html) {
  const text = readFileSync(path, "utf8");
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  assert(canonical.startsWith("https://optivox.co.il/"), `${path} canonical is ${canonical || "missing"}`);
  assert(!text.includes("LocalBusiness") || text.includes("Tel Aviv") || text.includes("תל אביב") || text.includes("ישראל") || text.includes('"IL"'), `${path} keeps the Israel business`);

  const hreflangs = [...text.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)].map((match) => match[1]);
  const neutral = toNeutral(path);
  const bilingual = englishNeutrals.has(neutral);
  if (!text.includes('name="robots" content="noindex')) {
    if (bilingual) {
      assert(hreflangs.length >= 3, `${path} has hreflang alternates`);
      assert(hreflangs.some((href) => new URL(href).pathname.startsWith("/en")), `${path} hreflang includes English`);
    } else {
      assert(
        hreflangs.every((href) => !new URL(href).pathname.startsWith("/en")),
        `${path} has no hreflang to a missing English page`,
      );
    }
  }
  const crossSiteArticle = path === "dist/blog/google-ai-search-guidance-2026/index.html";
  for (const href of hreflangs) {
    if (crossSiteArticle) continue;
    assert(href.startsWith("https://optivox.co.il/"), `${path} hreflang stays on co.il (${href})`);
  }
  if (isEnglishHtml(path)) {
    assert(!text.includes('href="/blog/"') && !text.includes('href="/en/blog/"'), `${path} does not link to the Hebrew-only blog`);
    assert(!text.includes("/areas/"), `${path} does not link to Hebrew-only area pages`);
    assert(!text.includes("/services/google-maps/"), `${path} does not link to the Hebrew-only Maps page`);
  } else if (!path.endsWith("/404.html") && path !== "dist/404.html") {
    assert(text.includes('href="/blog/"'), `${path} links to the blog`);
  }
  assert(!text.includes("/services/local-seo/"), `${path} has no UAE local-seo route`);
  assert(text.includes("https://www.linkedin.com/in/optivox-manager-5a6a4b457/"), `${path} links LinkedIn`);
  assert(text.includes('property="og:site_name" content="Optivox קידום אתרים"'), `${path} og:site_name is the full brand`);
  assert(text.includes("© ") && text.includes("Optivox קידום אתרים"), `${path} copyright uses the full brand`);
  const pageTitle = text.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  assert(pageTitle.includes("Optivox קידום אתרים"), `${path} title uses the full brand (${pageTitle})`);
  assert(!/\|\s*Optivox\s*$/.test(pageTitle), `${path} title does not end with short brand (${pageTitle})`);

  if (isEnglishHtml(path)) {
    assert(text.includes('href="https://optivox.io/"'), `${path} links to Optivox UAE`);
    assert(text.includes("Optivox UAE"), `${path} labels the UAE site`);
  } else if (path !== "dist/blog/google-ai-search-guidance-2026/index.html") {
    assert(!text.includes("optivox.io"), `${path} Hebrew output does not mention optivox.io`);
    assert(!text.includes("Optivox UAE"), `${path} Hebrew output has no UAE footer link`);
  }

  const publisher = text.match(/<script async src="https:\/\/news\.google\.com\/swg\/js\/v1\/publisher\.js"><\/script>/g) ?? [];
  assert(publisher.length === 1, `${path} loads publisher.js once`);
  assert(text.indexOf("publisher.js") < text.indexOf("</head>"), `${path} loads publisher.js in head`);
  assert(text.includes("google-favorites-btn"), `${path} renders the favorites button`);
  assert(text.includes('data-theme="dark"'), `${path} footer favorites button is dark`);
  assert(!text.includes('data-lang="he"'), `${path} does not send Hebrew as data-lang he`);
  if (isEnglishHtml(path)) {
    assert(text.includes('data-lang="en"'), `${path} favorites lang is en`);
    assert(!text.includes('data-lang="iw"'), `${path} English page does not use iw`);
  } else {
    assert(text.includes('data-lang="iw"'), `${path} favorites lang is iw`);
  }
  const blogArticle = /\/blog\/[^/]+\/index\.html$/.test(path);
  if (blogArticle) {
    assert(text.includes('data-theme="light"'), `${path} article favorites button is light`);
    assert(text.includes("הוסיפו את האתר למועדפים"), `${path} article favorites caption`);
    assert((text.match(/google-favorites-btn/g) ?? []).length === 2, `${path} has footer and article buttons`);
    assert(text.includes("נכתב על ידי"), `${path} has a byline`);
    assert(text.includes(">Optivox קידום אתרים</a>"), `${path} byline uses the full brand`);
    assert(text.includes('"name":"Optivox קידום אתרים"') || text.includes('"name": "Optivox קידום אתרים"'), `${path} article schema uses the full brand`);
  } else {
    assert(!text.includes('data-theme="light"'), `${path} keeps the light favorites button off non-articles`);
    assert((text.match(/google-favorites-btn/g) ?? []).length === 1, `${path} has one favorites button`);
  }
}

const home = readFileSync("dist/index.html", "utf8");
assert(home.includes("LocalBusiness"), "Hebrew home schema still includes LocalBusiness");
assert(home.includes("ישראל") || home.includes("Israel"), "Hebrew home schema still serves Israel");

const sitemapFiles = files.filter((path) => path.endsWith(".xml"));
assert(sitemapFiles.length > 0, "Israel sitemap exists");
function urlBlocks(xml) {
  return xml.match(/<url>[\s\S]*?<\/url>/g) ?? [];
}

for (const path of sitemapFiles) {
  const text = readFileSync(path, "utf8");
  const blocks = urlBlocks(text);
  const others = blocks.filter((block) => !block.includes("google-ai-search-guidance-2026/")).join("\n");
  assert(!others.includes("optivox.io"), `${path} lists optivox.io only on the guidance article`);
  if (path.endsWith("sitemap-index.xml") || blocks.length === 0) {
    assert(text.includes("optivox.co.il"), `${path} lists optivox.co.il`);
  }
}

const robots = readFileSync("dist/robots.txt", "utf8");
assert(robots.includes("Sitemap: https://optivox.co.il/sitemap-index.xml"), "Israel robots sitemap");

function read(file) {
  assert(existsSync(file), `${file} exists`);
  return existsSync(file) ? readFileSync(file, "utf8") : "";
}

const newPages = [
  ["dist/blog/index.html", ["Blog", "BreadcrumbList"], []],
  ["dist/blog/what-is-geo/index.html", ["BlogPosting", "Article", "FAQPage", "BreadcrumbList", "datePublished"], ["מה זה GEO"]],
  ["dist/blog/seo-for-small-business/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["קידום אתרים לעסקים קטנים"]],
  ["dist/blog/how-to-choose-an-seo-agency/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["איך לבחור חברת קידום אתרים"]],
  ["dist/blog/wordpress-seo/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["קידום אתרי וורדפרס"]],
  ["dist/blog/why-site-not-on-google/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["למה האתר שלי לא מופיע בגוגל"]],
  ["dist/blog/add-business-google-maps/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["איך מוסיפים עסק לגוגל מפות"]],
  [
    "dist/blog/how-to-appear-in-ai-answers/index.html",
    ["BlogPosting", "Article", "FAQPage", "BreadcrumbList", "datePublished", "dateModified", "2026-12-10"],
    ["איך להופיע בתשובות"],
  ],
  [
    "dist/blog/google-ai-search-guidance-2026/index.html",
    ["BlogPosting", "Article", "FAQPage", "BreadcrumbList", "datePublished", "2026-12-10", "hreflang=\"he-IL\"", "hreflang=\"en-AE\"", "hreflang=\"ar-AE\"", "hreflang=\"x-default\""],
    ["ההנחיות החדשות של גוגל", "AI Overviews"],
  ],
  ["dist/services/google-maps/index.html", ["#service", "FAQPage", "BreadcrumbList"], ["קידום בגוגל מפות", "קידום אתרים מקומי", "Google Business Profile"]],
  ["dist/areas/tel-aviv/index.html", ["#service", "FAQPage", "BreadcrumbList", '"City"', "דרך מנחם בגין 144", "6492102", "WeWork Midtown"], ["קידום אתרים בתל אביב"]],
  ["dist/areas/center/index.html", ["#service", "FAQPage", "BreadcrumbList", "AdministrativeArea", "רמת גן", "דרך מנחם בגין 144", "WeWork Midtown"], ["קידום אתרים במרכז"]],
  ["dist/areas/jerusalem/index.html", ["#service", "FAQPage", "BreadcrumbList", '"City"', "ירושלים", "דרך מנחם בגין 144", "WeWork Midtown"], ["קידום אתרים בירושלים"]],
  ["dist/blog/google-business-profile-israel/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["פרופיל עסק בגוגל"]],
  ["dist/blog/found-on-google-and-ai/index.html", ["BlogPosting", "FAQPage", "BreadcrumbList"], ["בתשובות AI"]],
];

for (const [file, needles, phrases] of newPages) {
  const text = read(file);
  const title = text.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  const description = text.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  assert(title.length > 0 && title.length <= 60, `${file} title length ${title.length}: ${title}`);
  assert(description.length > 0 && description.length <= 155, `${file} description length ${description.length}`);
  assert(!text.includes("mailto:"), `${file} publishes no email link`);
  assert(!text.includes("@gmail") && !text.includes("optivox.manage"), `${file} publishes no email address`);
  for (const needle of needles) assert(text.includes(needle), `${file} includes ${needle}`);
  for (const phrase of phrases) assert(text.includes(phrase), `${file} includes ${phrase}`);
  if (file.includes("/blog/") && file !== "dist/blog/index.html") {
    assert(text.includes('"#organization"') || text.includes("#organization"), `${file} links the article to the organization`);
  }
}

const sitemap = readFileSync("dist/sitemap-0.xml", "utf8");
for (const url of [
  "https://optivox.co.il/blog/",
  "https://optivox.co.il/blog/what-is-geo/",
  "https://optivox.co.il/blog/seo-for-small-business/",
  "https://optivox.co.il/blog/how-to-choose-an-seo-agency/",
  "https://optivox.co.il/blog/wordpress-seo/",
  "https://optivox.co.il/blog/why-site-not-on-google/",
  "https://optivox.co.il/blog/add-business-google-maps/",
  "https://optivox.co.il/blog/how-to-appear-in-ai-answers/",
  "https://optivox.co.il/blog/google-ai-search-guidance-2026/",
  "https://optivox.co.il/services/google-maps/",
  "https://optivox.co.il/areas/tel-aviv/",
  "https://optivox.co.il/areas/center/",
  "https://optivox.co.il/areas/jerusalem/",
  "https://optivox.co.il/blog/google-business-profile-israel/",
  "https://optivox.co.il/blog/found-on-google-and-ai/",
]) {
  assert(sitemap.includes(url), `sitemap lists ${url}`);
}
assert(!sitemap.includes("https://optivox.co.il/en/blog/"), "sitemap has no English blog URL");
const guidanceSitemap = urlBlocks(sitemap).find((block) => block.includes("<loc>https://optivox.co.il/blog/google-ai-search-guidance-2026/</loc>")) ?? "";
assert(guidanceSitemap.includes('hreflang="he-IL"'), "guidance sitemap hreflang he-IL");
assert(guidanceSitemap.includes('hreflang="en-AE" href="https://optivox.io/blog/google-ai-search-guidance-2026/"'), "guidance sitemap hreflang en-AE");
assert(guidanceSitemap.includes('hreflang="ar-AE" href="https://optivox.io/ar/blog/google-ai-search-guidance-2026/"'), "guidance sitemap hreflang ar-AE");
assert(guidanceSitemap.includes('hreflang="x-default" href="https://optivox.io/blog/google-ai-search-guidance-2026/"'), "guidance sitemap hreflang x-default");
assert(!sitemap.replace(guidanceSitemap, "").includes("optivox.io"), "Israel sitemap lists optivox.io only on the guidance article");
assert(!sitemap.includes("https://optivox.co.il/en/areas/"), "sitemap has no English area URL");
assert(!sitemap.includes("https://optivox.co.il/en/services/google-maps/"), "sitemap has no English Maps URL");
const rootNetlify = readFileSync("netlify.toml", "utf8");
assert(!rootNetlify.includes("#service=:service"), "Israel contact query is not redirected onto a hash");

const llms = readFileSync("dist/llms.txt", "utf8");
assert(llms.includes("https://optivox.co.il/blog/what-is-geo/"), "llms.txt lists the GEO article");
assert(llms.includes("https://optivox.co.il/blog/how-to-appear-in-ai-answers/"), "llms.txt lists the AI answers article");
assert(llms.includes("https://optivox.co.il/blog/google-ai-search-guidance-2026/"), "llms.txt lists the Google guidance article");

const guidance = read("dist/blog/google-ai-search-guidance-2026/index.html");
assert((guidance.match(/rel="canonical"/g) ?? []).length === 1, "guidance article has one canonical");
assert(guidance.includes('rel="canonical" href="https://optivox.co.il/blog/google-ai-search-guidance-2026/"'), "guidance canonical is self-referencing");
assert(guidance.includes('hreflang="he-IL" href="https://optivox.co.il/blog/google-ai-search-guidance-2026/"'), "guidance hreflang he-IL");
assert(guidance.includes('hreflang="en-AE" href="https://optivox.io/blog/google-ai-search-guidance-2026/"'), "guidance hreflang en-AE");
assert(guidance.includes('hreflang="ar-AE" href="https://optivox.io/ar/blog/google-ai-search-guidance-2026/"'), "guidance hreflang ar-AE");
assert(guidance.includes('hreflang="x-default" href="https://optivox.io/blog/google-ai-search-guidance-2026/"'), "guidance hreflang x-default");
const guidanceAlternates = [...guidance.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((match) => match[1]);
assert(!guidanceAlternates.includes("en"), "guidance alternate links do not use a bare en hreflang");
assert(guidance.includes('rel="noopener"'), "guidance external links use rel noopener");
assert(!guidance.includes("Optivox UAE"), "guidance article has no UAE footer label");
assert(!guidance.includes("mailto:"), "guidance publishes no email");
assert((guidance.match(/<h1[\s>]/g) ?? []).length === 1, "guidance article has one h1");

const seoEn = read("dist/en/services/seo/index.html");
assert(seoEn.includes('hreflang="en"'), "co.il English pair still uses hreflang en");
assert(seoEn.includes('hreflang="he-IL"'), "co.il English pair still uses he-IL");
assert(!seoEn.includes("en-AE"), "co.il English pair does not use en-AE");
assert((seoEn.match(/rel="canonical"/g) ?? []).length === 1, "co.il SEO page has one canonical");
assert(llms.includes("https://optivox.co.il/services/google-maps/"), "llms.txt lists Maps");
assert(llms.includes("https://optivox.co.il/areas/tel-aviv/"), "llms.txt lists Tel Aviv");
assert(llms.includes("https://optivox.co.il/areas/center/"), "llms.txt lists the center");
assert(llms.includes("https://optivox.co.il/areas/jerusalem/"), "llms.txt lists Jerusalem");
assert(llms.includes("https://optivox.co.il/blog/google-business-profile-israel/"), "llms.txt lists the profile article");
assert(llms.includes("https://optivox.co.il/blog/found-on-google-and-ai/"), "llms.txt lists the findability article");
assert(llms.includes("https://optivox.co.il/blog/why-site-not-on-google/"), "llms.txt lists the not-on-Google article");
assert(llms.includes("https://optivox.co.il/blog/add-business-google-maps/"), "llms.txt lists the add-business Maps article");

const contact = read("dist/contact/index.html");
assert(contact.includes("https://optivox.co.il/og-image-he.jpg"), "Hebrew contact uses the Hebrew OG banner");
assert(contact.includes('og:image:width" content="1200"'), "Hebrew contact OG width");
assert(contact.includes('og:image:height" content="630"'), "Hebrew contact OG height");
assert(contact.includes("GTM-55XBV4NB"), "Hebrew contact includes GTM");
assert((contact.match(/googletagmanager.com\/gtm.js/g) ?? []).length === 1, "Hebrew contact loads GTM once");
const contactEn = read("dist/en/contact/index.html");
assert(contactEn.includes("https://optivox.co.il/og-image-en.jpg"), "English contact uses the English OG banner");

function articleWords(file) {
  const raw = readFileSync(file, "utf8");
  const fm = raw.match(/^---[\s\S]*?\n---\n/)?.[0] ?? "";
  const body = raw.slice(fm.length);
  const faqs = [...fm.matchAll(/[qa]: "([^"]*)"/g)].map((match) => match[1]).join(" ");
  const text = `${body} ${faqs}`.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[#>*_`]/g, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

for (const file of readdirSync("src/content/blog")) {
  const count = articleWords(`src/content/blog/${file}`);
  assert(count >= 1200 && count <= 1800, `${file} is ${count} words`);
}

if (failed) {
  console.error(`${failed} Israel assertion(s) failed`);
  process.exit(1);
}
console.log(`Israel output checks passed (${html.length} html files)`);
