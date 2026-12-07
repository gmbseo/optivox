/**
 * Locale-neutral paths that exist in both Hebrew and English.
 * Hebrew-only pages must not advertise an `/en/` hreflang URL.
 */
const bilingualPaths = new Set([
  "/",
  "/about/",
  "/accessibility/",
  "/contact/",
  "/contact/thanks/",
  "/services/",
  "/services/website-development/",
  "/services/seo/",
  "/services/ai-search-optimization/",
  "/404/",
]);

function neutralPath(path: string): string {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  const stripped = withSlash.replace(/^\/en(?=\/)/, "");
  return stripped === "" ? "/" : stripped;
}

export function hasEnglishPage(path: string): boolean {
  return bilingualPaths.has(neutralPath(path));
}
