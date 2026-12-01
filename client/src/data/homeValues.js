/**
 * Homepage Values section (Phase 4E).
 * Verified from salesforce.com after product discovery / open ecosystem,
 * before customer stories (“Meet the customers…”).
 * Image URL is a public Salesforce marketing CDN asset (Contentful).
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Temporary / preview links:
 * - See what drives us → /preview/company/values
 * - Trust → /preview/company/trust
 * - Customer Success → /preview/customers
 * - Innovation → /preview/products/innovation
 * - Equality → /preview/company/equality
 * - Sustainability → /preview/company/sustainability
 * - Take the pledge → /preview/company/pledge
 */

export const valuesIntro = {
  eyebrow: 'Driven by our values',
  heading: 'We believe values create value',
  body: 'Our core values guide everything we do as a company and as people. Our mission is to bring out the best in one another, deliver success to our customers, and inspire the entire industry through our actions.',
  cta: { label: 'See what drives us', href: '/preview/company/values' },
  image: {
    src: 'https://images.ctfassets.net/ct4bxoykjwgb/5pnrPfhPLagz8gDDHWCDq0/1f200dbf84acca12818cb758167b3b90/agenticphp__values.webp',
    alt: 'Salesforce core values: trust, customer success, innovation, equality, sustainability',
  },
};

export const valuePillars = [
  {
    id: 'trust',
    title: 'Trust',
    body: 'Trust is our #1 value. We build trust by leading with ethics and through the integrity of our technology.',
    cta: { label: 'Start building trust', href: '/preview/company/trust' },
  },
  {
    id: 'customer-success',
    title: 'Customer Success',
    body: 'We focus on helping our customers achieve success, to earn their trust and become a valued partner.',
    cta: { label: 'Read success stories', href: '/preview/customers' },
  },
  {
    id: 'innovation',
    title: 'Innovation',
    body: 'We make products that are easy-to-use, integrated, scalable, and deliver fast time to value.',
    cta: { label: 'See latest innovations', href: '/preview/products/innovation' },
  },
  {
    id: 'equality',
    title: 'Equality',
    body: 'We’re better together. We aim to create a more inclusive workplace, and equitable world.',
    cta: { label: 'Follow our journey', href: '/preview/company/equality' },
  },
  {
    id: 'sustainability',
    title: 'Sustainability',
    body: 'We are committed to sustainability and use the full power of Salesforce to help our customers achieve their environmental goals.',
    cta: { label: 'Go net zero now', href: '/preview/company/sustainability' },
  },
];

export const valuesPledge = {
  heading: 'Business is the greatest platform for change',
  body: "Grounded in trust, customer success, innovation, equality, and sustainability, we're committed to doing well in business and doing good in the world, investing 1% of our equity, technology, and time to create lasting change. We're also a founder and champion of Pledge 1%, a global movement to ensure giving back is part of companies of all sizes.",
  cta: { label: 'Take the pledge', href: '/preview/company/pledge' },
};
