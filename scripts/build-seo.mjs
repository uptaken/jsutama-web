import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { organizationLd, breadcrumbLd, serviceLd } from "../src/lib/schema.js";
import { PAGE_META, SITE_URL, DEFAULT_SHARE_IMAGE } from "../src/lib/site.js";

const output = "web";
const template = await readFile(join(output, "index.html"), "utf8");
const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const head = (path, { title, description }, noindex = false) => {
  const url = SITE_URL + path;
  const image = SITE_URL + DEFAULT_SHARE_IMAGE;
  const name = title.split(" | ")[0];
  const breadcrumbs = [["Home", "/"], ...(path.startsWith("/solutions/") ? [["Our Solutions", "/solutions"]] : []), [name, path]];
  const schema = noindex ? [] : [
    ...(path === "/" || path === "/about" ? [organizationLd()] : []),
    ...(path !== "/" ? [breadcrumbLd(breadcrumbs)] : []),
    ...(path.startsWith("/solutions/") ? [serviceLd({ name, description, path })] : []),
  ];
  const jsonLd = schema.map(block => `<script data-rh="true" type="application/ld+json">${JSON.stringify(block).replaceAll("<", "\\u003c")}</script>`).join("\n    ");
  // Bootstrap removes these marked fallback tags before React 19 manages the head.
  return `<title data-rh="true">${escape(title)}</title>
    <meta data-rh="true" name="description" content="${escape(description)}" />
    <meta data-rh="true" name="robots" content="${noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />
    <link data-rh="true" rel="canonical" href="${url}" />
    <meta data-rh="true" property="og:type" content="website" />
    <meta data-rh="true" property="og:url" content="${url}" />
    <meta data-rh="true" property="og:title" content="${escape(title)}" />
    <meta data-rh="true" property="og:description" content="${escape(description)}" />
    <meta data-rh="true" property="og:image" content="${image}" />
    <meta data-rh="true" name="twitter:card" content="summary_large_image" />
    <meta data-rh="true" name="twitter:title" content="${escape(title)}" />
    <meta data-rh="true" name="twitter:description" content="${escape(description)}" />
    <meta data-rh="true" name="twitter:image" content="${image}" />
    ${jsonLd}`;
};
const render = (path, meta, noindex = false) => {
  const html = template.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, head(path, meta, noindex));
  // Only the homepage uses this hero; don't download it on other pages.
  return path === "/" ? html : html.replace(/<link[^>]+rel="preload"[^>]+href="\/brand\/jsu-hero\.webp"[^>]*>/, "");
};
for (const [path, meta] of Object.entries(PAGE_META)) {
  const target = join(output, path === "/" ? "index.html" : `${path.slice(1)}/index.html`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, render(path, meta));
}
for (const path of ["/admin", "/admin/login"]) {
  const target = join(output, `${path.slice(1)}/index.html`);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, render(path, { title: "JSU Admin", description: "JSU administration." }, true));
}
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGE_META).map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`SEO: generated ${Object.keys(PAGE_META).length} public entry pages and sitemap.xml`);
