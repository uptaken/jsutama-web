# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## JSU email templates

`emails/render-inquiry.js` renders HTML and plain-text transactional emails for consultation, partnership and career forms. It has no sending service or credentials.

- `node emails/preview.mjs` creates six local sample previews in `emails/preview/`.
- Run the Vite dev server and open `/emails/preview/consultation-team.html` or `/emails/preview/consultation-customer.html` (partnership and career variants are also generated).
- `node --test emails/render-inquiry.test.js` checks escaping, reply routing and form variants.

Backend integration: call `renderInquiryEmail({ inquiry, audience: 'team' | 'customer', siteUrl: deployedWebsiteUrl })` after accepting a form submission. Use the returned `subject`, `html`, `text` and `replyTo` in your existing mail transport. Pass the public website origin so logo and website links are absolute; `logoUrl` can override the PNG asset location. The sender must be a mailbox verified by the existing mail service. Team notifications use the submitter as Reply-To; customer confirmations use info@jsutama.com. The mail transport, recipient routing and forwarding remain backend responsibilities. Do not trust a recipient address supplied by the browser.

The design uses JSU's navy, blue and green palette, existing PNG logo, inline styles and table layout. Arial/Helvetica provide email-safe fallbacks. Preview samples are ignored by Git and are not part of the website build. Browser previews do not replace testing in real email clients.

## Production SEO and Apache hosting

Run `npm run build` and upload **all contents of `web/`**, including the hidden `.htaccess`, to the site's document root. Deploy the generated route directories and `sitemap.xml` along with `index.html` and assets; uploading only the root HTML and assets leaves direct page URLs broken.

The build creates entry HTML with page-specific title, description, canonical and share metadata for the eight public pages in `src/lib/site.js`. The bootstrap retires the generated tags before React 19 manages the head, avoiding duplicate metadata. This is metadata generation, not server rendering of the page body. Keep the canonical production origin in that shared file; it also controls structured-data URLs and the sitemap.

`.htaccess` is for Apache 2.4 / LiteSpeed with rewrite support and overrides enabled. It redirects `www.jsutama.com` and HTTP to `https://jsutama.com`, serves known page routes, and leaves unknown URLs/missing assets as genuine 404 responses. Preserve the existing backend/API configuration when deploying. If the host uses Nginx or disables `.htaccess`, equivalent routing and redirects must be configured by the hosting provider. Check HTTPS detection when using a reverse proxy.

After deployment, verify `/about`, `/solutions`, `/solutions/fleet`, the other solution pages and `/blog` return 200 when opened directly and refreshed. Verify a nonexistent URL returns 404, `www` redirects to the primary domain, and `/sitemap.xml` serves XML. Submit `https://jsutama.com/sitemap.xml` in Google Search Console and inspect the important page URLs.

The sitemap covers static public pages. API-backed article URLs need to be added when articles are published; do not list unpublished posts or admin URLs. The current client-rendered blog route marks missing articles `noindex`; returning an HTTP 404 for missing API-backed articles requires hosting/backend integration.

### Hosting package and deployment verification

- Set the production `VITE_BACKEND_URL` in `.env.production` (or the command environment) using `.env.example`. For the current website, use `VITE_BACKEND_URL=https://jsutama.com/api/public/index.php npm run package:hosting`. Packaging rejects an empty API base because the live server does not expose the default `/api/blog` route.
- `npm run package:hosting` builds `artifacts/jsutama-hosting.tar.gz`. Extract the archive contents into the website document root. This includes the hidden `.htaccess`; copying `web/*` can omit that file. Back up the existing host configuration and preserve its PHP API/upload directories.
- `npm run seo:check` checks the production site's raw metadata, structured data, canonical URLs, sitemap, redirects, missing-page HTTP status and share image. It exits with a failure code if hosting still sends the homepage for missing URLs, adds directory slashes to canonical URLs, or leaves `www` accessible without a redirect.
- `npm run seo:check -- http://127.0.0.1:8097` checks a local Apache build. Production domain/HTTPS redirects are skipped for local or staging origins; check those against the public site after deployment.

If the archive has been deployed but routing checks still fail, confirm that Apache/LiteSpeed reads the root `.htaccess` and that a proxy/Nginx layer does not rewrite every missing file to `/index.html` before Apache handles it. In cPanel File Manager, enable **Show Hidden Files** to inspect `.htaccess`. The correct result is a 200 at each canonical URL without an added slash, a permanent redirect from `www`/HTTP and noncanonical index URLs, and a genuine 404 with the branded error page for unknown URLs and missing assets. API paths under `/api/` retain their existing backend routing.

Structured data is included in the initial public-page HTML, then managed by React after startup. Blog article data uses the canonical domain and the JSU publisher identity. The public API currently has no published articles; the static sitemap remains limited to the eight public pages until article publishing is connected to sitemap generation.
