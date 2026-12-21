import { readFileSync, writeFileSync } from "node:fs";

/**
 * @astrojs/netlify@8.2.15 reads config.serverIslands.routePrefix while writing
 * skew protection. That option exists in Astro 7.5+, and this site is on 7.3.
 * Netlify sets DEPLOY_ID, so the hosted build crashes. GitHub Actions does not
 * set DEPLOY_ID, so the same build passes there.
 */
const file = new URL("../node_modules/@astrojs/netlify/dist/index.js", import.meta.url);
const source = readFileSync(file, "utf8");
const broken = "config.serverIslands.routePrefix";
const fixed = 'config.serverIslands?.routePrefix ?? "/_server-islands/"';
if (source.includes(fixed)) {
  process.exit(0);
}
if (!source.includes(broken)) {
  console.error("Could not find the Netlify skew-protection crash to patch");
  process.exit(1);
}
writeFileSync(file, source.replace(broken, fixed));
