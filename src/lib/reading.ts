/** UTC date, so a `YYYY-MM-DD` frontmatter value does not shift a day. */
export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatHeDate(date: Date): string {
  return new Intl.DateTimeFormat("he-IL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function countWords(text: string): number {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`|()]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

/** Rough reading time for Hebrew, about 200 words a minute. */
export function readingMinutes(text: string): number {
  return Math.max(1, Math.round(countWords(text) / 200));
}
