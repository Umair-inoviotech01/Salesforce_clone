const asset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const automotiveHero = {
  eyebrow: 'Salesforce for Automotive',
  title: 'Trusted by 12 of the 15 top global automotive OEMs',
  description:
    'Accelerate customer loyalty and increase margin by unifying driver, vehicle, dealer, and captive-finance data into a single customer system with the #1 Agentic CRM for Automotive.',
  background: asset('2026/08/industries_category_marquee_background_desktop.webp'),
  image: asset(
    '2026/09/automotive_category_marquee_2160x1215_with_stat.webp?w=1024',
  ),
  imageAlt:
    'Automotive dealership representative using a tablet with a customer profile in a showroom',
  trialHref:
    'https://www.salesforce.com/automotive/free-trial/automotive-cloud-learning/?d=pb&pr=',
};

export const automotiveMetrics = [
  {
    value: '12 of 15',
    label: 'top global automotive OEMs trust Salesforce',
  },
  {
    value: '14 days',
    label: 'average implementation time',
  },
  {
    value: '33%',
    label: 'faster automation',
  },
  {
    value: '21%',
    label: 'decrease in IT costs',
  },
];

export const automotiveCustomerStories = [
  {
    name: 'Ford',
    image: asset('2024/05/Ford_logo_flat.svg-1.png?w=800'),
    imageAlt: 'Ford logo',
    href: 'https://www.salesforce.com/automotive/ford-reinventing-customer-experience/?d=pb',
  },
  {
    name: 'CarMax',
    image: asset('2024/05/CarMax-Logo-500x281-1-1.png?w=1024'),
    imageAlt: 'CarMax logo',
    href: 'https://www.salesforce.com/automotive/disrupting-automotive-retail-carmax/',
  },
  {
    name: 'Goodyear',
    image: asset('2025/10/goodyear-customer-logo-blue-logogrid.png?w=1024'),
    imageAlt: 'Goodyear logo',
    href: 'https://www.salesforce.com/news/stories/goodyear-agentforce-sales-customer-experience/',
  },
  {
    name: 'Volkswagen Group',
    image: asset('2025/09/volkswagen-logo.svg'),
    imageAlt: 'Volkswagen Group logo',
    href: 'https://www.salesforce.com/customer-stories/volkswagen-group/',
  },
];

export const automotiveCloud = {
  eyebrow: 'Automotive Cloud',
  title: 'Connect driver, vehicle, service, and finance information',
  body:
    'Automotive Cloud is designed for OEMs, dealers, and captive finance teams working across customer and vehicle lifecycles.',
  image: asset('2026/08/automotive_product_marquee_2160x1215.webp?w=1024'),
  imageAlt:
    'Automotive customer profile with driver and vehicle information',
  href: 'https://www.salesforce.com/automotive/cloud/',
  linkLabel: 'Explore Automotive Cloud',
};

export const automotiveChallenges = [
  {
    id: 'data',
    title: 'Disconnected customer and vehicle information',
    body:
      'Bring driver, vehicle, service, lease, and warranty context into the customer experience.',
    solution: 'Explore Data 360',
    href: '/products/data',
    image: asset('2026/07/data_b_1440x810_55d0b5.webp'),
    imageAlt: 'Salesforce data illustration',
  },
  {
    id: 'dealers',
    title: 'Complex relationships across OEMs and dealers',
    body:
      'Connect sales, service, and finance teams with dealer partners and customers.',
    solution: 'Explore Slack',
    href: '/products/slack',
    image: asset('2026/07/slack_b_1440x810_bd7edf.webp'),
    imageAlt: 'Salesforce Slack illustration',
  },
  {
    id: 'service',
    title: 'Service across the vehicle lifecycle',
    body:
      'Support consistent service journeys with connected customer information and workflows.',
    solution: 'Explore Service',
    href: '/products/service',
    image: asset('2026/07/industries_a_1440x810_1b70f4.webp'),
    imageAlt: 'Salesforce industry applications illustration',
  },
  {
    id: 'agents',
    title: 'New digital experiences for drivers',
    body:
      'Apply AI agents to automotive sales, service, and captive finance interactions.',
    solution: 'Explore Agentforce',
    href: '/products/agentforce',
    image: asset('2026/07/agentforce_b_1440x810_b273bf.webp'),
    imageAlt: 'Salesforce Agentforce illustration',
  },
];

export const automotiveCapabilities = [
  {
    id: 'automotive-cloud',
    title: 'Automotive Cloud',
    body:
      'Explore a CRM designed for automotive organizations and vehicle-related customer journeys.',
    href: 'https://www.salesforce.com/automotive/cloud/',
    external: true,
    image: asset('2026/08/automotive_product_marquee_2160x1215.webp?w=1024'),
    imageAlt: 'Automotive Cloud product interface',
  },
  {
    id: 'agentforce',
    title: 'AI agents for automotive work',
    body:
      'Learn how Agentforce can support sales, service, and finance interactions.',
    href: '/products/agentforce',
    image: asset('2026/07/agentforce_b_1440x810_b273bf.webp'),
    imageAlt: 'Salesforce Agentforce illustration',
  },
  {
    id: 'data-360',
    title: 'Data for automotive context',
    body:
      'Connect enterprise data and context for teams, apps, and AI experiences.',
    href: '/products/data',
    image: asset('2026/07/data_b_1440x810_55d0b5.webp'),
    imageAlt: 'Salesforce data illustration',
  },
  {
    id: 'slack',
    title: 'Collaboration in Slack',
    body:
      'Bring employees, dealer teams, and workflows into shared conversations.',
    href: '/products/slack',
    image: asset('2026/07/slack_b_1440x810_bd7edf.webp'),
    imageAlt: 'Salesforce Slack illustration',
  },
  {
    id: 'tableau',
    title: 'Automotive intelligence with Tableau',
    body:
      'Explore analytics for dealer performance, service, and vehicle portfolios.',
    href: '/products/analytics',
    image: asset('2026/07/tableau_b_1440x810_669305.webp'),
    imageAlt: 'Salesforce Tableau illustration',
  },
];

export const automotiveUseCases = [
  {
    id: 'oems',
    title: 'OEMs',
    body:
      'Coordinate customer experiences around drivers, vehicles, and brand interactions.',
    href: 'https://www.salesforce.com/automotive/oem-software/',
  },
  {
    id: 'dealers',
    title: 'Retailers and dealers',
    body:
      'Connect retail, OEM, and captive finance relationships around customer needs.',
    href: 'https://www.salesforce.com/automotive/car-dealership-software/',
  },
  {
    id: 'finance',
    title: 'Captive finance',
    body:
      'Support shopping, leasing, and servicing experiences across the customer relationship.',
    href: 'https://www.salesforce.com/automotive/finance-software/',
  },
  {
    id: 'software-defined-vehicles',
    title: 'Software-defined vehicles',
    body:
      'Explore connected vehicle experiences and subscription opportunities.',
    href: 'https://www.salesforce.com/automotive/connected-car-software/',
  },
];

export const automotiveResources = [
  {
    id: 'service-report',
    eyebrow: 'Report',
    title: 'State of Service: Automotive Edition',
    image: asset(
      '2026/10/MAE-StateOf-Automotive-MainForm-2160x1215-1_4e9829.webp?w=1024',
    ),
    imageAlt: 'Automotive service report cover',
    href: 'https://www.salesforce.com/automotive/resources/state-of-service-automotive-edition/',
    linkLabel: 'Read the report',
  },
  {
    id: 'agentforce-guide',
    eyebrow: 'Guide',
    title: 'Adopting Agentforce for Automotive',
    image: asset(
      '2026/10/Adopting-Agentforce_ogimage-EN_1440x810-1.webp?w=1024',
    ),
    imageAlt: 'Guide about adopting Agentforce for automotive',
    href: 'https://www.salesforce.com/automotive/resources/adopting-agentforce-for-automotive/?d=pb',
    linkLabel: 'Get the guide',
  },
  {
    id: 'connected-vehicle',
    eyebrow: 'Guide',
    title: 'Beyond the Connected Car',
    image: asset(
      '2026/10/MAE-ConnectedVehicle-MainFormImage-2160x1215-1_c2f7e3.webp?w=1024',
    ),
    imageAlt: 'Connected vehicle guide illustration',
    href: 'https://www.salesforce.com/automotive/resources/connected-vehicle-guide/',
    linkLabel: 'Explore the guide',
  },
];
