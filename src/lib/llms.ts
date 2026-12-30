import { brandName } from "@/config/brand";
import { publicUrl } from "@/config/domains";
import { addressLines, openingHours, site } from "@/config/site";
import { areas } from "@/content/areas";
import { serviceListings } from "@/content/listings";
import { type Lang } from "@/i18n";
import { loadPosts } from "@/lib/blog";
import { formatIsoDate } from "@/lib/reading";

const summary = {
  en: "Optivox קידום אתרים is an Israeli agency that helps small and mid-sized businesses get found on Google Search, Google Maps and in AI answers (ChatGPT, Gemini, Perplexity, Google AI Overviews). Services: SEO, AI search optimization (GEO), and website development. Hebrew and English.",
  he: "Optivox קידום אתרים היא סוכנות ישראלית שעוזרת לעסקים קטנים ובינוניים להימצא בחיפוש של גוגל, בגוגל מפות ובתשובות של מנועי AI. שירותים: קידום אתרים בגוגל, קידום בגוגל מפות, קידום במנועי AI ובניית אתרים.",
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
    ...serviceListings(lang).map((item) => `- [${item.name}](${url(item.path)}): ${item.short}`),
    `- [${pages[lang].about}](${url("/about/")})`,
    `- [${pages[lang].contact}](${url("/contact/")})`,
    `- [${pages[lang].accessibility}](${url("/accessibility/")})`,
    "",
  ];
}

/** Combined Hebrew and English summary. Served at `/llms.txt` and `/en/llms.txt`. */
export async function llmsBody(): Promise<string> {
  const posts = await loadPosts();
  const url = (path: string) => publicUrl("he", path);
  const lines = [
    `# ${brandName}`,
    "",
    `> ${summary.en}`,
    "",
    summary.he,
    "",
    "Canonical host: https://optivox.co.il",
    "Hebrew is the default language at /. English pages are under /en/ on the same host.",
    "The blog, Google Maps service page and area pages are Hebrew only. They have no English URL.",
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

  const hebrew = section("he", "עמודים (עברית)");

  lines.push(
    "",
    ...section("en", "Pages (English)"),
    ...hebrew,
    "## בלוג",
    "",
    `- [בלוג](${url("/blog/")}): מדריכים בעברית על קידום אתרים, גוגל מפות, וורדפרס ו-GEO.`,
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${url(`/blog/${post.id}/`)}) (${formatIsoDate(post.data.published)}): ${post.data.description}`,
    ),
    "",
    "## אזורי שירות",
    "",
    ...areas.map((area) => `- [${area.nav}](${url(area.path)}): ${area.metaDescription}`),
    "",
  );

  return lines.join("\n");
}
