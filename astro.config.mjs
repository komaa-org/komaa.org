// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages + 커스텀 도메인(public/CNAME)이라 base 경로는 없음.
export default defineConfig({
  site: "https://komaa.org",
  trailingSlash: "always",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
