import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // For GitHub Pages project sites, set BASE_PATH to "/<repo-name>/".
  // Defaults to "/" for local dev and custom domains.
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});
