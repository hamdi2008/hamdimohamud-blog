// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://hamdimohamud.com",
  trailingSlash: "always", // same URLs as the old WordPress blog: /my-post/
  integrations: [sitemap()],
});
