import { defineConfig } from "astro/config";

export default defineConfig({
  server: { port: 4343 },
  image: { layout: "constrained" },
});
