const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const analyticsAnnouncement = {
  body: 'Now on demand: Meet Tableau Studio, analytics built for the agentic era.',
  label: 'Watch the replay',
  href: 'https://www.linkedin.com/events/7518075837125058561/',
};

export const analyticsHero = {
  eyebrow: 'Salesforce Analytics',
  title: 'Turn data into action. Make every decision count.',
  body: 'Empower every team across sales, service, and marketing, and every industry with agentic analytics to take action at the point of insights — right in the flow of work.',
  primary: {
    label: 'Watch demo',
    href: 'https://www.salesforce.com/analytics/demos/tableau-next-overview/',
  },
  secondary: {
    label: 'Learn more',
    href: 'https://www.salesforce.com/analytics/tableau-next/',
  },
  background: cdn('2026/08/marquee-platform-background-2-2.jpg'),
  backgroundMobile: cdn('2026/01/Mobile-Hero-BG.png'),
  video: {
    src: 'https://play.vidyard.com/LNe4xbpUvdsq14hZm59mc2.jpg',
    alt: 'Tableau explainer video',
  },
};

export const analyticsIntro = {
  title: 'Accelerate data to insights to action with Tableau and CRM Analytics.',
};

export const analyticsCategoriesBackground =
  cdn('2026/08/Background-Area-1.png');

export const analyticsCategories = [
  {
    id: 'quality',
    title: 'Deliver high-quality data more efficiently.',
    cards: [
      {
        id: 'unified-data',
        title: 'Unified Data',
        body: 'Make confident, data-driven decisions. With Tableau, humans and agents can act on trusted data powered by Data 360, which unifies data through a zero-copy architecture.',
        href: 'https://www.tableau.com/products/tableau-next/data-360-demo',
        label: 'Learn more',
      },
      {
        id: 'trusted-context',
        title: 'Trusted Context',
        body: 'Get accurate, context-aware insights with AI-powered semantics that unify business definitions.',
        href: 'https://www.salesforce.com/analytics/tableau-semantics/',
        label: 'Learn more',
      },
    ],
  },
  {
    id: 'insights',
    title: 'Explore insights and anticipate needs faster.',
    cards: [
      {
        id: 'conversational',
        title: 'Conversational Analytics',
        body: 'Ask questions in natural language and get clear answers. Explore summary insights and best-in-class visualizations together, so you can easily see, understand, and act quicker.',
        href: 'https://www.salesforce.com/analytics/tableau-next/#insights',
        label: 'Learn more',
      },
      {
        id: 'monitoring',
        title: 'Data Monitoring',
        body: 'Proactively monitor business performance metrics with agents keeping you informed of trends and anomalies.',
        href: 'https://www.salesforce.com/analytics/tableau-next/#insights',
        label: 'Learn more',
      },
      {
        id: 'native',
        title: 'Native Analytics',
        body: 'Explore contextual insights and intelligent predictions directly in Salesforce CRM with purpose-built analytics from CRM Analytics.',
        href: 'https://www.salesforce.com/analytics/crm/',
        label: 'Learn more',
      },
    ],
  },
  {
    id: 'action',
    title: 'Fuel growth with intelligent actions.',
    cards: [
      {
        id: 'slack',
        title: 'Tableau in Slack',
        body: 'Share live metrics and visualizations, ask questions about your data and get accurate, consistent insights — then take action, right where you work.',
        href: 'https://www.salesforce.com/slack/solutions/tableau/',
        label: 'Learn more',
      },
      {
        id: 'workflows',
        title: 'Automated Workflows',
        body: 'Take action at the point of insight across the Customer 360 with an integrated workflow engine.',
        href: 'https://www.salesforce.com/analytics/tableau-next/#productivity',
        label: 'Learn more',
      },
    ],
  },
];

export const analyticsOutcomes = {
  icon: cdn('2024/06/icon-tableau.svg'),
  title: 'Trusted insights that accelerate business outcomes.',
  source: 'Source: FY26 Salesforce Success Metrics Tableau Highlights. Data is aggregated from 706 customers across nine countries.',
  stats: [
    {
      id: 'teams',
      value: '37',
      suffix: '%',
      caption: 'increase in teams analyzing data',
      image: cdn('2026/01/Stat_bottom_1.png'),
    },
    {
      id: 'delivery',
      value: '39',
      suffix: '%',
      caption: 'faster delivery of business-driving reports/analytics',
      image: cdn('2026/01/Stat_bottom_2.png'),
    },
    {
      id: 'time',
      value: '33',
      suffix: '%',
      caption: 'decrease in time required to analyze information',
      image: cdn('2026/01/Stat_bottom_3.png'),
    },
  ],
};

export const analyticsAnalyst = {
  title: '14 years strong — Tableau is a Leader in the Gartner® Magic Quadrant™ for Analytics and Business Intelligence Platforms.',
  label: 'Read the report',
  href: 'https://www.tableau.com/asset/gartner-magic-quadrant',
  image: {
    src: cdn('2026/01/Gartner.png'),
    alt: 'Tableau dashboard displayed on a screen paired with Gartner logo',
  },
};

export const analyticsStory = {
  quote:
    'Tableau Next has simplified tracking our key metrics, customer satisfaction and how effectively our internal teams are servicing customers. Having a unified view of all our agents is wildly impactful.',
  name: 'Joshua Stern',
  role: 'Director GTM Systems, Engine',
  label: 'Read the story',
  href: 'https://www.tableau.com/solutions/customer/engine-turns-data-insights-better-customer-experiences-tableau-next',
  image: cdn('2026/01/Quote_d02dea.png'),
};

export const analyticsReport = {
  title: 'Stay ahead of the curve with the State of Data and Analytics Report.',
  body: 'Find out how global executives are managing and activating their data and analytics for the Agentic Enterprise.',
  label: 'Get the report',
  href: 'https://www.salesforce.com/analytics/resources/state-of-data-analytics/',
  image: cdn('2026/01/soda.png'),
};

export const analyticsTrailhead = {
  title: 'Learn new skills with free, guided learning on Trailhead.',
  modules: [
    {
      id: 'learn-about-tableau',
      title: 'Learn About Tableau',
      href: 'https://trailhead.salesforce.com/content/learn/modules/learn-about-tableau',
    },
    {
      id: 'wave-analytics-basics',
      title: 'CRM Analytics Basics',
      href: 'https://trailhead.salesforce.com/content/learn/modules/wave_analytics_basics',
    },
    {
      id: 'data-fundamentals',
      title: 'Data Fundamentals for AI',
      href: 'https://trailhead.salesforce.com/content/learn/modules/data-fundamentals-for-ai',
    },
  ],
};

export const analyticsResources = [
  {
    id: 'release',
    eyebrow: 'Product Release',
    title: 'Get details on all the new features in Tableau.',
    label: 'See the latest release',
    href: 'https://www.tableau.com/products/new-features',
    image: cdn('2023/11/card-resources-drive-data-transformation.jpg'),
    alt: "Spring '25 Release",
  },
  {
    id: 'blog',
    eyebrow: 'Blog',
    title: 'The Agentic Enterprise Starts With What You Already Have',
    label: 'Read the article',
    href: 'https://www.salesforce.com/blog/agentic-enterprise-starts-with-what-you-already-have/',
    image: cdn('2026/01/Agentic-Enterprise.webp'),
    alt: 'The agentic enterprise',
  },
  {
    id: 'forrester',
    eyebrow: 'Report',
    title: 'The Forrester Wave™: Business Intelligence Platforms, Q2 2025, Tableau a Leader',
    label: 'Get the report',
    href: 'https://www.tableau.com/learn/whitepapers/forrester-wave-business-intelligence-report/',
    image: cdn('2023/11/card-resources-forrester-wave.jpg'),
    alt: 'Forrester Wave report cover',
  },
  {
    id: 'webinar',
    eyebrow: 'Webinar',
    title: 'Unlock Insights Across Salesforce with Purpose-Built Analytics Powered by Tableau Next',
    label: 'Watch now',
    href: 'https://www.salesforce.com/events/webinars/unlock-insights-with-tableau/',
    image: cdn('2026/01/UnlockInsights.webp'),
    alt: 'Tableau Next insights webinar',
  },
];

export const analyticsResourcesMore = {
  label: 'See all resources',
  href: 'https://www.tableau.com/resources',
};

export const analyticsCto = {
  title: 'Achieve your AI and data goals with Salesforce CTOs.',
  body: 'Trusted advisors with unmatched Salesforce experience and expertise, by your side.',
  label: 'Learn more',
  href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/fact-sheets/salesforce-ctos.pdf',
  image: {
    src: cdn('2023/04/success-ecosystem-min.png'),
    alt: 'Smiling woman on a laptop chatting with a support agent wearing a headset, with an illustrated butterfly and plants.',
  },
};

export const analyticsNext = {
  title: "Take the next step with the world's leading analytics platform.",
  background: cdn('2026/08/Background-Area-1_ac69cb.png'),
  paths: [
    {
      id: 'tableau-trial',
      title: 'Start your Tableau trial.',
      body: 'Try Tableau for free—a fully-hosted enterprise solution for deep data exploration.',
      label: 'Try for free',
      href: 'https://www.tableau.com/products/trial',
      icon: cdn('2024/08/screen.svg'),
    },
    {
      id: 'crm-trial',
      title: 'Start your CRM Analytics trial.',
      body: 'Try CRM Analytics for free to get actionable insights within your existing Salesforce workflows.',
      label: 'Try for free',
      href: 'https://www.salesforce.com/form/signup/freetrial-crm-analytics/',
      icon: cdn('2024/08/screen.svg'),
    },
    {
      id: 'expert',
      title: 'Talk to an expert.',
      body: 'Tell us a bit more so the right person can reach out faster.',
      label: 'Contact us',
      href: 'https://www.salesforce.com/form/contact/analytics_contactme/',
      icon: cdn('2024/08/call.svg'),
    },
  ],
};

export const analyticsFaq = [
  {
    id: 'portfolio',
    question: 'What do you mean by Salesforce analytics from Tableau?',
    answer:
      'Salesforce analytics refers to a portfolio of analytics products delivered primarily through the Tableau brand, including Tableau, CRM Analytics, Embedded Analytics, Tableau Pulse, Data 360 for Tableau, and an ever-expanding lineup of visual analytics tools.',
  },
  {
    id: 'what',
    question: 'What is Tableau?',
    answer:
      'Tableau is the leading analytics and business intelligence (BI) platform from Salesforce that enables everyone to make better, faster business decisions. A powerful visual-analytics platform, Tableau transforms how individuals and organizations use data and insights to solve problems.',
  },
  {
    id: 'help',
    question: 'How can Tableau help me?',
    answer:
      'Tableau can take data from almost any system — including your Salesforce CRM instance — and provide quick, actionable insights. With the flexibility to deploy on-prem or in the cloud and scale across your organization, Tableau enables everyone to make data-driven decisions and better serve customers. And with the integrations of AI, Tableau Accelerators, and Customer 360, you can get started fast and stay in the flow of work.',
  },
  {
    id: 'difference',
    question: 'What is the difference between Tableau and CRM Analytics?',
    answer:
      'CRM Analytics and Tableau are complementary products from Salesforce. Select the right product for your organization by determining where your users need to see their insights.\n\nTableau is an end-to-end analytics platform for a broad range of enterprise use cases. If you need a business intelligence solution that provides actionable analytics across all of your business functions and operations, try Tableau.\n\nCRM Analytics is ideal for teams who need analytics and insights deeply integrated into their Salesforce CRM. If you want to augment any Salesforce Cloud with native, actionable insights in your CRM workflow, try CRM Analytics.',
  },
];
