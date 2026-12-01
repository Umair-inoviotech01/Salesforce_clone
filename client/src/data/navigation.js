/**
 * Navigation and footer link data for the educational clone.
 * Paths under /preview/* are temporary placeholders until later phases.
 * External URLs point to real public Salesforce destinations where noted.
 */

export const promoContent = {
  id: 'demo-promo',
  eyebrow: 'Demo banner',
  text: 'Educational clone preview — explore navigation and layout patterns.',
  ctaLabel: 'Learn about this project',
  ctaHref: '/',
};

export const primaryNav = [
  {
    id: 'products',
    label: 'Products',
    type: 'mega',
    columns: [
      {
        id: 'agentforce',
        title: 'Agentforce',
        description: 'Humans with agents drive customer success together.',
        links: [
          { label: 'Overview', href: '/preview/products/agentforce' },
          { label: 'Agentforce Builder', href: '/preview/products/agentforce' },
          { label: 'Agentforce Voice', href: '/preview/products/agentforce' },
          { label: 'AgentExchange', href: '/preview/products/agentforce' },
          { label: 'Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'sales',
        title: 'Sales',
        description: 'Boost pipeline, win rate, and revenue with Sales Cloud.',
        links: [
          { label: 'Sales overview', href: '/preview/products/sales' },
          { label: 'Sales Force Automation', href: '/preview/products/sales' },
          { label: 'Sales AI', href: '/preview/products/sales' },
          { label: 'CPQ', href: '/preview/products/sales' },
          { label: 'Sales Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'service',
        title: 'Service',
        description: 'Cut service costs with humans & AI agents on one platform.',
        links: [
          { label: 'Service overview', href: '/preview/products/service' },
          { label: 'Customer Service', href: '/preview/products/service' },
          { label: 'Field Service', href: '/preview/products/service' },
          { label: 'Contact Center', href: '/preview/products/service' },
          { label: 'Service Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'marketing',
        title: 'Marketing',
        description: 'Personalize and automate customer communications at scale.',
        links: [
          { label: 'Marketing overview', href: '/preview/products/marketing' },
          { label: 'B2C Marketing', href: '/preview/products/marketing' },
          { label: 'B2B Marketing', href: '/preview/products/marketing' },
          { label: 'Personalization', href: '/preview/products/marketing' },
          { label: 'Marketing Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'commerce',
        title: 'Commerce',
        description: 'Consistent experiences across online, in-store, and mobile.',
        links: [
          { label: 'Commerce overview', href: '/preview/products/commerce' },
          { label: 'B2C Commerce', href: '/preview/products/commerce' },
          { label: 'B2B Commerce', href: '/preview/products/commerce' },
          { label: 'Order Management', href: '/preview/products/commerce' },
          { label: 'Commerce Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'analytics',
        title: 'Analytics',
        description: 'Turn trusted data into actionable insights with Tableau.',
        links: [
          { label: 'Tableau', href: '/preview/products/analytics' },
          { label: 'Tableau Next', href: '/preview/products/analytics' },
          { label: 'CRM Analytics', href: '/preview/products/analytics' },
          { label: 'Analytics Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'slack',
        title: 'Slack',
        description: 'Bring people, agents, data, and apps to where work happens.',
        links: [
          { label: 'Slack overview', href: '/preview/products/slack' },
          { label: 'Slackbot', href: '/preview/products/slack' },
          { label: 'Salesforce in Slack', href: '/preview/products/slack' },
          { label: 'Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'small-business',
        title: 'Small Business',
        description: 'Find customers, win business, and keep them happy.',
        links: [
          { label: 'Starter Suite', href: '/preview/products/small-business' },
          { label: 'Pro Suite', href: '/preview/products/small-business' },
          { label: 'Small Business Pricing', href: '/preview/pricing' },
        ],
      },
      {
        id: 'data',
        title: 'Data',
        description: 'Bring together, understand, and act on all your data.',
        links: [
          { label: 'Data 360', href: '/preview/products/data' },
          { label: 'Connectivity', href: '/preview/products/data' },
          { label: 'Data Security & Privacy', href: '/preview/products/data' },
        ],
      },
      {
        id: 'platform',
        title: 'Platform',
        description: 'Build and customize Agentforce and Customer 360.',
        links: [
          { label: 'Salesforce Platform', href: '/preview/products/platform' },
          { label: 'AIforce', href: '/preview/products/platform' },
          { label: 'MuleSoft', href: '/preview/products/platform' },
          { label: 'Heroku', href: '/preview/products/platform' },
        ],
      },
      {
        id: 'more-products',
        title: 'More',
        description: 'Success, partners, sustainability, and pricing.',
        links: [
          { label: 'Net Zero', href: '/preview/products/net-zero' },
          { label: 'Customer Success', href: '/preview/support' },
          { label: 'Partners & AgentExchange', href: '/preview/company' },
          { label: 'All pricing', href: '/preview/pricing' },
          { label: 'All products', href: '/preview/products' },
        ],
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    type: 'mega',
    columns: [
      {
        id: 'industries-a',
        title: 'Industries',
        description: 'Purpose-built solutions for your vertical.',
        links: [
          { label: 'Automotive', href: '/preview/industries/automotive' },
          { label: 'Communications', href: '/preview/industries/communications' },
          {
            label: 'Construction & Real Estate',
            href: '/preview/industries/construction',
          },
          { label: 'Consumer Goods', href: '/preview/industries/consumer-goods' },
          { label: 'Education', href: '/preview/industries/education' },
          {
            label: 'Energy & Utilities',
            href: '/preview/industries/energy',
          },
        ],
      },
      {
        id: 'industries-b',
        title: 'More industries',
        description: 'Explore additional industry clouds.',
        links: [
          {
            label: 'Financial Services',
            href: '/preview/industries/financial-services',
          },
          { label: 'Healthcare', href: '/preview/industries/healthcare' },
          { label: 'Life Sciences', href: '/preview/industries/life-sciences' },
          { label: 'Manufacturing', href: '/preview/industries/manufacturing' },
          {
            label: 'Professional Services',
            href: '/preview/industries/professional-services',
          },
          { label: 'Public Sector', href: '/preview/industries/public-sector' },
        ],
      },
      {
        id: 'industries-c',
        title: 'Additional',
        description: 'Retail, technology, and more.',
        links: [
          { label: 'Retail', href: '/preview/industries/retail' },
          { label: 'Technology', href: '/preview/industries/technology' },
          { label: 'Media', href: '/preview/industries/media' },
          { label: 'Nonprofit', href: '/preview/industries/nonprofit' },
          {
            label: 'Travel & Hospitality',
            href: '/preview/industries/travel',
          },
          { label: 'All industries', href: '/preview/industries' },
        ],
      },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    type: 'dropdown',
    links: [
      { label: 'Customer Stories', href: '/preview/customers' },
      { label: 'Salesforce on Salesforce', href: '/preview/customers' },
      { label: 'Trailblazer Stories', href: '/preview/customers' },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    type: 'dropdown',
    links: [
      {
        label: 'Dreamforce',
        href: 'https://www.salesforce.com/dreamforce/',
        external: true,
      },
      { label: 'TDX', href: '/preview/events' },
      { label: 'Connections', href: '/preview/events' },
      {
        label: 'Salesforce+',
        href: 'https://www.salesforce.com/plus/',
        external: true,
      },
      { label: 'More events', href: '/preview/events' },
    ],
  },
  {
    id: 'learning',
    label: 'Learning',
    type: 'dropdown',
    links: [
      {
        label: 'Trailhead',
        href: 'https://trailhead.salesforce.com/',
        external: true,
      },
      { label: 'Resources', href: '/preview/learning' },
      { label: 'Blogs', href: '/preview/learning' },
      { label: 'Try Salesforce for Free', href: '/preview/pricing' },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    type: 'dropdown',
    links: [
      {
        label: 'Help & Documentation',
        href: 'https://help.salesforce.com/',
        external: true,
      },
      { label: 'Communities', href: '/preview/support' },
      { label: 'Services & Plans', href: '/preview/support' },
      {
        label: 'Trust',
        href: 'https://trust.salesforce.com/',
        external: true,
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    type: 'dropdown',
    links: [
      { label: 'About Salesforce', href: '/preview/company' },
      { label: 'Our Values', href: '/preview/company' },
      {
        label: 'Careers',
        href: 'https://careers.salesforce.com/',
        external: true,
      },
      { label: 'News', href: '/preview/company' },
      { label: 'Legal', href: '/preview/company' },
    ],
  },
];

export const headerUtility = {
  contact: { label: 'Contact Us', href: '/preview/contact' },
  region: { label: 'Change Region', href: '/preview/region' },
  login: {
    label: 'Login',
    href: 'https://login.salesforce.com/',
    external: true,
  },
  cta: { label: 'Start for free', href: '/preview/pricing' },
};

/* Footer link data lives in `src/data/footer.js` (Phase 4K). */
