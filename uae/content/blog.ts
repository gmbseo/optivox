export const blogPosts = [
  {
    slug: "google-ai-search-guidance-2026",
    published: "2026-12-10",
    en: {
      title: "Google's new guidance for showing up in AI Overviews and AI Mode (December 2026)",
      description:
        "Google says AI Overviews and AI Mode are still SEO. The December 2026 tips, the official guide, and what llms.txt does not do.",
    },
    ar: {
      title: "إرشادات جوجل الجديدة للظهور في AI Overviews وAI Mode (ديسمبر 2026)",
      description:
        "جوجل تقول إن AI Overviews وAI Mode ما زالا تحسين محركات بحث. نصائح ديسمبر 2026، والدليل الرسمي، وما لا يفعله ملف llms.txt.",
    },
  },
] as const;

export type BlogLang = "en" | "ar";
