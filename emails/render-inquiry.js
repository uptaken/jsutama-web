/** Portable, dependency-free transactional email templates. This module never sends email. */
const copy = {
  consultation: { label: 'Consultation request', heading: 'Let’s plan your next step.', confirmation: 'Thank you for reaching out. Our team will review your requirements and contact you to arrange a consultation.' },
  partnership: { label: 'Partnership inquiry', heading: 'Let’s grow together.', confirmation: 'Thank you for your interest in partnering with JSU. Our team will review your information and contact you to explore potential collaboration.' },
  career: { label: 'Career application', heading: 'Thank you for your interest in JSU.', confirmation: 'Our team will review your profile and contact you if there is a suitable opportunity.' },
};
const interests = { reseller_channel: 'Reseller & Channel Partner', technology: 'Technology Partner', strategic: 'Strategic Partner', referral: 'Referral Partner' };
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const line = (value) => String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
const validEmail = (value) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value) && !/[\r\n]/.test(value);
const paragraphs = (value) => escape(value).replace(/\r\n|\r|\n/g, '<br>');
function webUrl(value) {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) throw new TypeError('Use an HTTP(S) site or logo URL without credentials.');
  return url;
}

/** Return { subject, html, text, replyTo }. Send from the backend only after accepting an inquiry. */
export function renderInquiryEmail({ inquiry, audience = 'team', siteUrl, logoUrl }) {
  if (!inquiry || !copy[inquiry.type]) throw new TypeError('Unknown inquiry type.');
  if (!['team', 'customer'].includes(audience)) throw new TypeError('Unknown email audience.');
  if (!validEmail(inquiry.email)) throw new TypeError('A valid sender email is required.');
  const site = webUrl(siteUrl);
  const logo = webUrl(logoUrl || new URL('/brand/jsu-logo.png', site).href).href;
  const team = audience === 'team';
  const content = copy[inquiry.type];
  const subject = team ? `JSU | New ${content.label.toLowerCase()}${inquiry.company ? ` — ${line(inquiry.company)}` : ''}` : `JSU | We received your ${content.label.toLowerCase()}`;
  const title = team ? `New ${content.label.toLowerCase()}` : content.heading;
  const intro = team ? 'A new request has been received through the JSU website. Review the details below and follow up with the sender.' : content.confirmation;
  const rows = [
    ['Name', inquiry.name],
    ...(inquiry.type !== 'career' ? [['Company', inquiry.company]] : []),
    ['Email', inquiry.email], ['WhatsApp', inquiry.phone],
    ...(inquiry.type === 'consultation' ? [['Topics', Array.isArray(inquiry.topics) ? inquiry.topics.join(' · ') : ''], ['Other topic', inquiry.other_topic]] : []),
    ...(inquiry.type === 'partnership' ? [['Partnership interest', interests[inquiry.partnership_interest] || inquiry.partnership_interest], ['Products of interest', Array.isArray(inquiry.topics) ? inquiry.topics.join(' · ') : '']] : []),
    ...(inquiry.type === 'career' ? [['Position', inquiry.position], ['Profile / CV', inquiry.profile_url]] : []),
    ...(team ? [['Source', inquiry.source]] : []),
  ].filter(([, value]) => String(value ?? '').trim());
  const buttonLabel = team ? 'Reply to sender' : 'Explore our solutions';
  const buttonUrl = team ? `mailto:${encodeURIComponent(inquiry.email)}` : new URL('/solutions', site).href;
  const preview = team ? `${content.label} from ${line(inquiry.name)}` : `Thank you, ${line(inquiry.name)}. ${content.confirmation}`;
  const td = 'padding:12px 0;border-bottom:1px solid #E5EAF2;font-size:14px;line-height:1.6;vertical-align:top;';
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(subject)}</title>
<style>@media only screen and (max-width:620px){.email-shell{width:100%!important}.email-pad{padding-left:24px!important;padding-right:24px!important}.email-title{font-size:28px!important}.detail-label{width:105px!important}.email-button{display:block!important;text-align:center!important}}</style></head>
<body style="margin:0;padding:0;background:#F2F5FA;font-family:Arial,Helvetica,sans-serif;color:#09185C;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${escape(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F2F5FA;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" class="email-shell" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border:1px solid #E1E7F0;">
<tr><td class="email-pad" style="padding:28px 36px 24px;"><a href="${escape(site.href)}" style="text-decoration:none;"><img src="${escape(logo)}" alt="JSU — Jakarta Soerja Utama, Impacting Possibilities" width="184" height="55" style="display:block;width:184px;height:55px;border:0;"></a></td></tr>
<tr><td style="height:4px;background:#31994D;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td class="email-pad" style="padding:32px 36px;background:#09185C;"><p style="margin:0 0 14px;font-size:11px;line-height:1.4;font-weight:bold;letter-spacing:2px;color:#9BE86F;text-transform:uppercase;">${escape(content.label)}</p><h1 class="email-title" style="margin:0;color:#FFFFFF;font-size:32px;line-height:1.2;letter-spacing:-0.7px;">${escape(title)}</h1><p style="margin:18px 0 0;color:#DCE5FA;font-size:15px;line-height:1.7;">${escape(intro)}</p></td></tr>
<tr><td class="email-pad" style="padding:30px 36px 12px;">${team ? '' : `<p style="margin:0 0 22px;font-size:16px;line-height:1.6;">Hello ${escape(inquiry.name || 'there')},</p>`}<h2 style="margin:0 0 8px;font-size:17px;line-height:1.4;color:#09185C;">${team ? 'Request details' : 'Your request at a glance'}</h2>
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;">${rows.map(([label, value]) => `<tr><th class="detail-label" scope="row" width="135" align="left" style="${td}width:135px;padding-right:14px;color:#68758A;font-weight:normal;">${escape(label)}</th><td style="${td}color:#152650;overflow-wrap:anywhere;word-break:break-word;">${escape(value)}</td></tr>`).join('')}</table></td></tr>
${inquiry.message ? `<tr><td class="email-pad" style="padding:20px 36px 4px;"><h2 style="margin:0 0 10px;font-size:17px;line-height:1.4;">${team ? 'Message' : 'Your message'}</h2><div style="background:#F4F7FC;border-left:3px solid #31994D;padding:16px 18px;font-size:14px;line-height:1.75;color:#40516C;overflow-wrap:anywhere;word-break:break-word;">${paragraphs(inquiry.message)}</div></td></tr>` : ''}
<tr><td class="email-pad" style="padding:28px 36px 32px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="#064BD8" style="background:#064BD8;border-radius:8px;text-align:center;mso-padding-alt:14px 24px;"><a class="email-button" href="${escape(buttonUrl)}" style="display:inline-block;padding:14px 24px;border:1px solid #064BD8;border-radius:8px;color:#FFFFFF;text-decoration:none;font-size:14px;line-height:1.4;font-weight:bold;">${buttonLabel}</a></td></tr></table>${team ? '' : '<p style="margin:22px 0 0;font-size:13px;line-height:1.7;color:#68758A;">Need to add something? Reply to this email or contact <a href="mailto:info@jsutama.com" style="color:#064BD8;text-decoration:underline;">info@jsutama.com</a>.</p>'}</td></tr>
<tr><td class="email-pad" style="padding:24px 36px;border-top:1px solid #E1E7F0;background:#F8FAFD;"><p style="margin:0 0 5px;font-weight:bold;font-size:14px;line-height:1.6;color:#09185C;">PT Jakarta Soerja Utama</p><p style="margin:0 0 15px;font-size:13px;line-height:1.6;color:#267B3C;">Connecting Technology. Creating Impact.</p><p style="margin:0;font-size:12px;line-height:1.9;color:#68758A;">Soho Collins Boulevard · Tangerang, Banten, Indonesia<br><a href="mailto:info@jsutama.com" style="color:#52647D;">info@jsutama.com</a><br>Business: <a href="tel:+628179201233" style="color:#52647D;">+62 817-9201-233</a> · <a href="tel:+62818500737" style="color:#52647D;">+62 818-500-737</a></p></td></tr>
</table><p style="margin:18px 0 0;font-size:11px;line-height:1.6;color:#7A879A;">${team ? 'Website inquiry notification · JSU' : 'You received this email because you submitted a request on the JSU website.'}</p>
</td></tr></table></body></html>`;
  const text = [team ? title : `Hello ${inquiry.name || 'there'},`, intro, '', ...rows.map(([key, value]) => `${key}: ${value}`), ...(inquiry.message ? ['', `Message:\n${inquiry.message}`] : []), '', `${buttonLabel}: ${buttonUrl}`, '', 'PT Jakarta Soerja Utama', 'Connecting Technology. Creating Impact.', 'info@jsutama.com', 'Business: +62 817-9201-233 / +62 818-500-737'].join('\n');
  return { subject, html, text, replyTo: team ? inquiry.email : 'info@jsutama.com' };
}
