// @ts-check
import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { intlOrigin, publicUrl } from "./src/config/domains.ts";
import { stripLang } from "./src/i18n/index.ts";
import { hasEnglishPage } from "./src/i18n/routes.ts";

const site = process.env.SITE_URL ?? process.env.ISRAEL_SITE_URL ?? "https://optivox.co.il";

export default defineConfig({
  site,
  adapter: netlify({
    imageCDN: false,
    devFeatures: {
      images: false,
      edgeFunctions: false,
      environmentVariables: false,
    },
  }),
  output: "static",
  session: false,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.includes("/thanks/") && !path.includes("/book/") && !path.endsWith("/404/") && path !== "/404";
      },
      serialize(item) {
        const path = stripLang(new URL(item.url).pathname);
        const neutral = path.endsWith("/") ? path : `${path}/`;
        if (neutral === "/blog/google-ai-search-guidance-2026/") {
          const io = intlOrigin();
          item.links = [
            { lang: "he-IL", url: publicUrl("he", neutral) },
            { lang: "en-AE", url: `${io}/blog/google-ai-search-guidance-2026/` },
            { lang: "ar-AE", url: `${io}/ar/blog/google-ai-search-guidance-2026/` },
            { lang: "x-default", url: `${io}/blog/google-ai-search-guidance-2026/` },
          ];
          return item;
        }
        if (!hasEnglishPage(neutral)) return item;
        item.links = [
          { lang: "he-IL", url: publicUrl("he", neutral) },
          { lang: "en", url: publicUrl("en", neutral) },
          { lang: "x-default", url: publicUrl("he", neutral) },
        ];
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
