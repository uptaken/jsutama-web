import assert from "node:assert/strict";
import { PAGE_META, SITE_URL } from "../src/lib/site.js";

const target = new URL(process.argv[2] || SITE_URL);
if (!["http:", "https:"].includes(target.protocol)) throw new Error("Use an HTTP(S) website origin");
const origin = target.origin;
const rows = [];
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\b${name}=["']([^"']*)["']`, "i"))?.[1] || "");
const tags = (html, element) => [...html.matchAll(new RegExp(`<${element}\\b[^>]*>`, "gi"))].map(x => x[0]);
const meta = (html, name) => tags(html, "meta").filter(tag => attr(tag, "name") === name || attr(tag, "property") === name).map(tag => attr(tag, "content"));
const request = url => fetch(url, { redirect: "manual", signal: AbortSignal.timeout(15000), headers: { "Cache-Control": "no-cache" } });
const check = async (name, fn) => {
  try { await fn(); rows.push({ name, ok: true }); console.log(`PASS ${name}`); }
  catch (error) { rows.push({ name, ok: false }); console.error(`FAIL ${name}: ${error.message}`); }
};

// Direct requests intentionally do not follow redirects: canonicals should return 200.
for (const [path, page] of Object.entries(PAGE_META)) {
  await check(`canonical page ${path}`, async () => {
    const response = await request(origin + path);
    assert.equal(response.status, 200, `expected 200, received ${response.status}; Location=${response.headers.get("location")}`);
    const html = await response.text();
    const titles = [...html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(x => decode(x[1]));
    assert.deepEqual(titles, [page.title], "title is missing, duplicated or outdated");
    assert.deepEqual(meta(html, "description"), [page.description], "description is missing, duplicated or outdated");
    assert.deepEqual(meta(html, "robots"), ["index, follow, max-image-preview:large"]);
    const canonical = tags(html, "link").filter(tag => attr(tag, "rel") === "canonical").map(tag => attr(tag, "href"));
    assert.deepEqual(canonical, [SITE_URL + path], "incorrect canonical URL");
    assert(!/%VITE_[A-Z_]+%/.test(html), "unresolved Vite placeholder");
    const images = meta(html, "og:image");
    assert.equal(images.length, 1, "share image must be declared once");
    assert.match(images[0], /^https:\/\//, "share image must be an absolute HTTPS URL");
    assert.deepEqual(meta(html, "twitter:card"), ["summary_large_image"]);
    const scripts = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    assert(scripts.length > 0, "structured data is missing from the initial HTML");
    for (const script of scripts) JSON.parse(script[1]);
  });
}
await check("sitemap XML and canonical page coverage", async () => {
  const response = await request(origin + "/sitemap.xml");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") || "", /xml/);
  const xml = await response.text();
  assert(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => decode(x[1]));
  assert.deepEqual(urls.sort(), Object.keys(PAGE_META).map(path => SITE_URL + path).sort());
});
await check("robots sitemap declaration", async () => {
  const response = await request(origin + "/robots.txt");
  assert.equal(response.status, 200);
  assert((await response.text()).includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
});
for (const path of [`/__seo-check-missing-${Date.now()}`, "/solutions/__seo-check-missing", "/assets/__seo-check-missing.js"]) {
  await check(`real HTTP 404 ${path}`, async () => {
    const response = await request(origin + path);
    assert.equal(response.status, 404, "missing URL must not return the homepage with status 200");
    const html = await response.text();
    assert.match(html, /Page not found/i);
    assert(meta(html, "robots").some(value => value.includes("noindex")));
  });
}
for (const path of ["/solutions/fleet/", "/solutions/fleet/index.html", "/index.html"]) {
  await check(`canonical redirect ${path}`, async () => {
    const response = await request(origin + path);
    assert([301, 308].includes(response.status), `expected permanent redirect, received ${response.status}`);
    const canonicalPath = path === "/index.html" ? "/" : "/solutions/fleet";
    assert.equal(new URL(response.headers.get("location"), origin).pathname, canonicalPath);
  });
}
await check("share image is accessible", async () => {
  const response = await request(origin + "/brand/jsu-hero.jpg");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") || "", /^image\//);
});
if (origin === SITE_URL) {
  for (const alternate of ["http://jsutama.com/solutions/fleet?seo=check", "https://www.jsutama.com/solutions/fleet?seo=check"]) {
    await check(`production domain redirect ${new URL(alternate).origin}`, async () => {
      const response = await request(alternate);
      assert([301, 308].includes(response.status), `expected permanent redirect, received ${response.status}`);
      assert.equal(response.headers.get("location"), `${SITE_URL}/solutions/fleet?seo=check`);
    });
  }
} else console.log("SKIP production www/HTTPS redirects on a local or staging origin");
const failed = rows.filter(row => !row.ok).length;
console.log(`\nSEO checks: ${rows.length - failed} passed, ${failed} failed (${origin})`);
process.exitCode = failed ? 1 : 0;
