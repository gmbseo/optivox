import type { APIRoute } from "astro";
import { isPreviewDeploy } from "../lib/site";

const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export const GET: APIRoute = ({ site }) => {
  if (isPreviewDeploy()) {
    return new Response(["User-agent: *", "Disallow: /", ""].join("\n"), {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const sitemap = new URL("/sitemap-index.xml", site ?? "https://optivox.io").toString();
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /contact/thanks/",
    "Disallow: /ar/contact/thanks/",
    "",
    ...aiCrawlers.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    "# llms.txt: https://optivox.io/llms.txt",
    `Sitemap: ${sitemap}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
