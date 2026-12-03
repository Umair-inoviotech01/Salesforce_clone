const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const platformAnnouncement = {
  body: 'Discover how AIforce brings trusted Salesforce data, workflows, and agents straight into your favorite AI interfaces.',
  label: "See what's new",
  href: 'https://www.salesforce.com/news/stories/aiforce-announcement/',
};

export const platformHero = {
  title: 'Build your Agentic Enterprise on a trusted, open, and unified platform.',
  image: cdn('2025/06/Command-Center-Marquee.webp'),
  imageAlt: 'Salesforce Platform interface for building an Agentic Enterprise',
};

export const platformChangelog = [
  {
    id: 'data360-clean-rooms',
    category: 'Data 360',
    title: 'Introducing Salesforce Data 360 Clean Rooms',
    date: 'February 2026',
    href: 'https://www.salesforce.com/blog/introducing-data360-clean-rooms/',
    image: `${cdn('2026/02/image_931a48.webp')}?resize=768,432`,
    imageAlt: 'A screenshot of product UI from Data 360 Clean Rooms.',
  },
  {
    id: 'slackbot',
    category: 'Slack',
    title: 'Meet Slackbot: Your Personal AI Agent for Work',
    date: 'January 2026',
    href: 'https://slack.com/features/slackbot',
  },
  {
    id: 'agent-script-recipes',
    category: 'Developer',
    title: 'Build enterprise agents with Agentforce using Agent Script Recipes',
    date: 'December 2025',
    href: 'https://www.salesforce.com/news/stories/trusted-ai-foundation-agentic-enterprise/',
  },
  {
    id: 'agentforce-vibes',
    category: 'Developer',
    title: 'Introducing Agentforce Vibes Decoded',
    date: 'December 2025',
    href: 'https://www.youtube.com/watch?v=HByDCHMFdsY&list=PLgIMQe2PKPSIPk_YOY4XZn72y0yl-Zqt4',
  },
];

export const platformPillars = [
  {
    id: 'agentforce',
    title: 'Agentforce',
    body: 'Connect humans, data, and AI agents on one trusted platform — empowering every employee to achieve more and every company to operate with intelligence and speed.',
    image: cdn('2025/11/ngp-platform__advantages-1.png'),
    alt: 'Agentforce platform experience',
    href: '/products/agentforce',
  },
  {
    id: 'data',
    title: 'Data 360',
    body: 'Unify and govern all your data with trusted context, turning information into insight for every agent, app, and workflow across the enterprise.',
    image: cdn('2025/11/ngp-platform__advantages-2.png'),
    alt: 'Data 360 platform experience',
    href: '/products/data',
  },
  {
    id: 'customer360',
    title: 'Customer 360',
    body: 'Connect Sales, Service, Marketing, Commerce, and Industries with a unified customer view powered by AI, data, and trust for every customer interaction.',
    image: cdn('2025/11/ngp-platform__advantages-3.png'),
    alt: 'Customer 360 platform experience',
    href: '/products',
  },
  {
    id: 'slack',
    title: 'Slack',
    body: 'The Agentic OS for the enterprise — where humans and AI agents connect in real time to act, automate, and collaborate securely.',
    image: cdn('2025/11/ngp-platform__advantages-4.png'),
    alt: 'Slack platform experience',
    href: '/products/slack',
  },
];

export const platformCapabilities = [
  {
    id: 'agents',
    title: 'AI Agents',
    body: 'Build, deploy, and manage AI agents at scale with Salesforce Platform — connecting trusted data and business logic to drive real outcomes.',
    href: 'https://www.salesforce.com/platform/agentforce-platform',
  },
  {
    id: 'metadata-data',
    title: 'Metadata & Data',
    body: 'Unify your enterprise data with Data 360’s trusted metadata and semantics for context, accuracy, and control across every workflow.',
    href: 'https://www.salesforce.com/platform/metadata-data/',
  },
  {
    id: 'integration',
    title: 'Integration & Automation',
    body: 'Integrate and automate with Agentforce MuleSoft — securely connecting every system, API, agent, and workflow with built-in governance at scale.',
    href: 'https://www.salesforce.com/platform/integration-automation/',
  },
  {
    id: 'security',
    title: 'Security, Privacy & Compliance',
    body: 'Protect every agent and workflow with built-in security, privacy, and compliance. Agentforce proactively detects threats, automates remediation, and enforces policy controls across the platform.',
    href: 'https://www.salesforce.com/platform/security-privacy-compliance-platform/',
  },
  {
    id: 'analytics',
    title: 'Analytics & Insights',
    body: 'Transform your data into real-time, explainable insights with Agentforce Tableau — empowering every decision and action across your enterprise.',
    href: '/products/analytics',
  },
  {
    id: 'applications',
    title: 'Applications',
    body: 'Unify your business with Customer 360 — Sales, Service, Marketing, Commerce, and Industries powered by one trusted platform for data, AI, and automation.',
    href: '/products',
  },
  {
    id: 'devops',
    title: 'DevOps',
    body: 'Empower teams to build, test, and deploy AI-powered apps and agents securely at scale with Agentforce DevOps Center.',
    href: 'https://www.salesforce.com/platform/devops/',
  },
  {
    id: 'websites',
    title: 'Websites & Custom Apps',
    body: 'Create branded websites, portals, and apps that securely connect to Salesforce data and deliver real-time experiences.',
    href: 'https://www.salesforce.com/platform/websites-custom-apps/',
  },
  {
    id: 'ecosystem',
    title: 'Ecosystem',
    body: 'Extend your enterprise with an open ecosystem of trusted partners, apps, and integrations that scale with your business.',
    href: 'https://www.salesforce.com/platform/ecosystem/',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    body: 'Operate with confidence on Hyperforce—the secure, compliant, and high-performance foundation of the Salesforce Platform.',
    href: 'https://www.salesforce.com/platform/infrastructure/',
  },
];

export const platformCustomers = [
  { id: 'wyndham', name: 'Wyndham', image: cdn('2025/10/wyndham-tp.png') },
  { id: 'siriusxm', name: 'SiriusXM', image: cdn('2025/10/sirius-tp.png') },
  { id: 'saks', name: 'Saks Fifth Avenue', image: cdn('2025/10/sfa-tp.png') },
  { id: 'kawasaki', name: 'Kawasaki', image: cdn('2025/10/kawasaki-tp.png') },
  { id: 'heathrow', name: 'Heathrow', image: cdn('2025/10/heathrow-tp.png') },
  { id: 'fedex', name: 'FedEx', image: cdn('2025/10/fedex-tp.png') },
  { id: 'accenture', name: 'Accenture', image: cdn('2025/10/accenture-tp.png') },
];

export const platformCustomerStory = {
  quote: 'We chose Salesforce because of the power of the platform. That platform is expansive. That platform is trusted. That platform allows us to innovate very quickly across all of our customer bases.',
  name: 'Anthony Moisant',
  role: 'Chief Information Officer, Indeed',
  href: 'https://www.salesforce.com/customer-stories/indeed/',
};

export const platformResources = [
  {
    id: 'architecture',
    eyebrow: 'Guide',
    title: "Why your architecture will define your agentic enterprise: The CIO's guide for building an enterprise where AI agents can act across the business.",
    image: cdn('2026/03/SFC-OG-Image-for-Form-Transparent-1440x810-1_419462.webp'),
    imageAlt: 'Cover of The Invisible Advantage Report',
    href: 'https://www.salesforce.com/platform/resources/8-design-principles-agentic-architecture/',
    label: 'Learn more',
  },
  {
    id: 'it-report',
    eyebrow: 'State of IT Report',
    title: 'A survey of over 4,000 global IT leaders reveals trends, priorities, and challenges shaping business and IT.',
    image: cdn('2025/10/homepage-state-of-it-rounded-2x-1.png'),
    imageAlt: 'State of IT report graphic',
    href: 'https://www.salesforce.com/form/platform/4th-state-of-it-ai-and-app-development/',
    label: 'Learn more',
  },
];

export const platformDeveloperTools = [
  {
    id: 'dev-center',
    eyebrow: 'Developer Center',
    title: 'Learn about Salesforce development from the experts.',
    image: cdn('2025/10/homepage-dev-center-2x.webp'),
    imageAlt: 'Salesforce Developers graphic',
    href: 'https://developer.salesforce.com/',
    label: 'Learn more',
  },
  {
    id: 'apis',
    eyebrow: 'Salesforce APIs',
    title: 'Discover Salesforce APIs & put them to work.',
    image: cdn('2025/10/homepage-apis-2x.webp'),
    imageAlt: 'Developer writing code',
    href: 'https://developer.salesforce.com/docs/apis',
    label: 'Learn more',
  },
  {
    id: 'code-samples',
    eyebrow: 'Code Samples',
    title: 'Explore reference code with our collection of open-source sample apps.',
    image: cdn('2025/10/homepage-code-samples-2x.webp'),
    imageAlt: 'Code displayed on a screen',
    href: 'https://developer.salesforce.com/sample-apps',
    label: 'Learn more',
  },
];

export const platformCommunity = [
  {
    id: 'trailblazer',
    eyebrow: 'Trailblazer Community',
    title: 'Collaborate with Salesforce customers, partners, and product experts.',
    image: cdn('2025/10/ngp-platform__Trailblazer-Community.png'),
    href: 'https://trailblazers.salesforce.com/featuredgroups?&utm_source=salesforce&utm_medium=web-homepage-hero&utm_campaign=trailblazer_community',
    label: 'Learn more',
  },
  {
    id: 'trailhead',
    eyebrow: 'Trailhead',
    title: 'Skill up for the future from anywhere with Trailhead.',
    image: cdn('2025/10/ngp-platform__Trailhead.png'),
    imageAlt: 'Trailblazer community members',
    href: 'https://trailhead.salesforce.com/',
    label: 'Learn more',
  },
  {
    id: 'dreamforce',
    eyebrow: 'Dreamforce',
    title: 'Catch up on all the innovation from Dreamforce.',
    image: cdn('2025/10/homepage-dreamforce-short-rounded-2x-3.png'),
    imageAlt: 'Camp Trailhead at Dreamforce',
    href: 'https://www.salesforce.com/dreamforce/',
    label: 'Learn more',
  },
];
