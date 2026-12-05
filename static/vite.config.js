import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  root: ".generated",
  base: "./",
  publicDir: "../public",
  plugins: [tailwindcss()],
  server: { host: "127.0.0.1", port: 3030, strictPort: true },
  preview: { host: "127.0.0.1", port: 3030, strictPort: true },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: Object.fromEntries(
        [
          "index.html",
          "about/index.html",
          "contact/index.html",
          "404.html",
        ].map((file) => [file, resolve(".generated", file)]),
      ),
    },
  },
});
