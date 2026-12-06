import { globSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  root: ".generated",
  base: "./",
  publicDir: "../public",
  plugins: [tailwindcss()],
  // Scan source modules while Eleventy prepares the generated HTML.
  optimizeDeps: { entries: ["../src/assets/js/main.js"] },
  server: { host: "127.0.0.1", port: 3030, strictPort: true },
  preview: { host: "127.0.0.1", port: 3030, strictPort: true },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      // Social and structured data reference the public logo URL.
      output: {
        assetFileNames: ({ names }) =>
          names.includes("logo-tns-tst-02.webp")
            ? "assets/images/[name][extname]"
            : "assets/[name]-[hash][extname]",
      },
      input: Object.fromEntries(
        globSync("**/*.html", { cwd: ".generated" }).map((file) => [
          file,
          resolve(".generated", file),
        ]),
      ),
    },
  },
});
