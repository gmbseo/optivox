import { alternateBrandName, brandName, israelSiteUrl, logoPath, ogImagePath, socialProfiles, uaeOrigin, uaeUrl } from "./site";

type Json = Record<string, unknown>;

const areaServed: Json[] = [
  {
    "@type": "City",
    name: "Dubai",
    containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
  },
  {
    "@type": "City",
    name: "Abu Dhabi",
    containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
  },
  { "@type": "Country", name: "United Arab Emirates" },
];

function abs(path: string): string {
  return new URL(path, `${uaeOrigin()}/`).toString();
}

export function organizationId(): string {
  return `${uaeOrigin()}/#organization`;
}

export function websiteId(): string {
  return `${uaeOrigin()}/#website`;
}

/**
 * Same brand as optivox.co.il, described for the UAE market.
 * No street address, phone, email, or LocalBusiness — there is no UAE office.
 */
export function organizationNode(lang: "en" | "ar" = "en"): Json {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId(),
    name: brandName,
    alternateName: alternateBrandName,
    url: `${uaeOrigin()}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${uaeOrigin()}/#logo`,
      url: abs(logoPath),
      contentUrl: abs(logoPath),
      width: 1280,
      height: 472,
    },
    image: {
      "@type": "ImageObject",
      url: abs(ogImagePath),
      width: 1200,
      height: 630,
    },
    description:
      lang === "ar"
        ? "تصمّم Optivox وتبني مواقع وتعمل على تحسين محركات البحث والتحسين المحلي وبحث الذكاء الاصطناعي للأنشطة في دبي وأبوظبي وباقي الإمارات، بما في ذلك الشركات الإسرائيلية التي تتوسع إلى هنا."
        : "Optivox designs and builds websites and works on SEO, local SEO and AI search for businesses in Dubai, Abu Dhabi and the wider UAE, including Israeli companies expanding there.",
    areaServed,
    knowsLanguage: ["en", "he"],
    sameAs: [israelSiteUrl, ...socialProfiles.map((profile) => profile.href)],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: uaeUrl(lang === "ar" ? "/ar/contact/" : "/contact/"),
      availableLanguage: ["en", "he"],
      areaServed: "AE",
    },
  };
}

export function websiteNode(lang: "en" | "ar" = "en"): Json {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: brandName,
    alternateName: alternateBrandName,
    url: lang === "ar" ? uaeUrl("/ar/") : `${uaeOrigin()}/`,
    inLanguage: lang,
    publisher: { "@id": organizationId() },
  };
}

export function serviceNode(service: { name: string; description: string; path: string }): Json {
  const url = uaeUrl(service.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    description: service.description,
    url,
    serviceType: service.name,
    provider: { "@id": organizationId() },
    areaServed,
    inLanguage: service.path.startsWith("/ar/") ? "ar" : "en",
  };
}

export function faqNode(path: string, faqs: readonly { q: string; a: string }[], lang?: "en" | "ar"): Json | null {
  if (faqs.length === 0) return null;
  const url = uaeUrl(path);
  const language = lang ?? (path.startsWith("/ar/") ? "ar" : "en");
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: language,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function breadcrumbNode(items: readonly { name: string; path: string }[]): Json {
  const page = uaeUrl(items[items.length - 1]?.path ?? "/");
  return {
    "@type": "BreadcrumbList",
    "@id": `${page}#breadcrumb`,
    inLanguage: new URL(page).pathname.startsWith("/ar/") ? "ar" : "en",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: uaeUrl(item.path),
    })),
  };
}

export function articleNode(article: {
  title: string;
  description: string;
  path: string;
  published: string;
  lang: "en" | "ar";
}): Json {
  const url = uaeUrl(article.path);
  return {
    "@type": ["Article", "BlogPosting"],
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    inLanguage: article.lang,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    image: {
      "@type": "ImageObject",
      url: abs(ogImagePath),
      width: 1200,
      height: 630,
    },
    author: { "@type": "Organization", "@id": organizationId(), name: brandName },
    publisher: { "@type": "Organization", "@id": organizationId(), name: brandName },
  };
}

export function buildPageGraph(extra: readonly (Json | null | undefined)[], lang: "en" | "ar" = "en"): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(lang), websiteNode(lang), ...extra.filter((node): node is Json => Boolean(node))],
  };
}
