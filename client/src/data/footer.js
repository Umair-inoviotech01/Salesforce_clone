/**
 * Homepage / site footer (Phase 4K).
 * Verified from salesforce.com <hgf-footer> shadow DOM after FAQ.
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Internal destinations use /preview/... placeholders.
 * Social, login, careers, trust, and similar public destinations
 * keep real external URLs.
 */

export const footerBrand = {
  logoSrc:
    'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg',
  logoAlt: 'Salesforce Home',
  homeHref: '/',
  phoneLabel: 'Call us at 1-800-664-9073',
  phoneHref: 'tel:18006649073',
};

export const footerSocial = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/salesforce/',
    icon: 'facebook',
  },
  {
    label: 'Twitter',
    href: 'https://x.com/salesforce',
    icon: 'twitter',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/salesforce/',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/salesforce/',
    icon: 'instagram',
  },
  {
    label: 'Youtube',
    href: 'https://www.youtube.com/Salesforce/',
    icon: 'youtube',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@salesforce',
    icon: 'tiktok',
  },
];

export const footerColumns = [
  {
    title: 'New to Salesforce?',
    links: [
      { label: 'What is CRM?', href: '/crm' },
      {
        label: 'Agentic Enterprise',
        href: '/preview/agentforce/agentic-enterprise',
      },
      {
        label: 'Digital Marketing',
        href: '/preview/marketing/what-is-digital-marketing',
      },
      {
        label: 'Customer Service Software',
        href: '/preview/service/what-is-customer-service-software',
      },
      { label: 'Email Marketing', href: '/preview/marketing/email' },
      { label: 'Ecommerce', href: '/preview/commerce/what-is-ecommerce' },
      {
        label: 'Artificial Intelligence',
        href: '/preview/artificial-intelligence/what-is-ai',
      },
      { label: 'AI Agents', href: '/preview/agentforce/what-are-ai-agents' },
      { label: 'SaaS', href: '/preview/saas' },
    ],
  },
  {
    title: 'About Salesforce',
    links: [
      {
        label: 'What is Salesforce?',
        href: '/preview/products/what-is-salesforce',
      },
      { label: 'Newsroom', href: '/preview/news' },
      { label: 'Customer Success', href: '/preview/customers' },
      { label: 'Customer Stories', href: '/customer-stories' },
      { label: 'Blog', href: '/preview/blog' },
      {
        label: 'Careers',
        href: 'https://careers.salesforce.com/en/',
        external: true,
      },
      {
        label: 'Trust',
        href: 'https://trust.salesforce.com/en/',
        external: true,
      },
      {
        label: 'Sustainability',
        href: '/net-zero',
      },
      {
        label: 'Investors',
        href: 'https://investor.salesforce.com/overview/default.aspx',
        external: true,
      },
    ],
  },
  {
    title: 'Popular Links',
    links: [
      {
        label: 'Salesforce Login',
        href: 'https://login.salesforce.com/',
        external: true,
      },
      { label: 'New Release Features', href: '/preview/releases' },
      { label: 'Find or Become a Partner', href: '/preview/partners' },
      { label: 'Dreamforce', href: '/events' },
      { label: 'Salesforce+', href: '/preview/plus' },
      { label: 'CRM Software', href: '/crm' },
      { label: 'All Cloud Products', href: '/products' },
      { label: 'Product Pricing', href: '/pricing' },
      {
        label: 'Newsletter Sign-Up',
        href: 'https://www.salesforce.com/company/newsletter-subscribe/',
        external: true,
        showIcon: true,
      },
    ],
  },
];

export const footerLegal = [
  { label: 'Legal', href: '/preview/company/legal' },
  {
    label: 'Terms of Service',
    href: '/preview/company/legal/terms-of-service',
  },
  { label: 'Privacy Information', href: '/preview/company/privacy' },
  {
    label: 'Responsible Disclosure',
    href: '/preview/company/disclosure',
  },
  {
    label: 'Trust',
    href: 'https://trust.salesforce.com/en/',
    external: true,
  },
  { label: 'Contact', href: '/contact' },
  {
    label: 'Cookie Preferences',
    href: '/preview/cookie-preferences',
  },
  {
    label: 'Your Privacy Choices',
    href: '/preview/privacy-request',
    showPrivacyIcon: true,
  },
];

/** Simplified Worldwide region list (visual + basic links). */
export const footerRegions = [
  {
    heading: 'Americas',
    links: [
      { label: 'América Latina (Español)', href: '/preview/region/latam' },
      { label: 'Brasil (Português)', href: '/preview/region/br' },
      { label: 'Canada (English)', href: '/preview/region/ca-en' },
      { label: 'Canada (Français)', href: '/preview/region/ca-fr' },
      { label: 'United States (English)', href: '/' },
    ],
  },
  {
    heading: 'Europe, Middle East, and Africa',
    links: [
      { label: 'España (Español)', href: '/preview/region/es' },
      { label: 'Deutschland (Deutsch)', href: '/preview/region/de' },
      { label: 'France (Français)', href: '/preview/region/fr' },
      { label: 'Italia (Italiano)', href: '/preview/region/it' },
      { label: 'Nederland (Nederlands)', href: '/preview/region/nl' },
      { label: 'Sverige (Svenska)', href: '/preview/region/se' },
      { label: 'United Kingdom (English)', href: '/preview/region/uk' },
      { label: 'All other countries (English)', href: '/preview/region/emea' },
    ],
  },
  {
    heading: 'Asia Pacific',
    links: [
      { label: 'Australia (English)', href: '/preview/region/au' },
      { label: 'India (English)', href: '/preview/region/in' },
      { label: '日本 (日本語)', href: '/preview/region/jp' },
      { label: '中国 (简体中文)', href: '/preview/region/cn' },
      { label: '台灣 (繁體中文)', href: '/preview/region/tw' },
      { label: '한국 (한국어)', href: '/preview/region/kr' },
      { label: 'ประเทศไทย (ไทย)', href: '/preview/region/th' },
      { label: 'All other countries (English)', href: '/preview/region/apac' },
    ],
  },
];

export const footerCopyright = {
  rightsHref: '/preview/company/legal/tmcusageguidelines',
  textBeforeRights: '© Copyright 2026 Salesforce, Inc. All rights reserved',
  textAfterRights:
    '. Various trademarks held by their respective owners. Salesforce, Inc. Salesforce Tower, 415 Mission Street, 3rd Floor, San Francisco, CA 94105, United States.',
};
