import test from 'node:test';
import assert from 'node:assert/strict';
import { renderInquiryEmail } from './render-inquiry.js';
const inquiry = { type: 'consultation', name: 'Alex', company: 'Example', email: 'alex@example.com', phone: '+6281200000000', topics: ['Fleet Intelligence'], message: 'Hello\nWorld' };
const render = (data = inquiry, audience = 'team', siteUrl = 'https://example.com') => renderInquiryEmail({ inquiry: data, audience, siteUrl });
test('supports each form type for both audiences with plain text and correct reply routing', () => {
  for (const type of ['consultation', 'partnership', 'career']) for (const audience of ['team', 'customer']) {
    const email = render({ ...inquiry, type }, audience);
    assert(email.html.includes('PT Jakarta Soerja Utama')); assert(email.text.includes('alex@example.com'));
    assert.equal(email.replyTo, audience === 'team' ? inquiry.email : 'info@jsutama.com');
  }
});
test('escapes form values, preserves message breaks, and removes subject header line breaks', () => {
  const email = render({ ...inquiry, name: '<script>x</script>', company: 'A\r\nB', message: '<img src=x onerror=alert(1)>\nNext' });
  assert(!email.html.includes('<script>')); assert(email.html.includes('&lt;img')); assert(email.html.includes('<br>Next')); assert(!/[\r\n]/.test(email.subject));
});
test('uses absolute logo/CTA URLs and excludes internal source from customer mail', () => {
  const email = render({ ...inquiry, source: 'INTERNAL_SOURCE' }, 'customer');
  assert(email.html.includes('https://example.com/brand/jsu-logo.png')); assert(email.html.includes('https://example.com/solutions')); assert(!email.html.includes('INTERNAL_SOURCE'));
});
test('rejects unsafe URLs, header-injected addresses, and unsupported form types', () => {
  assert.throws(() => render(inquiry, 'team', 'javascript:alert(1)'));
  assert.throws(() => render({ ...inquiry, email: 'a@example.com\r\nBcc:x@example.com' }));
  assert.throws(() => render({ ...inquiry, type: 'unknown' }));
});
