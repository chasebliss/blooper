// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  site: "https://blooper.chasebliss.com",
  server: { port: 4650 },
  // The router fetches a page ahead when its link is hovered.
  prefetch: { prefetchAll: true },
  adapter: vercel({ webAnalytics: { enabled: true } }),
  devToolbar: { enabled: false },
});
