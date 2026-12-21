type SiteConfig = {
  name: string;
  /** Leave empty to hide. */
  /** Published business email. Leave empty to hide. */
  email: string;
  /** Leave empty to hide. Local display format, e.g. "055-245-2289". */
  phone: string;
  /** International form of `phone`. Same number. Used in structured data. */
  phoneInternational: string;
  /** Leave empty to hide. Digits only with country code, e.g. "972552452289". */
  whatsapp: string;
  /**
   * Canonical Google Business Profile URL (Google Maps CID for Optivox).
   * Place ID: ChIJGQ2OxH-0HRURZCHCTy7Z-Vk
   *
   * This single URL feeds schema.org `sameAs` and `hasMap`, the footer and
   * contact “view on Google Maps” links, and the contact map embed
   * (`&output=embed`). Leave empty to hide those links.
   *
   * Opening hours are confirmed 24/7. See `openingHours`.
   */
  googleBusinessProfile: string;
  /**
   * Published office address. Street, city and postcode match the Google
   * Business Profile. `building` is a secondary line (the WeWork floor),
   * not a substitute for the street.
   * Shown on optivox.co.il only; hidden on the .io mirror.
   */
  address: {
    building: string;
    street: { he: string; en: string };
    locality: { he: string; en: string };
    postalCode: string;
    countryCode: string;
    /** English country name for the visible English address line. */
    countryNameEn: string;
    geo: { latitude: number; longitude: number };
  };
  logo: string;
  ogImage: string;
  ogImageEn: string;
};

export const site: SiteConfig = {
  name: "Optivox",
  email: "",
  phone: "055-245-2289",
  phoneInternational: "+972-55-245-2289",
  whatsapp: "972552452289",
  googleBusinessProfile: "https://www.google.com/maps?cid=6483451931506385252",
  address: {
    building: "WeWork Midtown",
    street: {
      he: "דרך מנחם בגין 144",
      en: "144 Menachem Begin Rd",
    },
    locality: {
      he: "תל אביב-יפו",
      en: "Tel Aviv-Yafo",
    },
    postalCode: "6492102",
    countryCode: "IL",
    countryNameEn: "Israel",
    geo: {
      latitude: 32.0771866,
      longitude: 34.7933339,
    },
  },
  logo: "/menu_logo.webp",
  ogImage: "/og-image-he.jpg",
  ogImageEn: "/og-image-en.jpg",
};

export const ogImageSize = { width: 1200, height: 630, type: "image/jpeg" } as const;

export function ogImagePath(lang: "he" | "en"): string {
  return lang === "he" ? site.ogImage : site.ogImageEn;
}

export function ogImageAlt(lang: "he" | "en"): string {
  return lang === "he"
    ? "Optivox: מופיעים איפה שמחפשים. קידום אתרים, גוגל מפות ונראות במנועי AI"
    : "Optivox: Show up where people search. SEO, Google Maps and AI answers";
}

/** Owner-confirmed hours: every day, 00:00–23:59. */
export const openingHours = {
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "00:00",
  closes: "23:59",
} as const;

export function mapEmbedUrl(): string {
  const url = site.googleBusinessProfile.trim();
  return url ? `${url}&output=embed` : "";
}

/** Visible address lines. Street, city and postcode match the Business Profile. */
export function addressLines(lang: "he" | "en"): string[] {
  const address = site.address;
  const lines = [address.building, address.street[lang], `${address.locality[lang]} ${address.postalCode}`];
  if (lang === "en") lines.push(address.countryNameEn);
  return lines;
}
