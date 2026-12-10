import { uaeUrl } from "./site";

export type Lang = "en" | "ar";

/** Paths that have an Arabic counterpart on optivox.io. */
const translated = new Set(["/blog/", "/blog/google-ai-search-guidance-2026/"]);

export function langFromPath(path: string): Lang {
  return path === "/ar" || path.startsWith("/ar/") ? "ar" : "en";
}

/** Locale-neutral English path, always with a trailing slash. */
export function englishPath(path: string): string {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  if (withSlash === "/ar/") return "/";
  if (withSlash.startsWith("/ar/")) return withSlash.slice(3);
  return withSlash;
}

export function arabicPath(enPath: string): string {
  const en = englishPath(enPath);
  return en === "/" ? "/ar/" : `/ar${en}`;
}

export function langPair(path: string): { en: string; ar: string } | null {
  const en = englishPath(path);
  if (!translated.has(en)) return null;
  return { en, ar: arabicPath(en) };
}

const hebrewGuidance = "https://optivox.co.il/blog/google-ai-search-guidance-2026/";
const guidancePath = "/blog/google-ai-search-guidance-2026/";

/** Head alternates. Undefined when this page has no Arabic counterpart yet. */
export function alternatesFor(path: string): { hreflang: string; href: string }[] | undefined {
  const pair = langPair(path);
  if (!pair) return undefined;
  if (englishPath(path) === guidancePath) {
    return [
      { hreflang: "he-IL", href: hebrewGuidance },
      { hreflang: "en-AE", href: uaeUrl(pair.en) },
      { hreflang: "ar-AE", href: uaeUrl(pair.ar) },
      { hreflang: "x-default", href: uaeUrl(pair.en) },
    ];
  }
  return [
    { hreflang: "en-AE", href: uaeUrl(pair.en) },
    { hreflang: "ar-AE", href: uaeUrl(pair.ar) },
    { hreflang: "x-default", href: uaeUrl(pair.en) },
  ];
}
