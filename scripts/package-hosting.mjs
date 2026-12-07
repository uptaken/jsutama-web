import { access, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { PAGE_META } from "../src/lib/site.js";

// A production archive must use the deployed API, not Vite's empty /api fallback.
const apiBase = process.env.VITE_BACKEND_URL || loadEnv("production", process.cwd(), "VITE_").VITE_BACKEND_URL;
if (!apiBase || !/^https?:\/\//.test(apiBase)) {
  throw new Error("Set VITE_BACKEND_URL to the production API base before packaging (see .env.example).");
}

// Packaging the directory itself includes dotfiles, unlike copying web/*.
for (const file of [".htaccess", "404.html", "sitemap.xml", "brand/not-found.css", ...Object.keys(PAGE_META).map(path => `${path === "/" ? "" : path.slice(1) + "/"}index.html`)]) {
  await access(resolve("web", file));
}
await mkdir("artifacts", { recursive: true });
const output = resolve("artifacts/jsutama-hosting.tar.gz");
execFileSync("tar", ["-czf", output, "-C", resolve("web"), "."]);
const files = execFileSync("tar", ["-tzf", output], { encoding: "utf8" });
if (!files.split("\n").includes("./.htaccess")) throw new Error("Hosting archive is missing .htaccess");
console.log(`Hosting archive: ${output}\nIncludes .htaccess, 404 page, sitemap, route directories and assets.`);
