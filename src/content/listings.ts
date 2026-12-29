import { googleMaps, googleMapsPath } from "@/content/google-maps";
import { getService, type Service } from "@/content/services";
import type { Lang } from "@/i18n";

export type ListingIcon = "web" | "search" | "ai" | "pin";

export type ServiceListing = {
  slug: string;
  path: string;
  name: string;
  short: string;
  icon: ListingIcon;
  visual: "web" | "search" | "ai";
  service?: Service;
};

/** SEO, local SEO / Maps (Hebrew), GEO, then website development. */
export function serviceListings(lang: Lang): ServiceListing[] {
  const seo = getService("seo");
  const geo = getService("ai-search-optimization");
  const web = getService("website-development");
  const listings: ServiceListing[] = [
    {
      slug: "seo",
      path: "/services/seo/",
      name: seo.content[lang].name,
      short: seo.content[lang].short,
      icon: seo.icon,
      visual: seo.icon,
      service: seo,
    },
  ];

  if (lang === "he") {
    listings.push({
      slug: "google-maps",
      path: googleMapsPath,
      name: googleMaps.name,
      short: googleMaps.short,
      icon: "pin",
      visual: "search",
    });
  }

  listings.push(
    {
      slug: "ai-search-optimization",
      path: "/services/ai-search-optimization/",
      name: geo.content[lang].name,
      short: geo.content[lang].short,
      icon: geo.icon,
      visual: geo.icon,
      service: geo,
    },
    {
      slug: "website-development",
      path: "/services/website-development/",
      name: web.content[lang].name,
      short: web.content[lang].short,
      icon: web.icon,
      visual: web.icon,
      service: web,
    },
  );

  return listings;
}
