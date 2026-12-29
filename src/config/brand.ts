import type { Lang } from "@/i18n";

/** Official Israel-site brand. UAE keeps `site.name` ("Optivox"). */
export const brandName = "Optivox קידום אתרים";
export const shortBrandName = "Optivox";

export const socialProfiles = [
  { name: "X", href: "https://x.com/OptivoxGMB" },
  { name: "Instagram", href: "https://www.instagram.com/optivoxgmb/" },
  { name: "Threads", href: "https://www.threads.com/@optivoxgmb" },
  { name: "Facebook", href: "https://www.facebook.com/optivox/" },
  { name: "YouTube", href: "https://www.youtube.com/@OptivoxGMB" },
  { name: "Pinterest", href: "https://www.pinterest.com/optivoxgmb/" },
] as const;

export function siteName(lang: Lang): string {
  return lang === "he" ? brandName : shortBrandName;
}

export function logoAlt(lang: Lang): string {
  return lang === "he" ? `${brandName} logo` : `${shortBrandName} logo`;
}

export function titleHasBrand(title: string): boolean {
  return title.includes(brandName) || title.includes(shortBrandName);
}
