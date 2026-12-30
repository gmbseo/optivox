import { brandName as officialBrandName, shortBrandName, socialProfiles } from "../../src/config/brand";
import { site } from "../../src/config/site";

/** Production origin for optivox.io. Preview deploys still canonicalize here. */
export function uaeOrigin(): string {
  return (process.env.UAE_SITE_URL ?? "https://optivox.io").replace(/\/$/, "");
}

/** `path` must start with `/`. Always returned with a trailing slash. */
export function uaeUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return new URL(withSlash, `${uaeOrigin()}/`).toString();
}

export const israelSiteUrl = "https://optivox.co.il/";
export const israelEnglishUrl = "https://optivox.co.il/en/";

export const brandName = officialBrandName;
export const alternateBrandName = shortBrandName;
export { socialProfiles };
export const logoPath = site.logo;
export const ogImagePath = site.ogImageEn;
export const ogImageAlt = "Optivox: Show up where people search. SEO, Google Maps and AI answers";

/** Same WhatsApp thread as the Israel site. Empty hides the link. */
export function whatsappHref(): string {
  const digits = site.whatsapp.trim();
  return digits ? `https://wa.me/${digits}` : "";
}

/** Netlify sets CONTEXT. Previews must not be indexed. */
export function isPreviewDeploy(): boolean {
  return process.env.CONTEXT === "deploy-preview" || process.env.CONTEXT === "branch-deploy";
}
