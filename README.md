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
