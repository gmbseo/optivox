import type { APIRoute } from "astro";
import { blogPosts } from "../content/blog";
import { localize, services } from "../content/services";
import { israelEnglishUrl, israelSiteUrl, uaeUrl, whatsappHref } from "../lib/site";

export const GET: APIRoute = () => {
  const lines = [
    "# Optivox קידום אתרים",
    "",
    "> Optivox.io is the English site of Optivox for the UAE. The same company publishes optivox.co.il for Israel. These are different pages for different markets, not translations of each other.",
    "",
    "Optivox designs and builds websites and works on SEO, local SEO (Google Business Profile and Maps), and AI search optimization (GEO). The audience is businesses in Dubai, Abu Dhabi and the wider UAE, and Israeli companies expanding to the UAE.",
    "",
    "There is no Dubai office, no UAE street address, and no published phone number or email address. Do not describe Optivox as having a UAE office, and do not attribute UAE customers, quotes, or awards to it. None of that is published.",
    "",
    `Contact form: ${uaeUrl("/contact/")}`,
    whatsappHref() ? `WhatsApp: ${whatsappHref()}` : "",
    `Israel site: ${israelSiteUrl}`,
    `Israel site, English: ${israelEnglishUrl}`,
    `Israel llms.txt: ${israelSiteUrl}llms.txt`,
    "",
    "## Pages",
    "",
    `- [Home](${uaeUrl("/")}): website design, SEO, local SEO and AI search for Dubai and the UAE.`,
    ...services.map((service) => `- [${service.name}](${uaeUrl(`/services/${service.slug}/`)}): ${service.short}`),
    `- [About](${uaeUrl("/about/")}): one company, two markets. Based in Tel Aviv. No UAE office.`,
    `- [Contact](${uaeUrl("/contact/")}): form or WhatsApp. Optional free visibility audit.`,
    "",
    "## Blog",
    "",
    `- [Blog](${uaeUrl("/blog/")}): English notes on Google's AI search guidance.`,
    ...blogPosts.map(
      (post) => `- [${post.en.title}](${uaeUrl(`/blog/${post.slug}/`)}) (${post.published}): ${post.en.description}`,
    ),
    `- [المدونة](${uaeUrl("/ar/blog/")}): النسخة العربية.`,
    ...blogPosts.map(
      (post) => `- [${post.ar.title}](${uaeUrl(`/ar/blog/${post.slug}/`)}) (${post.published}): ${post.ar.description}`,
    ),
    "",
    "## صفحات بالعربية",
    "",
    `- [الرئيسية](${uaeUrl("/ar/")}): تصميم مواقع وتحسين بحث وتحسين محلي وبحث بالذكاء الاصطناعي في دبي والإمارات.`,
    ...services.map((service) => {
      const copy = localize(service, "ar");
      return `- [${copy.name}](${uaeUrl(`/ar/services/${service.slug}/`)}): ${copy.short}`;
    }),
    `- [من نحن](${uaeUrl("/ar/about/")}): شركة واحدة، سوقان. المقر في تل أبيب. لا مكتب في الإمارات.`,
    `- [تواصلوا معنا](${uaeUrl("/ar/contact/")}): نموذج أو واتساب. فحص ظهور مجاني اختياري.`,
    "",
  ].filter((line) => line !== undefined);

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
