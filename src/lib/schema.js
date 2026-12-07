// JSON-LD helpers. Only facts that already appear on the site are used (no invented ratings, dates or social links).
import { SITE_URL } from "./site.js";
const origin = () => SITE_URL;

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "PT Jakarta Soerja Utama",
  alternateName: "JSU",
  url: origin(),
  logo: `${origin()}/brand/jsu-logo.png`,
  slogan: "Impacting Possibilities.",
  description: "IoT Connectivity, Smart Devices, Fleet Intelligence, AI Automation and Digital Solutions for connected businesses.",
  email: "info@jsutama.com",
  telephone: "+62818500737",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Soho Collins Boulevard",
    addressLocality: "Tangerang",
    addressRegion: "Banten",
    addressCountry: "ID",
  },
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+628179201233", email: "info@jsutama.com", contactType: "sales" },
    { "@type": "ContactPoint", telephone: "+62818500737", email: "info@jsutama.com", contactType: "sales" },
    { "@type": "ContactPoint", telephone: "+628991500737", contactType: "customer support" },
  ],
});

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${origin()}${path}` })),
});

export const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const serviceLd = ({ name, description, path }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${origin()}${path}`,
  provider: { "@type": "Organization", name: "PT Jakarta Soerja Utama", url: origin() },
  areaServed: { "@type": "Country", name: "Indonesia" },
});

// Keep article URLs on the canonical domain even when opened on www or staging.
export const blogPostingLd = (post, image) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt || undefined,
  image: image || undefined,
  datePublished: post.created_at || undefined,
  dateModified: post.updated_at || post.created_at || undefined,
  author: post.author_name
    ? { "@type": "Person", name: post.author_name }
    : { "@type": "Organization", name: "PT Jakarta Soerja Utama" },
  publisher: {
    "@type": "Organization",
    name: "PT Jakarta Soerja Utama",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/jsu-logo.png` },
  },
  articleSection: post.category || undefined,
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
});
