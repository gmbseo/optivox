/** Canonical host for Hebrew (`/`) and English (`/en/`). */
export function israelOrigin(): string {
  return stripSlash(process.env.ISRAEL_SITE_URL ?? process.env.SITE_URL ?? "https://optivox.co.il");
}

/**
 * International mirror. Netlify serves the English pages here at `/`.
 * Canonical, hreflang, sitemap and schema URLs stay on the Israel host.
 */
export function intlOrigin(): string {
  return stripSlash(process.env.INTL_SITE_URL ?? "https://optivox.io");
}

function stripSlash(origin: string): string {
  return origin.replace(/\/$/, "");
}

/** Locale-neutral `path` must start with `/`. English is `/en` + path on the Israel host. */
export function publicUrl(lang: "he" | "en", path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  const localized = lang === "he" ? withSlash : withSlash === "/" ? "/en/" : `/en${withSlash}`;
  return new URL(localized, `${israelOrigin()}/`).toString();
}
