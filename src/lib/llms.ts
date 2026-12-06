import { publicUrl } from "@/config/domains";
import { addressLines, openingHours, site } from "@/config/site";
import { services } from "@/content/services";
import { type Lang } from "@/i18n";

const summary = {
  en: "Optivox is an Israeli agency that helps small and mid-sized businesses get found on Google Search, Google Maps and in AI answers (ChatGPT, Gemini, Perplexity, Google AI Overviews). Services: website development, SEO, and AI search optimization (GEO). Hebrew and English.",
  he: "Optivox היא סוכנות ישראלית שעוזרת לעסקים קטנים ובינוניים להימצא בחיפוש של גוגל, בגוגל מפות ובתשובות של מנועי AI. שירותים: בניית אתרים, קידום אתרים בגוגל וקידום במנועי AI.",
} satisfies Record<Lang, string>;

const pages = {
  en: { home: "Home", services: "All services", about: "About", contact: "Contact and free visibility audit", accessibility: "Accessibility statement" },
  he: { home: "דף הבית", services: "כל השירותים", about: "אודות", contact: "צור קשר ובדיקת נראות חינם", accessibility: "הצהרת נגישות" },
} satisfies Record<Lang, Record<string, string>>;

function section(lang: Lang, heading: string): string[] {
  const url = (path: string) => publicUrl(lang, path);
  return [
    `## ${heading}`,
    "",
    `- [${pages[lang].home}](${url("/")})`,
    `- [${pages[lang].services}](${url("/services/")})`,
    ...services.map((s) => `- [${s.content[lang].name}](${url(`/services/${s.slug}/`)}): ${s.content[lang].short}`),
    `- [${pages[lang].about}](${url("/about/")})`,
    `- [${pages[lang].contact}](${url("/contact/")})`,
    `- [${pages[lang].accessibility}](${url("/accessibility/")})`,
    "",
  ];
}

/** Combined Hebrew and English summary. Served at `/llms.txt` and `/en/llms.txt`. */
export function llmsBody(): string {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${summary.en}`,
    "",
    summary.he,
    "",
    "Canonical host: https://optivox.co.il",
    "Hebrew is the default language at /. English pages are under /en/ on the same host.",
    "",
    `Phone: ${site.phone} (${site.phoneInternational})`,
    `WhatsApp: https://wa.me/${site.whatsapp}`,
    `Hours: Open 24/7 (פתוח 24/7). ${openingHours.dayOfWeek[0]}–${openingHours.dayOfWeek.at(-1)}, ${openingHours.opens}–${openingHours.closes}.`,
    "No public email address is published.",
    `Address (en): ${addressLines("en").join(", ")}`,
    `Address (he): ${addressLines("he").join(", ")}`,
  ];

  if (site.googleBusinessProfile.trim()) {
    lines.push(`Google Maps: ${site.googleBusinessProfile}`);
  }

  lines.push(
    "",
    ...section("en", "Pages (English)"),
    ...section("he", "עמודים (עברית)"),
  );

  return lines.join("\n");
}
