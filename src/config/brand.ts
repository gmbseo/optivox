import type { Lang } from "@/i18n";

/** Official brand on both sites. "Optivox" is the alternateName only. */
export const brandName = "Optivox קידום אתרים";
export const shortBrandName = "Optivox";

export const socialProfiles = [
  { name: "X", href: "https://x.com/OptivoxGMB" },
  { name: "Instagram", href: "https://www.instagram.com/optivoxgmb/" },
  { name: "Threads", href: "https://www.threads.com/@optivoxgmb" },
  { name: "Facebook", href: "https://www.facebook.com/optivox/" },
  { name: "YouTube", href: "https://www.youtube.com/@OptivoxGMB" },
  { name: "Pinterest", href: "https://www.pinterest.com/optivoxgmb/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/optivox-manager-5a6a4b457/" },
] as const;

export function siteName(_lang?: Lang): string {
  return brandName;
}

export function logoAlt(_lang?: Lang): string {
  return `${brandName} logo`;
}

export function titleHasBrand(title: string): boolean {
  return title.includes(brandName);
}
