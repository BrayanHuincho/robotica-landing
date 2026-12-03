import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://robotica-landing.vercel.app",
  server: { port: 4343 },
  image: { layout: "constrained" },
});
