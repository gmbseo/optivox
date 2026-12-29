import type { APIRoute } from "astro";
import { brandName, shortBrandName } from "@/config/brand";
import { site } from "@/config/site";

export const GET: APIRoute = () => {
  const body = {
    name: brandName,
    short_name: shortBrandName,
    lang: "he",
    dir: "rtl",
    start_url: "/",
    display: "browser",
    background_color: "#f6f2e7",
    theme_color: "#f6f2e7",
    icons: [
      {
        src: site.logo,
        sizes: "1280x472",
        type: "image/webp",
      },
    ],
  };

  return new Response(JSON.stringify(body), {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
};
