// @ts-check
/**
 * Second Astro project for https://optivox.io only.
 * The default `astro.config.mjs` builds optivox.co.il and does not read this file.
 * Netlify: a separate site with base directory `uae` (see uae/netlify.toml).
 */
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const site = (process.env.UAE_SITE_URL ?? "https://optivox.io").replace(/\/$/, "");

export default defineConfig({
  site,
  srcDir: "./uae",
  publicDir: "./public",
  outDir: "./uae/dist",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return !path.includes("/thanks/") && !path.endsWith("/404/") && path !== "/404";
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
