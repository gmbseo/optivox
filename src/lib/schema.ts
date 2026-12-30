import { brandName, shortBrandName, socialProfiles } from "@/config/brand";
import { israelOrigin, publicUrl } from "@/config/domains";
import { ogImagePath, ogImageSize, openingHours, site } from "@/config/site";
import { langMeta, type Lang } from "@/i18n";
import { t } from "@/i18n/ui";

type Json = Record<string, unknown>;

function origin(): string {
  return israelOrigin();
}

function abs(path: string): string {
  return new URL(path, `${origin()}/`).toString();
}

export function organizationId(): string {
  return `${origin()}/#organization`;
}

export function websiteId(): string {
  return `${origin()}/#website`;
}

/** One business entity. NAP identifiers are identical in both languages. */
export function organizationNode(lang: Lang): Json {
  const gbp = site.googleBusinessProfile.trim();
  const address = site.address;
  const node: Json = {
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": organizationId(),
    name: brandName,
    alternateName: shortBrandName,
    url: `${origin()}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${origin()}/#logo`,
      url: abs(site.logo),
      contentUrl: abs(site.logo),
      width: 1280,
      height: 472,
    },
    image: {
      "@type": "ImageObject",
      url: abs(ogImagePath(lang)),
      width: ogImageSize.width,
      height: ogImageSize.height,
    },
    description: t(lang).footer.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street[lang],
      addressLocality: address.locality[lang],
      postalCode: address.postalCode,
      addressCountry: address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: address.geo.latitude,
      longitude: address.geo.longitude,
    },
    areaServed: { "@type": "Country", name: lang === "he" ? "ישראל" : "Israel" },
    knowsLanguage: ["he", "en"],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...openingHours.dayOfWeek],
      opens: openingHours.opens,
      closes: openingHours.closes,
    },
  };

  const email = site.email.trim();
  if (email) node.email = email;

  if (site.phoneInternational.trim()) node.telephone = site.phoneInternational.trim();

  if (site.phoneInternational.trim() || email) {
    node.contactPoint = {
      "@type": "ContactPoint",
      ...(site.phoneInternational.trim() ? { telephone: site.phoneInternational.trim() } : {}),
      ...(email ? { email } : {}),
      contactType: "customer service",
      availableLanguage: ["he", "en"],
      areaServed: address.countryCode,
    };
  }

  const sameAs = [...(gbp ? [gbp] : []), ...socialProfiles.map((profile) => profile.href)];
  if (gbp) node.hasMap = gbp;
  if (sameAs.length > 0) node.sameAs = sameAs;

  return node;
}

export function websiteNode(): Json {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: brandName,
    alternateName: shortBrandName,
    url: `${origin()}/`,
    inLanguage: ["he-IL", "en"],
    publisher: { "@id": organizationId() },
  };
}

export function serviceNode(
  lang: Lang,
  service: { name: string; description: string; path: string },
  areaServed?: Json | readonly Json[],
): Json {
  const url = publicUrl(lang, service.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    serviceType: service.name,
    provider: { "@id": organizationId() },
    areaServed: areaServed ?? { "@type": "Country", name: lang === "he" ? "ישראל" : "Israel" },
  };
}

/** Only call with the FAQ pairs that are rendered on the page. */
export function faqNode(lang: Lang, path: string, faqs: readonly { q: string; a: string }[]): Json | null {
  if (faqs.length === 0) return null;
  const url = publicUrl(lang, path);
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: langMeta[lang].hreflang,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") },
    })),
  };
}

export function articleNode(
  lang: Lang,
  article: {
    title: string;
    description: string;
    path: string;
    published: string;
    updated?: string;
  },
): Json {
  const url = publicUrl(lang, article.path);
  return {
    "@type": ["Article", "BlogPosting"],
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    inLanguage: langMeta[lang].hreflang,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: {
      "@type": "ImageObject",
      url: abs(ogImagePath(lang)),
      width: ogImageSize.width,
      height: ogImageSize.height,
    },
    author: { "@type": "Organization", "@id": organizationId(), name: brandName },
    publisher: { "@type": "Organization", "@id": organizationId(), name: brandName },
    isPartOf: { "@id": `${publicUrl(lang, "/blog/")}#blog` },
  };
}

export function blogNode(
  lang: Lang,
  posts: readonly { title: string; path: string; published: string }[],
): Json {
  const url = publicUrl(lang, "/blog/");
  return {
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: `הבלוג של ${brandName}`,
    url,
    inLanguage: langMeta[lang].hreflang,
    publisher: { "@id": organizationId() },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${publicUrl(lang, post.path)}#article`,
      headline: post.title,
      url: publicUrl(lang, post.path),
      datePublished: post.published,
      author: { "@type": "Organization", "@id": organizationId(), name: brandName },
      publisher: { "@type": "Organization", "@id": organizationId(), name: brandName },
    })),
  };
}

export function breadcrumbNode(lang: Lang, items: readonly { name: string; path: string }[]): Json {
  const page = publicUrl(lang, items[items.length - 1]?.path ?? "/");
  return {
    "@type": "BreadcrumbList",
    "@id": `${page}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: publicUrl(lang, item.path),
    })),
  };
}

export function buildPageGraph(lang: Lang, extra: readonly (Json | null | undefined)[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(lang), websiteNode(), ...extra.filter((node): node is Json => Boolean(node))],
  };
}
