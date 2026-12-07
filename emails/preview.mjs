import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { renderInquiryEmail } from './render-inquiry.js';
const directory = fileURLToPath(new URL('./preview/', import.meta.url));
await mkdir(directory, { recursive: true });
const siteUrl = 'http://127.0.0.1:3001';
const common = { name: 'Alex Wijaya', company: 'Example Company', email: 'alex@example.com', phone: '+62 812 0000 0000', source: 'Fleet Intelligence (page)' };
const samples = {
  consultation: { ...common, type: 'consultation', topics: ['Fleet Intelligence & Telematics'], message: 'We would like to discuss fleet tracking, driver monitoring and integration with our existing operations dashboard.' },
  partnership: { ...common, type: 'partnership', partnership_interest: 'technology', topics: ['IoT Connectivity', 'Fleet Intelligence'], message: 'We are interested in connecting our device solutions with JSU. Please contact us to discuss a potential collaboration.' },
  career: { ...common, type: 'career', position: 'Software Engineer', profile_url: 'https://example.com/portfolio', message: 'I am interested in joining the JSU team. My profile and portfolio are available at the link above.' },
};
for (const [type, inquiry] of Object.entries(samples)) {
  for (const audience of ['team', 'customer']) {
    const rendered = renderInquiryEmail({ inquiry, audience, siteUrl });
    await writeFile(`${directory}${type}-${audience}.html`, rendered.html);
  }
}
console.log('Email previews created at http://127.0.0.1:3001/emails/preview/consultation-team.html and consultation-customer.html (plus partnership/career variants). No emails sent.');
