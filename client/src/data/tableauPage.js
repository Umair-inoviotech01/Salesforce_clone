const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const tableauAnnouncement = {
  body: 'Now on demand: Meet Tableau Studio, analytics built for the agentic era.',
  label: 'Watch the replay',
  href: 'https://www.linkedin.com/events/7518075837125058561/',
};

export const tableauHero = {
  eyebrow: 'Tableau',
  title: 'Tableau',
  body: "Do more with your data with scalable insights from Tableau, the world's leading AI-powered analytics platform. Tableau makes it easy to see, understand, and act on data wherever you work.",
  primary: { label: 'Try for free', href: 'https://www.tableau.com/products/trial?nc=701ed00000Ltv4nAAB' },
  secondary: { label: 'Learn more', href: 'https://www.tableau.com/products/tableau/' },
  desktopBackground: cdn('2023/11/01-category-analytics-bkg-1.png'),
  mobileBackground: cdn('2023/11/01-category-analytics-bkg-mobile-1.png'),
};

export const tableauProof = {
  title: 'Data-driven teams increase business user productivity by 32% with Tableau.',
  source: 'Source: 2024 Salesforce Success Metrics Tableau Highlights. Data is aggregated from 706 customers across 9 countries.',
  logos: [
    { id: 'rbc', name: 'RBC Wealth Management', src: cdn('2023/11/rbc.png'), href: 'https://www.tableau.com/solutions/customer/rbc-wealth-management-personalizes-transforms-client-experience-crm-analytics' },
    { id: 'ni', name: 'NI', src: cdn('2023/11/ni-1.png'), href: 'https://www.salesforce.com/resources/' },
    { id: 'jlp', name: 'John Lewis Partnership', src: cdn('2023/11/jlp.png'), href: 'https://www.salesforce.com/resources/' },
    { id: 'riley', name: 'Riley Children’s Foundation', src: cdn('2023/11/rcf-logo.png'), href: 'https://www.salesforce.com/resources/' },
  ],
};

export const tableauGroups = [
  {
    id: 'explore',
    title: 'Turn data into value with an end-to-end analytics experience.',
    cards: [
      { id: 'data-exploration', title: 'Data exploration', body: 'Answer questions with advanced visual analytics and natural language processing.', image: cdn('2023/11/products-features-data-exploration-1.jpg') },
      { id: 'visualization', title: 'Data visualization', body: 'Organize and present information intuitively to reveal trends, outliers, and patterns.', image: cdn('2023/11/products-features-data-visualization-1.jpg') },
      { id: 'prep', title: 'Tableau Prep', body: 'Clean and combine data visually with drag-and-drop transformations—no coding required.', image: cdn('2023/11/products-features-data-prep-1.jpg') },
    ],
  },
  {
    id: 'productivity',
    title: 'Boost productivity with easy-to-use analytics.',
    cards: [
      { id: 'drag-drop', title: 'Drag and drop analytics', body: 'Create, engage with, and interact with data using intuitive visualizations.', image: cdn('2023/11/products-features-drag-drop-analytics-1.png') },
      { id: 'einstein', title: 'Ask Einstein', body: 'Use natural language to complete analytics tasks and automate repetitive work.', image: cdn('2023/11/products-features-einstein-copilot-1.jpg') },
      { id: 'accelerators', title: 'Tableau Accelerators', body: 'Start from 100+ pre-built dashboards tailored to industries, departments, and applications.', image: cdn('2023/11/products-features-tableau-accelerators-1.jpg') },
    ],
  },
  {
    id: 'agility',
    title: 'Maximize data agility with an open, extensible platform.',
    cards: [
      { id: 'deployment', title: 'Flexible deployment', body: 'Fit analytics into existing infrastructure in the cloud, on premises, or in CRM.', image: cdn('2023/11/products-features-flexible-deployment-2.jpg') },
      { id: 'governance', title: 'Security and governance', body: 'Integrate, share, and govern data securely while protecting actionable insights.', image: cdn('2023/11/products-features-security-and-governance-2.jpg') },
      { id: 'modeling', title: 'Data modeling', body: 'Enrich analytics with business context and meaning to find relevant data faster.', image: cdn('2023/11/products-features-data-modeling-2.jpg') },
    ],
  },
];

export const tableauRelated = [
  { id: 'pulse', title: 'Tableau Pulse', body: 'Get personalized digests in the flow of work with metrics and insights.', href: 'https://www.salesforce.com/analytics/tableau/pulse/', label: 'Learn more' },
  { id: 'data-management', title: 'Tableau Data Management', body: 'Build trust with governance, security, and data preparation.', href: 'https://www.tableau.com/products/data-management/', label: 'Learn more' },
  { id: 'embedded', title: 'Embedded Analytics', body: 'Integrate Tableau analytics directly into CRM and third-party applications.', href: 'https://www.tableau.com/products/embedded-analytics/', label: 'Learn more' },
  { id: 'data360', title: 'Data 360', body: 'Unify customer data and act on real-time insights enhanced with AI and automation.', href: '/products/data', label: 'Learn more' },
];

export const tableauCurrencies = [
  { id: 'USD', symbol: '$', suffix: 'USD/User/Month' },
  { id: 'EUR', symbol: '€', suffix: 'EUR/User/Month' },
  { id: 'AUD', symbol: 'AU$', suffix: 'AUD/User/Month' },
  { id: 'JPY', symbol: '¥', suffix: 'JPY/User/Month' },
  { id: 'SEK', symbol: 'kr', suffix: 'SEK/User/Month' },
  { id: 'GBP', symbol: '£', suffix: 'GBP/User/Month' },
];

export const tableauPricing = [
  { id: 'creator', name: 'Tableau Creator', body: 'Discover insights with a suite of products for an end-to-end analytics workflow.', prices: { USD: '75', EUR: '75', AUD: '105', JPY: '9,000', SEK: '750', GBP: '60' }, features: ['Curate and share data sources', 'Create and modify data flows', 'Govern data securely'] },
  { id: 'explorer', name: 'Tableau Explorer', body: 'Explore trusted data and answer questions faster with full self-service analytics.', prices: { USD: '42', EUR: '42', AUD: '59', JPY: '5,040', SEK: '420', GBP: '34' }, features: ['Manage users and permissions', 'Create and share custom views', 'Create subscriptions'] },
  { id: 'viewer', name: 'Tableau Viewer', body: 'View and interact with dashboards in a secure, easy-to-use platform.', prices: { USD: '15', EUR: '15', AUD: '21', JPY: '1,800', SEK: '150', GBP: '12' }, features: ['Interact with visualizations', 'Receive data-driven alerts', 'Download visualizations'] },
];

export const tableauStory = {
  quote: 'Tableau is ultimately a platform for change. It’s what enables ideas to be created from anywhere.',
  name: 'Libby Hickey',
  role: 'Tableau Product Manager, John Lewis Partnership',
  image: cdn('2023/11/libby-hickey.png'),
  href: 'https://www.salesforce.com/resources/',
};

export const tableauCommunity = {
  title: 'Join the Tableau Community.',
  body: 'Build data visualization skills and connect with people who support your data and analytics journey.',
  href: 'https://www.tableau.com/community/',
  image: cdn('2023/11/tableau-community-720x720-r1-1.jpg'),
};

export const tableauResources = [
  { id: 'release', eyebrow: 'Product Release', title: 'Check out the latest innovations.', href: 'https://www.salesforce.com/products/innovation/spring-25-release/', image: cdn('2025/04/spring-25-analytics.png') },
  { id: 'blueprint', eyebrow: 'Trailhead Blueprint Assessment', title: 'Get the step-by-step guide to become a data-driven organization.', href: 'https://www.tableau.com/blueprint-assessment/', image: cdn('2023/11/blueprint-assessment.png') },
  { id: 'gartner', eyebrow: 'Gartner MQ 2024', title: 'Learn why Tableau is a 12-time Leader.', href: 'https://www.tableau.com/asset/gartner-magic-quadrant-2024/', image: cdn('2024/06/UpdatedMQProductPageImage.png') },
  { id: 'report', eyebrow: 'State of Data and Analytics', title: 'See why improving data quality is a top priority for leaders.', href: 'https://www.salesforce.com/analytics/resources/state-of-data-analytics/', image: cdn('2023/11/card-resources-state-of-data-and-analytics.png') },
];

export const tableauFaq = [
  { id: 'what', question: 'What is Tableau?', answer: 'Tableau is the leading analytics and business intelligence platform that enables everyone in an organization to make better, faster business decisions.' },
  { id: 'capabilities', question: 'What capabilities does Tableau offer?', answer: 'Tableau provides market-leading data visualization and an end-to-end platform spanning data preparation, exploration, modeling, governance, collaboration, and analytics.' },
  { id: 'salesforce', question: 'How does Tableau work with Salesforce?', answer: 'Tableau can take data from almost any system, including Salesforce, and provide quick, actionable insights across cloud or on-premises environments.' },
  { id: 'support', question: 'What support and learning resources are available?', answer: 'Tableau offers enablement resources, training, expert support, Trailhead learning, and a global community focused on building data culture.' },
  { id: 'trial', question: 'Is there a free Tableau trial?', answer: 'Yes. You can start a Tableau trial at Tableau.com.' },
  { id: 'pricing', question: 'How is Tableau priced?', answer: 'Tableau is subscription-based. Detailed pricing depends on edition and user mix, so contact a sales representative for the latest terms.' },
  { id: 'crm', question: 'What is the difference between Tableau and CRM Analytics?', answer: 'Tableau is an end-to-end platform for broad business intelligence use cases across an organization. CRM Analytics is built for contextual analytics inside Salesforce CRM workflows.' },
];
