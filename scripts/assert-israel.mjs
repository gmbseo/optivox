import { readFileSync, readdirSync, statSync } from "node:fs";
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

const html = files.filter((path) => path.endsWith(".html"));

for (const path of html) {
  const text = readFileSync(path, "utf8");
  const canonical = text.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  assert(canonical.startsWith("https://optivox.co.il/"), `${path} canonical is ${canonical || "missing"}`);
  assert(!text.includes("LocalBusiness") || text.includes("Tel Aviv") || text.includes("תל אביב") || text.includes("ישראל") || text.includes('"IL"'), `${path} keeps the Israel business`);

  const hreflangs = [...text.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)].map((match) => match[1]);
  if (!text.includes('name="robots" content="noindex')) {
    assert(hreflangs.length >= 3, `${path} has hreflang alternates`);
  }
  for (const href of hreflangs) {
    assert(href.startsWith("https://optivox.co.il/"), `${path} hreflang stays on co.il (${href})`);
  }
  assert(!text.includes("/services/local-seo/"), `${path} has no UAE local-seo route`);

  if (isEnglishHtml(path)) {
    assert(text.includes('href="https://optivox.io/"'), `${path} links to Optivox UAE`);
    assert(text.includes("Optivox UAE"), `${path} labels the UAE site`);
  } else {
    assert(!text.includes("optivox.io"), `${path} Hebrew output does not mention optivox.io`);
    assert(!text.includes("Optivox UAE"), `${path} Hebrew output has no UAE footer link`);
  }
}

const home = readFileSync("dist/index.html", "utf8");
assert(home.includes("LocalBusiness"), "Hebrew home schema still includes LocalBusiness");
assert(home.includes("ישראל") || home.includes("Israel"), "Hebrew home schema still serves Israel");

const sitemapFiles = files.filter((path) => path.endsWith(".xml"));
assert(sitemapFiles.length > 0, "Israel sitemap exists");
for (const path of sitemapFiles) {
  const text = readFileSync(path, "utf8");
  assert(!text.includes("optivox.io"), `${path} does not list optivox.io`);
  assert(text.includes("optivox.co.il"), `${path} lists optivox.co.il`);
}

const robots = readFileSync("dist/robots.txt", "utf8");
assert(robots.includes("Sitemap: https://optivox.co.il/sitemap-index.xml"), "Israel robots sitemap");

if (failed) {
  console.error(`${failed} Israel assertion(s) failed`);
  process.exit(1);
}
console.log(`Israel output checks passed (${html.length} html files)`);
