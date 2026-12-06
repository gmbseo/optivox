/** Canonical host for Hebrew (`/`) and English (`/en/`). */
export function israelOrigin(): string {
  return stripSlash(process.env.ISRAEL_SITE_URL ?? process.env.SITE_URL ?? "https://optivox.co.il");
}

/**
 * optivox.io host. The Israel build does not use this for canonicals.
 * The UAE site is a separate Astro build (`astro.config.uae.mjs`).
 * Root `netlify.toml` still rewrites this host only while the domain
 * is attached to the Israel Netlify site.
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
