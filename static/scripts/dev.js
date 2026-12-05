import Eleventy from "@11ty/eleventy";
import { createServer } from "vite";
import { mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const output = ".generated";
await mkdir(output, { recursive: true });
const server = await createServer();
const eleventy = new Eleventy(undefined, undefined, { runMode: "watch" });

async function close() {
  await Promise.allSettled([eleventy.stopWatch(), server.close()]);
}

try {
  await server.listen();
  for (const entry of await readdir(output)) {
    await rm(join(output, entry), { recursive: true, force: true });
  }
  await eleventy.init();
  await eleventy.watch();
  server.printUrls();
  process.once("SIGINT", close);
  process.once("SIGTERM", close);
} catch (error) {
  await close();
  throw error;
}
