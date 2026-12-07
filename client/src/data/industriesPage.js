/**
 * Salesforce Industries overview page data.
 * Extracted verbatim from live https://www.salesforce.com/in/industries/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const asset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

const icon = (name) => asset(`2024/06/${name}`);

export const industriesSubnav = {
  brand: 'Industries',
  brandHref: '/industries',
  logo: 'https://a.sfdcstatic.com/shared/images/salesforce-no-type-logo.svg',
  subverticalColumns: [
    [
      { label: 'Automotive', href: '/industries/automotive' },
      { label: 'Communications', href: '/industries/communications' },
      { label: 'Construction & Real Estate', href: '/industries/construction' },
      { label: 'Consumer Goods', href: '/industries/consumer-goods' },
      { label: 'Education', href: '/industries/education' },
    ],
    [
      { label: 'Energy & Utilities', href: '/industries/energy' },
      { label: 'Financial Services', href: '/industries/financial-services' },
      { label: 'Healthcare & Life Sciences', href: '/industries/healthcare' },
      { label: 'Manufacturing', href: '/industries/manufacturing' },
      { label: 'Media', href: '/industries/media' },
    ],
    [
      { label: 'Nonprofit', href: '/industries/nonprofit' },
      { label: 'Professional Services', href: '/industries/professional-services' },
      { label: 'Public Sector', href: '/industries/public-sector' },
      { label: 'Retail', href: '/industries/retail' },
      { label: 'Technology', href: '/industries/technology' },
      { label: 'Travel, Transportation, & Hospitality', href: '/industries/travel' },
    ],
  ],
  solutionColumns: [
    {
      eyebrow: 'Embedded AI Use Cases',
      items: [
        {
          label: 'Agentforce for Industries Overview',
          description:
            'Build and deploy domain-specific agents using 100+ pre-built industry specific actions.',
          href: '/products/agentforce/use-cases',
        },
      ],
    },
    {
      eyebrow: 'Other Use Cases',
      items: [
        {
          label: 'Data 360 Use Cases',
          description: 'Connect and unify enterprise data to ground every industry workflow.',
          href: '/products/data',
        },
      ],
    },
  ],
  ctaLabel: 'Contact us',
  ctaHref: '#contact-us',
};

export const industriesHero = {
  icon: asset('2024/07/Industries-1.png?w=110'),
  iconAlt: 'Salesforce Industries',
  title: 'Become a leading customer company in your industry.',
  description:
    'Our solutions are created with industry experts to help you to modernise your business, save time, lower costs and come together around your customers.',
};

/** Exact 16-tile grid shown on live https://www.salesforce.com/in/industries/ (2 rows × 8 cols on desktop) */
export const industriesOverviewGrid = [
  { id: 'automotive', name: 'Automotive', icon: icon('icon-ind-automotive.svg'), href: '/industries/automotive' },
  { id: 'communications', name: 'Communications', icon: icon('icon-ind-communications.svg'), href: '/industries/communications' },
  { id: 'consumer-goods', name: 'Consumer Goods', icon: icon('icon-ind-consumer-goods.svg'), href: '/industries/consumer-goods' },
  { id: 'education', name: 'Education', icon: icon('icon-ind-education.svg'), href: '/industries/education' },
  { id: 'energy', name: 'Energy & Utilities', icon: icon('icon-ind-energy.svg'), href: '/industries/energy' },
  { id: 'construction', name: 'Construction & Real Estate', icon: icon('icon-ind-eng.svg'), href: '/industries/construction' },
  { id: 'financial-services', name: 'Financial Services', icon: icon('icon-ind-fin-services.svg'), href: '/industries/financial-services' },
  { id: 'healthcare', name: 'Healthcare & Life Sciences', icon: icon('icon-ind-healthcare.svg'), href: '/industries/healthcare' },
  { id: 'manufacturing', name: 'Manufacturing', icon: icon('icon-ind-manufacturing.svg'), href: '/industries/manufacturing' },
  { id: 'media', name: 'Media', icon: icon('icon-ind-media.svg'), href: '/industries/media' },
  { id: 'nonprofit', name: 'Nonprofit', icon: icon('icon-ind-nonprofit.svg'), href: '/industries/nonprofit' },
  { id: 'professional-services', name: 'Professional Services', icon: icon('icon-ind-pro-services.svg'), href: '/industries/professional-services' },
  { id: 'public-sector', name: 'Public Sector', icon: icon('icon-ind-public-sector.svg'), href: '/industries/public-sector' },
  { id: 'retail', name: 'Retail', icon: icon('icon-ind-retail.svg'), href: '/industries/retail' },
  { id: 'technology', name: 'Technology', icon: icon('icon-ind-tech.svg'), href: '/industries/technology' },
  { id: 'travel', name: 'Travel, Transportation, & Hospitality', icon: icon('icon-ind-travel.svg'), href: '/industries/travel' },
];

/** All 17 individual industry routes (used by IndustryTopic subnav) */
export const industries = [
  ...industriesOverviewGrid.slice(0, 7),
  { id: 'healthcare', name: 'Healthcare', icon: icon('icon-ind-healthcare.svg'), href: '/industries/healthcare' },
  { id: 'life-sciences', name: 'Life Sciences', icon: asset('2024/10/icon-ind-life-science.svg'), href: '/industries/life-sciences' },
  ...industriesOverviewGrid.slice(8),
];

export const industriesContact = {
  heading: 'Contact us.',
  subheadingPrefix: 'Questions? Call us at ',
  phoneDisplay: '1800-420-7332',
  phoneHref: 'tel:18004207332',
  privacyPrefix: 'We value your privacy. To learn more, visit our ',
  privacyLabel: 'Privacy Statement',
  privacyHref: 'https://www.salesforce.com/company/legal/privacy/',
  submitLabel: 'Submit',
  confirmationHeading: 'Your request has been sent.',
  confirmationBody: 'One of our team members will reach out to you shortly.',
};

export const industriesCustomerStories = {
  heading: 'Any industry, any size, every advantage.',
  body: 'Whatever size your business, we have specialised solutions to support the capabilities your business needs most to thrive and grow as you wow your customers. Take a closer look at how businesses from every industry are driving success with Customer 360.',
  ctaLabel: 'See all stories',
  ctaHref: '/customer-stories',
  backdropImage: asset(
    '2025/04/Agentforce-for-Industries-Explainer-Page-Next-Steps-Background-Template-Large-Breakpoint-3.png?resize=2048,640',
  ),
  logos: [
    {
      name: 'PenFed',
      image: asset('2024/03/penfed-credit-logo.png?w=1024'),
      imageAlt: 'PenFed logo',
    },
    {
      name: 'Saks',
      image: asset('2025/04/Saks_logo.png'),
      imageAlt: 'Saks logo',
    },
    {
      name: 'PepsiCo',
      image: asset('2024/05/PepsiCo_logo.svg_.png?w=1024'),
      imageAlt: 'PepsiCo logo',
    },
    {
      name: 'Unity Environmental University',
      image: asset('2025/01/Unity-Logo.png'),
      imageAlt: 'Unity Environmental University logo',
    },
    {
      name: 'Precina',
      image: asset('2024/12/Precina@3x.png'),
      imageAlt: 'Precina logo',
    },
  ],
};
