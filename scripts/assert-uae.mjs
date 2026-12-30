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

function assertFavorites(text, file, lang, article = false) {
  const publisher = text.match(/<script async src="https:\/\/news\.google\.com\/swg\/js\/v1\/publisher\.js"><\/script>/g) ?? [];
  assert(publisher.length === 1, `${file} loads publisher.js once`);
  assert(text.indexOf("publisher.js") < text.indexOf("</head>"), `${file} loads publisher.js in head`);
  assert(text.includes("google-favorites-btn"), `${file} renders the favorites button`);
  assert(text.includes(`data-lang="${lang}"`), `${file} favorites lang is ${lang}`);
  assert(text.includes('data-theme="dark"'), `${file} footer favorites button is dark`);
  assert(!text.includes('data-lang="he"') && !text.includes('data-lang="iw"'), `${file} does not use a Hebrew favorites code`);
  if (article) {
    assert(text.includes('data-theme="light"'), `${file} article favorites button is light`);
    const caption = lang === "ar" ? "أضيفوا الموقع إلى المفضلة" : "Add this site to your favorites";
    assert(text.includes(caption), `${file} article favorites caption`);
    assert((text.match(/google-favorites-btn/g) ?? []).length === 2, `${file} has footer and article buttons`);
  } else {
    assert(!text.includes('data-theme="light"'), `${file} keeps the light favorites button off non-articles`);
    assert((text.match(/google-favorites-btn/g) ?? []).length === 1, `${file} has one favorites button`);
  }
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
  assert(!text.includes("LocalBusiness"), `${file} has no LocalBusiness`);
  assert(!text.includes("mailto:"), `${file} has no mailto`);
  assert(!text.includes("tel:"), `${file} has no tel link`);
  assert(!text.includes("WeWork"), `${file} has no Israel office`);
  assert(!text.includes("055-245"), `${file} does not show the phone`);
  assert(!text.includes("+972-55"), `${file} does not show the international phone`);
  assert(!text.includes("@gmail") && !text.includes("optivox.manage"), `${file} publishes no email address`);
  assert(text.includes('"@type":["Organization","ProfessionalService"]') || text.includes('"@type": ["Organization", "ProfessionalService"]'), `${file} organization types`);
  assert(text.includes("https://optivox.co.il/"), `${file} sameAs links the Israel site`);
  assert(text.includes('"name":"Optivox קידום אתרים"') || text.includes('"name": "Optivox קידום אתרים"'), `${file} schema name is the full brand`);
  assert(text.includes('"alternateName":"Optivox"') || text.includes('"alternateName": "Optivox"'), `${file} schema alternateName is Optivox`);
  assert(text.includes("https://www.linkedin.com/in/optivox-manager-5a6a4b457/"), `${file} links LinkedIn`);
  assert(text.includes("https://x.com/OptivoxGMB"), `${file} links X`);
  assert(text.includes("https://www.instagram.com/optivoxgmb/"), `${file} links Instagram`);
  assert(text.includes("https://www.threads.com/@optivoxgmb"), `${file} links Threads`);
  assert(text.includes("https://www.facebook.com/optivox/"), `${file} links Facebook`);
  assert(text.includes("https://www.youtube.com/@OptivoxGMB"), `${file} links YouTube`);
  assert(text.includes("https://www.pinterest.com/optivoxgmb/"), `${file} links Pinterest`);
  assert(text.includes('property="og:site_name" content="Optivox קידום אתרים"'), `${file} og:site_name is the full brand`);
  const pageTitle = text.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  assert(pageTitle.includes("Optivox קידום אתרים"), `${file} title uses the full brand (${pageTitle})`);
  assert(text.includes("© ") && text.includes("Optivox קידום אתרים"), `${file} copyright uses the full brand`);
  assert(text.includes("Dubai") && text.includes("Abu Dhabi"), `${file} names Dubai and Abu Dhabi`);
  assert(text.includes('href="https://optivox.co.il/en/"'), `${file} footer links to Optivox Israel`);
  assert(text.includes("Optivox Israel"), `${file} labels the Israel site`);
  assert(!/testimonial|case stud/i.test(text), `${file} does not publish testimonials or case studies`);
  assert(text.includes('"@graph"'), `${file} uses a schema graph`);
  assert(text.includes('hreflang="en-AE"'), `${file} hreflang en-AE`);
  assert(text.includes('hreflang="ar-AE"'), `${file} hreflang ar-AE`);
  assert(text.includes('hreflang="x-default"'), `${file} hreflang x-default`);
  assert(!text.includes('hreflang="he-IL"'), `${file} has no cross-site hreflang`);
  assert((text.match(/rel="canonical"/g) ?? []).length === 1, `${file} has one canonical`);
  if (flags.faq) assert(text.includes("FAQPage"), `${file} has FAQPage`);
  if (flags.service) assert(text.includes('"#service"') || text.includes("#service"), `${file} has Service`);
  if (flags.crumb) assert(text.includes("BreadcrumbList"), `${file} has BreadcrumbList`);
  assertFavorites(text, file, "en");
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
assert(robots.includes("Disallow: /ar/contact/thanks/"), "UAE robots disallows the Arabic thanks page");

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
assert(sitemap.includes("<xhtml:link"), "UAE sitemap has hreflang alternates");
assert(!sitemap.includes("/404"), "UAE sitemap omits the 404");

function sitemapBlock(xml, loc) {
  const match = xml.match(new RegExp(`<url>[\\s\\S]*?<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?</url>`));
  assert(match, `sitemap has a url block for ${loc}`);
  return match?.[0] ?? "";
}

for (const urlPath of ["/", "/about/", "/blog/", "/blog/google-ai-search-guidance-2026/", "/services/seo/"]) {
  const arPath = urlPath === "/" ? "/ar/" : `/ar${urlPath}`;
  const enLoc = `https://optivox.io${urlPath}`;
  const arLoc = `https://optivox.io${arPath}`;
  for (const loc of [enLoc, arLoc]) {
    const block = sitemapBlock(sitemap, loc);
    assert(block.includes('hreflang="en-AE"'), `${loc} sitemap hreflang en-AE`);
    assert(block.includes('hreflang="ar-AE"'), `${loc} sitemap hreflang ar-AE`);
    assert(block.includes('hreflang="x-default"'), `${loc} sitemap hreflang x-default`);
    assert(block.includes(`href="${enLoc}"`), `${loc} sitemap x-default or en points at English`);
    assert(block.includes(`href="${arLoc}"`), `${loc} sitemap lists the Arabic URL`);
    assert(!block.includes("he-IL"), `${loc} sitemap stays on the .io pair`);
  }
}

const netlify = readFileSync("uae/netlify.toml", "utf8");
assert(netlify.includes('from = "/ar/*"'), "UAE config routes unknown Arabic paths");
assert(netlify.includes('to = "/ar/404/"'), "UAE config serves the Arabic 404 page");
assert(netlify.includes("status = 404"), "UAE Arabic fallback uses status 404");
assert(!netlify.includes("#service=:service"), "UAE contact query is not redirected onto a hash");

for (const urlPath of ["/", "/about/", "/contact/", "/services/website-development/", "/services/local-seo/", "/services/seo/", "/services/ai-search-optimization/"]) {
  const arPath = urlPath === "/" ? "/ar/" : `/ar${urlPath}`;
  const file = `${root}${arPath}index.html`;
  const text = read(file);
  assert(text.includes(`lang="ar"`) && text.includes('dir="rtl"'), `${file} is Arabic RTL`);
  assert(text.includes(`<link rel="canonical" href="https://optivox.io${arPath}"`), `${file} canonical`);
  assert((text.match(/rel="canonical"/g) ?? []).length === 1, `${file} has one canonical`);
  assert(text.includes(`hreflang="en-AE" href="https://optivox.io${urlPath === "/" ? "/" : urlPath}"`), `${file} points en-AE at the English page`);
  assert(text.includes(`hreflang="ar-AE" href="https://optivox.io${arPath}"`), `${file} points ar-AE at itself`);
  assert(text.includes('hreflang="x-default" href="https://optivox.io' + (urlPath === "/" ? "/" : urlPath)), `${file} x-default is English`);
  assert(!text.includes('hreflang="he-IL"'), `${file} has no cross-site hreflang`);
  assert(!text.includes("mailto:") && !text.includes("@gmail"), `${file} publishes no email`);
  assert(!text.includes("WeWork") && !text.includes("055-245"), `${file} has no office address or phone`);
  assert(text.includes('"inLanguage":"ar"') || text.includes('"inLanguage": "ar"'), `${file} JSON-LD inLanguage ar`);
  assert(text.includes('"name":"Optivox קידום אתרים"') || text.includes('"name": "Optivox קידום אתרים"'), `${file} schema name is the full brand`);
  assert(text.includes("https://www.linkedin.com/in/optivox-manager-5a6a4b457/"), `${file} links LinkedIn`);
  assert(text.includes('property="og:site_name" content="Optivox קידום אתרים"'), `${file} og:site_name is the full brand`);
  const arTitle = text.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  assert(arTitle.includes("Optivox קידום אתרים"), `${file} title uses the full brand (${arTitle})`);
  assert(sitemap.includes(`https://optivox.io${arPath}`), `sitemap lists ${arPath}`);
  assertFavorites(text, file, "ar");
}

const blogPages = [
  ["/blog/", `${root}/blog/index.html`, "en"],
  ["/blog/google-ai-search-guidance-2026/", `${root}/blog/google-ai-search-guidance-2026/index.html`, "en"],
  ["/ar/blog/", `${root}/ar/blog/index.html`, "ar"],
  ["/ar/blog/google-ai-search-guidance-2026/", `${root}/ar/blog/google-ai-search-guidance-2026/index.html`, "ar"],
];

for (const [urlPath, file, lang] of blogPages) {
  const text = read(file);
  assert(text.includes(`<link rel="canonical" href="https://optivox.io${urlPath}"`), `${file} canonical`);
  assert((text.match(/rel="canonical"/g) ?? []).length === 1, `${file} has one canonical`);
  assert((text.match(/<h1[\s>]/g) ?? []).length === 1, `${file} has one h1`);
  assert(!text.includes("mailto:"), `${file} has no mailto`);
  assert(!text.includes("@gmail") && !text.includes("optivox.manage"), `${file} publishes no email address`);
  assert(!text.includes("WeWork"), `${file} has no street address`);
  assert(!text.includes("055-245") && !text.includes("+972-55"), `${file} does not show the phone`);
  assert(text.includes('hreflang="en-AE"'), `${file} hreflang en-AE`);
  assert(text.includes('hreflang="ar-AE"'), `${file} hreflang ar-AE`);
  assert(text.includes('hreflang="x-default" href="https://optivox.io/blog/'), `${file} x-default is English`);
  assert(text.includes(`lang="${lang}"`), `${file} lang`);
  if (lang === "ar") {
    assert(text.includes('dir="rtl"'), `${file} is RTL`);
    assert(text.includes('inLanguage":"ar"') || text.includes('"inLanguage": "ar"'), `${file} JSON-LD inLanguage ar`);
  } else {
    assert(text.includes('dir="ltr"'), `${file} is LTR`);
  }
  assert(sitemap.includes(`https://optivox.io${urlPath}`), `sitemap lists ${urlPath}`);
  assert(text.includes("https://www.linkedin.com/in/optivox-manager-5a6a4b457/"), `${file} links LinkedIn`);
  const blogTitle = text.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
  assert(blogTitle.includes("Optivox קידום אתרים"), `${file} title uses the full brand (${blogTitle})`);
  if (urlPath !== "/blog/" && urlPath !== "/ar/blog/") {
    assert(text.includes(">Optivox קידום אתרים</a>"), `${file} byline uses the full brand`);
  }
  assertFavorites(text, file, lang, urlPath !== "/blog/" && urlPath !== "/ar/blog/");
}

const guidanceEn = read(`${root}/blog/google-ai-search-guidance-2026/index.html`);
const guidanceAr = read(`${root}/ar/blog/google-ai-search-guidance-2026/index.html`);
for (const text of [guidanceEn, guidanceAr]) {
  assert(text.includes("FAQPage") && text.includes("BlogPosting") && text.includes("Article"), "guidance has Article and FAQPage");
  assert(text.includes('rel="noopener"'), "guidance external links use rel noopener");
  assert(text.includes('hreflang="he-IL" href="https://optivox.co.il/blog/google-ai-search-guidance-2026/"'), "guidance hreflang he-IL");
  assert(text.includes('hreflang="en-AE" href="https://optivox.io/blog/google-ai-search-guidance-2026/"'), "guidance hreflang en-AE url");
  assert(text.includes('hreflang="ar-AE" href="https://optivox.io/ar/blog/google-ai-search-guidance-2026/"'), "guidance hreflang ar-AE url");
  assert(text.includes("Gemini"), "guidance says there is no separate Gemini app guide");
  assert(text.includes("llms.txt"), "guidance states the llms.txt position");
}
assert(guidanceEn.includes("Google has not published an official guide for the separate Gemini app"), "English Gemini disclaimer");
assert(guidanceAr.includes("لم تنشر جوجل دليلاً رسمياً لتطبيق Gemini"), "Arabic Gemini disclaimer");
assert(!guidanceEn.includes("Invalid Date") && !guidanceAr.includes("Invalid Date"), "guidance dates are valid");
assert(guidanceEn.includes("10 December 2026") || guidanceEn.includes("December 10, 2026") || guidanceEn.includes("10 December"), "English guidance shows a real date");
assert(guidanceEn.includes("How do I show AI search results to leadership in a quarterly review?"), "English guidance has the leadership FAQ");
assert(guidanceEn.includes("https://optivox.io/og-image-en.jpg"), "UAE guidance uses the English OG banner");
assert(guidanceEn.includes("GTM-55XBV4NB"), "UAE guidance includes GTM");

const blogIndex = read(`${root}/blog/index.html`);
assert(!blogIndex.includes('hreflang="he-IL"'), "blog index has no cross-site hreflang");

const llmsBlog = read(`${root}/llms.txt`);
assert(llmsBlog.includes("https://optivox.io/blog/google-ai-search-guidance-2026/"), "llms.txt lists the English article");
assert(llmsBlog.includes("https://optivox.io/ar/blog/google-ai-search-guidance-2026/"), "llms.txt lists the Arabic article");
assert(!llmsBlog.includes("@"), "llms.txt publishes no email address");

if (failed) {
  console.error(`${failed} UAE assertion(s) failed`);
  process.exit(1);
}
console.log("UAE output checks passed");
