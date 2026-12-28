import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://gethakata.com",
  // the default since Astro 7 ("jsx") drops the spaces between inline elements
  compressHTML: true,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    // light-dark() follows the theme switch only when it is not rewritten for older browsers
    build: { cssTarget: ["chrome123", "edge123", "firefox120", "safari17.5"] },
  },
});
