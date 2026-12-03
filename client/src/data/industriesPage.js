const asset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const industriesHero = {
  eyebrow: 'Salesforce for Industries',
  title: 'Industry expertise for a more connected enterprise',
  description:
    'Explore purpose-built solutions that bring people, data, applications, and AI together for the needs of your industry.',
  image: asset(
    '2026/08/industries_category_marquee_background_desktop.webp?w=1024',
  ),
  imageAlt: 'Salesforce for Industries visual',
  icon: asset('2024/06/icon-industries.svg?w=256'),
};

export const industries = [
  {
    id: 'automotive',
    name: 'Automotive',
    mark: 'AU',
    description:
      'Connect driver, vehicle, dealer, and finance experiences across the automotive lifecycle.',
    href: '/industries/automotive',
    external: false,
  },
  {
    id: 'communications',
    name: 'Communications',
    mark: 'CO',
    description:
      'Explore solutions for connected customer, sales, and service journeys.',
    href: 'https://www.salesforce.com/communications/',
    external: true,
  },
  {
    id: 'construction-real-estate',
    name: 'Construction and Real Estate',
    mark: 'CR',
    description:
      'Explore Salesforce solutions for construction and real estate organizations.',
    href: 'https://www.salesforce.com/engineering-construction-real-estate/',
    external: true,
  },
  {
    id: 'consumer-goods',
    name: 'Consumer Goods',
    mark: 'CG',
    description:
      'Connect brands, retailers, distributors, and consumer experiences.',
    href: 'https://www.salesforce.com/consumer-goods/',
    external: true,
  },
  {
    id: 'education',
    name: 'Education',
    mark: 'ED',
    description:
      'Support connected experiences across the learner and institution journey.',
    href: 'https://www.salesforce.com/education/',
    external: true,
  },
  {
    id: 'energy-utilities',
    name: 'Energy and Utilities',
    mark: 'EN',
    description:
      'Explore solutions for energy and utility customer and operational needs.',
    href: 'https://www.salesforce.com/energy-utilities/',
    external: true,
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    mark: 'FS',
    description:
      'Connect financial organizations with the customers and communities they serve.',
    href: 'https://www.salesforce.com/financial-services/',
    external: true,
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    mark: 'HC',
    description:
      'Explore connected experiences for healthcare organizations and their communities.',
    href: 'https://www.salesforce.com/healthcare/',
    external: true,
  },
  {
    id: 'life-sciences',
    name: 'Life Sciences',
    mark: 'LS',
    description:
      'Explore Salesforce solutions for life sciences organizations.',
    href: 'https://www.salesforce.com/life-sciences/',
    external: true,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    mark: 'MA',
    description:
      'Connect customers, partners, and manufacturing operations.',
    href: 'https://www.salesforce.com/manufacturing/',
    external: true,
  },
  {
    id: 'media',
    name: 'Media',
    mark: 'ME',
    description:
      'Explore solutions for media, advertising, subscriptions, and audiences.',
    href: 'https://www.salesforce.com/media/',
    external: true,
  },
  {
    id: 'nonprofit',
    name: 'Nonprofit',
    mark: 'NP',
    description:
      'Support nonprofit relationships, fundraising, and program work.',
    href: 'https://www.salesforce.com/nonprofit/',
    external: true,
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    mark: 'PS',
    description:
      'Explore connected client relationships and service delivery solutions.',
    href: 'https://www.salesforce.com/professional-services/',
    external: true,
  },
  {
    id: 'public-sector',
    name: 'Public Sector',
    mark: 'PU',
    description:
      'Explore Salesforce solutions for public agencies and the people they serve.',
    href: 'https://www.salesforce.com/government/',
    external: true,
  },
  {
    id: 'retail',
    name: 'Retail',
    mark: 'RE',
    description:
      'Connect shopping, commerce, and service experiences across channels.',
    href: 'https://www.salesforce.com/retail/',
    external: true,
  },
  {
    id: 'technology',
    name: 'Technology',
    mark: 'TE',
    description:
      'Explore solutions for technology customers, partners, and growth.',
    href: 'https://www.salesforce.com/high-tech/',
    external: true,
  },
  {
    id: 'travel-transportation-hospitality',
    name: 'Travel, Transportation, and Hospitality',
    mark: 'TT',
    description:
      'Explore connected journeys across travel, transportation, and hospitality.',
    href: 'https://www.salesforce.com/travel-hospitality-transportation/',
    external: true,
  },
];

export const industryArchitecture = [
  {
    id: 'data',
    title: 'Trusted industry data',
    body:
      'Bring business data and industry context together to inform customer and employee experiences.',
    image: asset('2026/07/data_b_1440x810_55d0b5.webp'),
    imageAlt: 'Abstract Salesforce data and context illustration',
    href: '/products/data',
    linkLabel: 'Explore Data 360',
  },
  {
    id: 'applications',
    title: 'Purpose-built applications',
    body:
      'Use connected applications and workflows to support the way teams work.',
    image: asset('2026/07/industries_a_1440x810_1b70f4.webp'),
    imageAlt: 'Abstract Salesforce industry applications illustration',
    href: '/products',
    linkLabel: 'Explore Salesforce products',
  },
  {
    id: 'agents',
    title: 'AI grounded in industry context',
    body:
      'Connect AI experiences with relevant business data and workflows.',
    image: asset('2026/07/agentforce_b_1440x810_b273bf.webp'),
    imageAlt: 'Salesforce Agentforce illustration',
    href: '/products/agentforce',
    linkLabel: 'Explore Agentforce',
  },
  {
    id: 'insights',
    title: 'Insights for decisions',
    body:
      'Use analytics to understand performance and inform business decisions.',
    image: asset('2026/07/tableau_b_1440x810_669305.webp'),
    imageAlt: 'Salesforce Tableau illustration',
    href: '/products/analytics',
    linkLabel: 'Explore Tableau',
  },
  {
    id: 'engagement',
    title: 'Connected engagement',
    body:
      'Bring teams and customer interactions together across channels.',
    image: asset('2026/07/slack_b_1440x810_bd7edf.webp'),
    imageAlt: 'Salesforce Slack illustration',
    href: '/products/slack',
    linkLabel: 'Explore Slack',
  },
];

export const industryCustomers = [
  {
    name: 'PenFed',
    image: asset('2024/03/penfed-credit-logo.png?w=1024'),
    imageAlt: 'PenFed logo',
  },
  {
    name: 'MIMIT Healthcare',
    image: asset('2026/09/MIMIT-Health-cutout-logo-800x280-1.png?w=800'),
    imageAlt: 'MIMIT Healthcare logo',
  },
  {
    name: 'Unity Environmental University',
    image: asset('2025/01/Unity-Logo.png'),
    imageAlt: 'Unity Environmental University logo',
  },
  {
    name: 'One.nz',
    image: asset('2025/11/logo-wall-onenz.png'),
    imageAlt: 'One.nz logo',
  },
  {
    name: 'PepsiCo',
    image: asset('2024/05/PepsiCo_logo.svg_.png?w=1024'),
    imageAlt: 'PepsiCo logo',
  },
];

export const industryAssessment = {
  title: 'Explore your next step with AI',
  body:
    'Use the Salesforce AI readiness assessment to explore recommendations for your organization.',
  href: 'https://www.ai-readiness-assessment.com/',
  label: 'Take the assessment',
};
