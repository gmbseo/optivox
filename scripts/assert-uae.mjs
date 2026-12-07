import { readFileSync, existsSync } from "node:fs";

const root = "uae/dist";
let failed = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`FAIL ${message}`);
    failed += 1;
  }
}

function read(path) {
  assert(existsSync(path), `${path} exists`);
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

const pages = [
  ["/", `${root}/index.html`, { faq: true }],
  ["/about/", `${root}/about/index.html`, { crumb: true }],
  ["/contact/", `${root}/contact/index.html`, { crumb: true }],
  ["/services/website-development/", `${root}/services/website-development/index.html`, { faq: true, service: true, crumb: true }],
  ["/services/local-seo/", `${root}/services/local-seo/index.html`, { faq: true, service: true, crumb: true }],
  ["/services/seo/", `${root}/services/seo/index.html`, { faq: true, service: true, crumb: true }],
  ["/services/ai-search-optimization/", `${root}/services/ai-search-optimization/index.html`, { faq: true, service: true, crumb: true }],
];

for (const [urlPath, file, flags] of pages) {
  const text = read(file);
  const canonical = `https://optivox.io${urlPath}`;
  assert(text.includes(`<link rel="canonical" href="${canonical}"`), `${file} canonical ${canonical}`);
  assert(!text.includes("hreflang"), `${file} has no hreflang`);
  assert(!text.includes("LocalBusiness"), `${file} has no LocalBusiness`);
  assert(!text.includes("mailto:"), `${file} has no mailto`);
  assert(!text.includes("tel:"), `${file} has no tel link`);
  assert(!text.includes("WeWork"), `${file} has no Israel office`);
  assert(!text.includes("055-245"), `${file} does not show the phone`);
  assert(!text.includes("+972-55"), `${file} does not show the international phone`);
  assert(!text.includes("@gmail") && !text.includes("optivox.manage"), `${file} publishes no email address`);
  assert(text.includes('"@type":["Organization","ProfessionalService"]') || text.includes('"@type": ["Organization", "ProfessionalService"]'), `${file} organization types`);
  assert(text.includes("https://optivox.co.il/"), `${file} sameAs links the Israel site`);
  assert(text.includes("Dubai") && text.includes("Abu Dhabi"), `${file} names Dubai and Abu Dhabi`);
  assert(text.includes('href="https://optivox.co.il/en/"'), `${file} footer links to Optivox Israel`);
  assert(text.includes("Optivox Israel"), `${file} labels the Israel site`);
  assert(!/testimonial|case stud/i.test(text), `${file} does not publish testimonials or case studies`);
  assert(text.includes('"@graph"'), `${file} uses a schema graph`);
  if (flags.faq) assert(text.includes("FAQPage"), `${file} has FAQPage`);
  if (flags.service) assert(text.includes('"#service"') || text.includes("#service"), `${file} has Service`);
  if (flags.crumb) assert(text.includes("BreadcrumbList"), `${file} has BreadcrumbList`);
}

const website = read(`${root}/services/website-development/index.html`);
assert(/website design in dubai/i.test(website), "website page targets website design in Dubai");
assert(/web development in dubai/i.test(website), "website page targets web development in Dubai");

const local = read(`${root}/services/local-seo/index.html`);
assert(/local seo in dubai/i.test(local), "local page targets local SEO in Dubai");

const seo = read(`${root}/services/seo/index.html`);
const seoTitle = seo.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
assert(!/seo agency/i.test(seoTitle), `SEO title is not the secondary term (${seoTitle})`);
assert((seo.match(/SEO agency in Dubai/g) ?? []).length === 2, "secondary term is the FAQ question and its schema copy");

const thanks = read(`${root}/contact/thanks/index.html`);
assert(thanks.includes('name="robots" content="noindex, follow"'), "thanks is noindex");
const missing = read(`${root}/404.html`);
assert(missing.includes('name="robots" content="noindex, follow"'), "404 is noindex");

const robots = read(`${root}/robots.txt`);
assert(robots.includes("Sitemap: https://optivox.io/sitemap-index.xml"), "UAE robots sitemap");
assert(robots.includes("Disallow: /contact/thanks/"), "UAE robots disallows thanks");

const llms = read(`${root}/llms.txt`);
assert(llms.includes("https://optivox.io/"), "llms.txt uses the UAE origin");
assert(!/^Phone:/m.test(llms), "llms.txt does not publish a phone line");
assert(!llms.includes("@"), "llms.txt publishes no email address");

const sitemap = read(`${root}/sitemap-0.xml`);
for (const [urlPath] of pages) {
  assert(sitemap.includes(`https://optivox.io${urlPath}`), `sitemap lists ${urlPath}`);
}
assert(!sitemap.includes("optivox.co.il"), "UAE sitemap does not list the Israel host");
assert(!sitemap.includes("thanks"), "UAE sitemap omits the thanks page");
assert(!sitemap.includes("<xhtml:link"), "UAE sitemap has no hreflang alternates");
assert(!sitemap.includes("/404"), "UAE sitemap omits the 404");

if (failed) {
  console.error(`${failed} UAE assertion(s) failed`);
  process.exit(1);
}
console.log("UAE output checks passed");
