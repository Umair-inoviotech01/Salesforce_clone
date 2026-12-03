/**
 * Marketing Cloud page content, shortened from the public page
 * https://www.salesforce.com/marketing/ (reviewed December 2026).
 * Unfinished destinations use /preview/*. Official demo links stay external.
 */

export const marketingHero = {
  eyebrow: 'Marketing Cloud',
  title: 'Multiply every marketer with agents that act.',
  body: 'Customers now discover and decide in AI answers, often before they reach your site. Marketing Cloud gives every marketer agents that act: shaping what AI says about your brand, running campaigns that improve themselves, and turning buying signals into revenue.',
  primary: {
    label: 'Watch demo',
    href: 'https://www.salesforce.com/marketing/demos/personalization-mc-next/',
    external: true,
  },
  secondary: {
    label: 'Take a tour',
    href: 'https://www.salesforce.com/marketing/demos/10-click-demo-agentforce-marketing/',
    external: true,
  },
  image: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/marquee-background-1600x500-1.webp',
    alt: 'Marketing Cloud campaign workspace',
  },
};

export const marketingLogos = [
  {
    name: 'Indeed',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/indeed-logogrid-agentforce-marketing-category-320x180-1.webp',
  },
  {
    name: 'Fisher & Paykel',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/fisher-and-paykel-logogrid-agentforce-marketing-category-320x180-1.webp',
  },
  {
    name: 'Formula 1',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/f1-logogrid-agentforce-marketing-category-320x180-1.webp',
  },
];

export const marketingHelp = [
  {
    id: 'context',
    title: 'Context that powers every decision',
    body: 'Know every customer through one real-time profile, and know how your brand shows up in AI discovery. Your team and agents act on both, together.',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/product-feature-blade-1-contentful-Palmata-asset-1-720x720-1.webp',
      alt: 'Customer profile and Agentforce segment creation',
    },
  },
  {
    id: 'content',
    title: 'Content built for humans and agents',
    body: 'Create content once and deliver it everywhere, structured for the people who read it and the AI agents that find and share it.',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/story-blade-conversational-asset-1-720x720-1.webp',
      alt: 'Agents working across analytics, Slack, and Marketing Cloud',
    },
  },
  {
    id: 'campaigns',
    title: 'Campaigns that turn goals into growth',
    body: 'Every campaign improves itself. Campaign Agent creates on-brand, channel-ready content and assembles the right experience for every customer.',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/Assemble-campaigns%402x.png',
      alt: 'Email personalization illustration',
    },
  },
  {
    id: 'conversations',
    title: 'Conversations that scale two-way engagement',
    body: 'Turn every message into a conversation customers can answer. Agents adapt in the moment so each interaction stays personal.',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/n-up-blade-contentful-agentforce-commerce-asset-2-720x720-1.webp',
      alt: 'Two-way email and SMS messages alongside flow orchestration',
    },
  },
];

export const marketingAgent = {
  title: 'Get to know your Campaign Agent',
  body: 'You set the goal and the guardrails. Campaign Agent generates content for every channel, builds each campaign from your brand guidelines, and optimizes as it sends, using customer intent signals.',
  image: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/Personalize-content-1%402x-1.png',
    alt: 'Creative variants that show what Campaign Agent can produce',
  },
  primary: { label: 'Learn more', href: '/preview/products/marketing/campaign-agent' },
  secondary: {
    label: 'See a demo',
    href: 'https://www.salesforce.com/marketing/demos/personalization-mc-next/',
    external: true,
  },
};

export const marketingStats = [
  { id: 'roi', value: '32%', label: 'increase in overall marketing ROI' },
  { id: 'clv', value: '34%', label: 'increase in customer lifetime value' },
  { id: 'engagement', value: '32%', label: 'increase in customer engagement' },
  { id: 'cac', value: '27%', label: 'decrease in cost to acquire new customers' },
];

export const marketingPiper = {
  title: 'Meet Piper, the #1 AI SDR Agent',
  body: 'Marketers have juggled disconnected systems and limited SDR bandwidth to convert inbound buyers. Piper engages and converts inbound buyers across the website and email inbox, 24/7.',
  primary: { label: 'Learn more', href: '/products/agentforce' },
  secondary: {
    label: 'See her in action',
    href: 'https://www.salesforce.com/marketing/demos/10-click-demo-agentforce-marketing/',
    external: true,
  },
};

export const marketingProducts = [
  {
    id: 'next',
    name: 'Marketing Cloud Next',
    body: 'A complete agentic marketing solution for personalizing the right moments and holding two-way conversations across the customer relationship.',
  },
  {
    id: 'b2c',
    name: 'B2C Agentic Marketing Platform',
    body: 'Grow loyalty and revenue with experiences for customers across every channel.',
  },
  {
    id: 'b2b',
    name: 'B2B Agentic Marketing Platform',
    body: 'Grow revenue with AI agents that unify accounts, engage buyers, and align marketing with sales.',
  },
  {
    id: 'cms',
    name: 'Content Management System',
    body: 'Contentful lets you build content once and use it everywhere. Palmata helps improve how AI answers represent your brand.',
  },
  {
    id: 'smb',
    name: 'Small Business Marketing',
    body: 'Autonomous agents help create campaigns, nurture leads, and turn interactions into revenue from one platform.',
  },
  {
    id: 'cdp',
    name: 'Customer Data Platform',
    body: 'Data 360 unifies every customer signal, connects humans and AI agents, and removes messy data pipelines.',
  },
  {
    id: 'personalization',
    name: 'Personalization at Scale',
    body: 'Drive ROI and lifetime value with experiences, content, and conversations that adapt for every customer.',
  },
  {
    id: 'analytics',
    name: 'Marketing Analytics',
    body: 'Connect performance and attribution across channels, see what is working, and keep improving results.',
  },
  {
    id: 'campaign',
    name: 'Campaign Agent',
    body: 'Set the goals and guardrails. Campaign Agent handles content and decides what to send from customer intent.',
  },
  {
    id: 'loyalty',
    name: 'Loyalty Management',
    body: 'Build loyalty programs that create tailored offers, engage customers in real time, and adapt to drive repeat purchases.',
  },
  {
    id: 'conversations',
    name: 'Conversational Experiences',
    body: 'Turn one-way campaigns into two-way conversations. Context carries across the journey.',
  },
  {
    id: 'demand',
    name: 'Agentic Demand Generation',
    body: 'Drive pipeline with agents that prospect target accounts, qualify inbound demand, and nurture buyers.',
  },
  {
    id: 'ads',
    name: 'Digital Advertising',
    body: 'Make every ad dollar work harder. Unified data and AI agents activate audiences across paid channels.',
  },
];

export const marketingStories = [
  {
    id: 'indeed',
    label: 'Indeed',
    title: 'Indeed will speed up hiring with Agentforce’s digital workforce.',
    body: 'Indeed sends over 300 million emails a year, but siloed data made personalization nearly impossible. With Agentforce in Marketing Cloud Next, marketers build segments, write copy, and launch campaigns in seconds.',
    href: '/preview/customers',
    cta: 'Read the story',
  },
  {
    id: 'pacers',
    label: 'Pacers Sports & Entertainment',
    title: 'Pacers Sports & Entertainment reaches new fan heights with Marketing Cloud.',
    body: 'Fan data was scattered across ticketing, loyalty, and marketing platforms. With Marketing Cloud and Data 360, the teams build smarter segments and automate personalized campaigns.',
    href: '/preview/customers',
    cta: 'Read the story',
  },
  {
    id: 'fisher',
    label: 'Fisher & Paykel',
    title: 'Fisher & Paykel delivers luxury service with Marketing Cloud.',
    body: 'Fragmented data stood in the way of knowing every customer. With Agentforce, they unified 100K+ customer profiles and saw a 33% increase in order conversion.',
    href: '/preview/customers',
    cta: 'Read the story',
  },
];

export const marketingNews = [
  {
    id: 'innovation',
    label: 'Innovation',
    items: [
      {
        id: 'agent',
        eyebrow: 'Demo',
        title: 'Meet Campaign Agent',
        body: 'While you focus on strategy, Campaign Agent creates assets, prioritizes sends, and optimizes budgets from your team’s direction.',
        href: 'https://www.salesforce.com/marketing/demos/personalization-mc-next/',
        external: true,
        cta: 'See how it works',
      },
      {
        id: 'keynote',
        eyebrow: 'Keynote',
        title: 'Marketing Cloud Dreamforce 2026 Keynote',
        body: 'See the latest in Marketing Cloud, including Contentful, Palmata, and Campaign Agent.',
        href: '/preview/products/marketing/keynote',
        cta: 'Catch up on the keynote',
      },
      {
        id: 'contentful',
        eyebrow: 'Demo',
        title: 'Meet Contentful from Salesforce',
        body: 'A headless CMS for reusing structured content, managing the content lifecycle, and delivering it anywhere.',
        href: '/preview/products/marketing/contentful',
        cta: 'See it in action',
      },
    ],
  },
  {
    id: 'content',
    label: 'Content',
    items: [
      {
        id: 'state',
        eyebrow: 'Research',
        title: 'State of Marketing Report',
        body: 'How top brands are navigating agentic marketing, and the priorities and challenges they name.',
        href: '/preview/products/marketing/state-of-marketing',
        cta: 'Get the report',
      },
      {
        id: 'agentic',
        eyebrow: 'Report',
        title: 'The 2026 Agentic Marketing Research Report',
        body: 'Where pipeline is lost between intent and response, and what high-performing teams do differently.',
        href: '/preview/products/marketing/agentic-research',
        cta: 'Read the report',
      },
      {
        id: 'headless',
        eyebrow: 'Guide',
        title: 'Explore headless marketing',
        body: 'Connect agents to marketing content so the same story can be delivered wherever a customer asks.',
        href: '/preview/products/marketing/headless',
        cta: 'Read the guide',
      },
    ],
  },
  {
    id: 'webinars',
    label: 'Webinars',
    items: [
      {
        id: 'start',
        eyebrow: 'Webinar',
        title: 'Get started with Marketing Cloud',
        body: 'Product leaders show how Marketing Cloud turns AI insights into actions that drive enterprise value.',
        href: '/preview/products/marketing/webinar',
        cta: 'Watch now',
      },
      {
        id: 'meta',
        eyebrow: 'Webinar',
        title: 'Unlock the power of first-party data with Salesforce and Meta',
        body: 'How the Meta and Salesforce partnership uses first-party data for personalization.',
        href: '/preview/products/marketing/meta',
        cta: 'Watch now',
      },
      {
        id: 'b2b',
        eyebrow: 'Webinar',
        title: 'Transform your B2B marketing strategy with Data 360',
        body: 'Put unified customer data to work in account-based marketing.',
        href: '/preview/products/marketing/b2b-data',
        cta: 'Watch now',
      },
    ],
  },
];

export const marketingCommunity = {
  title: 'Join the Moment Marketer Community.',
  body: 'Looking to meet and learn from fellow marketing professionals? The #MomentMarketer Community is the place for that.',
  primary: { label: 'Join the community', href: '/preview/community' },
  secondary: { label: 'Explore our content', href: '/preview/products/marketing/content' },
};

export const marketingTrailhead = {
  title: 'Discover more about Marketing Cloud with free learning on Trailhead.',
  cta: 'Start learning',
  href: 'https://trailhead.salesforce.com/',
  external: true,
};

export const marketingNextSteps = [
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out faster.',
    cta: 'Request a call',
    href: '/preview/contact',
  },
  {
    id: 'news',
    title: 'Stay up to date.',
    body: 'Get the latest research, industry insights, and product news delivered to your inbox.',
    cta: 'Sign up for newsletter',
    href: '/preview/newsletter',
  },
];

export const marketingFaq = [
  {
    id: 'next',
    question: 'What is Marketing Cloud Next?',
    answer:
      'Marketing Cloud Next is Salesforce’s marketing solution for the Agentic Enterprise. AI agents help marketers plan, create campaigns and content, optimize, and orchestrate customer experiences. It is built on a customer data platform that connects data, AI, and automation.',
    defaultOpen: true,
  },
  {
    id: 'cloud',
    question: 'What is Marketing Cloud?',
    answer:
      'Marketing Cloud is a marketing platform for personalizing engagement across the customer lifecycle. It connects departments through actionable data and Agentforce so teams can build lasting customer relationships.',
  },
  {
    id: 'does',
    question: 'What does Marketing Cloud Next do?',
    answer:
      'It gives marketers autonomous AI agents that act as always-on collaborators, generate segments in real time, adapt experiences, and deliver personalized answers in every channel.',
  },
  {
    id: 'agentic',
    question: 'What is agentic marketing?',
    answer:
      'Agentic marketing puts autonomous AI agents to work personalizing experiences across every touchpoint. Marketers define the strategy, such as increasing loyalty among at-risk customers, and agents handle the execution.',
  },
  {
    id: 'software',
    question: 'What is marketing software?',
    answer:
      'The public FAQ walks through choosing marketing software: start with your goals, compare features, and weigh ease of use, scale, and how well the product connects with the rest of your stack.',
  },
  {
    id: 'different',
    question: 'How is Marketing Cloud Next different from other marketing software?',
    answer:
      'The public answer focuses on what marketing software should do: automate repetitive work, personalize interactions, surface data-driven insight, and connect with the other systems a team already uses.',
  },
];
