/**
 * Agentforce product page content, shortened from the public page
 * https://www.salesforce.com/agentforce/ (reviewed December 2026).
 * Unfinished destinations use /preview/*. Official demo links stay external.
 */

export const agentforceHero = {
  eyebrow: 'Agentforce',
  titleLead: 'Drive outcomes',
  titleRest: 'with Agentforce',
  body: 'Agentforce is the AI agent platform that delivers 24/7 autonomous support at enterprise scale. Lose the rigid chatbots and hold times. Extend agents anywhere customers are: On the web, on the phone, or in apps. Let humans do what they do best, and let Agentforce do the rest.',
  primary: {
    label: 'Access all demos',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
  },
  secondary: {
    label: "Check out what's new",
    href: '/products/agentforce',
  },
  image: {
    src: 'https://images.ctfassets.net/ct4bxoykjwgb/bvTqvVa1DulPKsWFX8lJi/712c822119e965728895b446ef9a3881/q2ckohp__agentforce-product-screen.png',
    alt: 'Agentforce conversation on a product screen',
  },
};

export const agentforceWays = [
  {
    id: 'ready',
    eyebrow: 'Purpose-built agents',
    title: 'Start ready for the job',
    body: 'Launch agents for sales, service, HR, and more, with job-specific subagents, prebuilt actions, and Salesforce context already in place.',
  },
  {
    id: 'moving',
    eyebrow: 'Long-horizon runtime',
    title: 'Keep work moving',
    body: 'Let agents pursue goals across days and weeks, retain context, adapt their plans, and complete multi-touch workflows with human oversight.',
  },
  {
    id: 'improve',
    eyebrow: 'Agent optimizer',
    title: 'Improve every agent',
    body: 'Find bottlenecks, understand performance, and get actionable recommendations from a built-in tuning partner.',
  },
  {
    id: 'teach',
    eyebrow: 'AI skills in Coworker',
    title: 'Teach once, work everywhere',
    body: 'Create reusable capabilities for AI teammates and bring them into the tools where work already happens.',
  },
  {
    id: 'teams',
    eyebrow: 'Multi-agent orchestration',
    title: 'Turn agents into teams',
    body: 'Route work, share context, and coordinate specialized agents across complex customer and operational journeys.',
  },
];

export const agentforceSubnav = [
  { id: 'overview', label: 'Overview', href: '/products/agentforce' },
  {
    id: 'how-menu',
    label: 'How it works',
    href: '/products/agentforce/how-it-works',
    links: [
      { label: 'Why Agentforce', href: '/products/agentforce/why' },
      { label: 'How Agentforce works', href: '/products/agentforce/how-it-works' },
      { label: 'Agentforce Builder', href: '/products/agentforce/builder' },
      { label: 'Agentforce Voice', href: '/products/agentforce/voice' },
      { label: 'Agentforce Dev Tools', href: '/products/agentforce/dev-tools' },
      { label: 'AgentExchange', href: '/products/agentforce/agentexchange' },
      { label: 'Regrello', href: '/products/agentforce/regrello' },
      { label: 'Agentforce platform', href: '/products/agentforce#platform' },
      { label: 'Salesforce Platform', href: '/products/platform' },
      { label: 'Data 360', href: '/products/data' },
      { label: 'Slack', href: '/products/slack' },
    ],
  },
  {
    id: 'uses',
    label: 'Industry Use Cases',
    links: [
      { label: 'Use cases', href: '/products/agentforce/use-cases' },
      { label: 'All industries', href: '/industries' },
      { label: 'Automotive', href: '/industries/automotive' },
      { label: 'Sales', href: '/products/sales' },
      { label: 'Service', href: '/products/service' },
      { label: 'Field Service', href: '/products/field-service' },
      { label: 'Marketing', href: '/products/marketing' },
      { label: 'Commerce', href: '/products/commerce' },
    ],
  },
  { id: 'stories', label: 'Customer Stories', href: '/customer-stories' },
  {
    id: 'resources-menu',
    label: 'Resources',
    links: [
      { label: 'Guides', href: '/products/agentforce#resources' },
      { label: 'Customer stories', href: '/customer-stories' },
      { label: 'Events', href: '/events' },
      { label: 'What is CRM?', href: '/crm' },
      { label: 'Demos', href: 'https://www.salesforce.com/agentforce/demos/overview/', external: true },
    ],
  },
  {
    id: 'pricing-menu',
    label: 'Pricing',
    links: [
      { label: 'See pricing', href: '/pricing' },
      { label: 'Small business', href: '/small-business' },
      { label: 'Contact us', href: '/contact' },
    ],
  },
];

export const agentforceWatchDemos = {
  label: 'Watch demos',
  href: 'https://www.salesforce.com/agentforce/demos/overview/',
  external: true,
};

export const agentforceLogos = ['Indeed', 'Heathrow', 'Equinox', 'Bionic', 'Pearson', 'Siemens'];

export const agentforcePillars = [
  {
    id: 'why',
    title: 'Why Agentforce',
    body: 'The best customer experiences start with service. So does Agentforce. On the phone. Online. In apps. Humans and agents help customers better together.',
    href: '/products/agentforce/why',
    cta: 'Learn more',
  },
  {
    id: 'how',
    title: 'How Agentforce Works',
    body: 'Data. Reasoning. Actions. See what really makes Agentforce work.',
    href: '/products/agentforce/how-it-works',
    cta: 'Learn more',
  },
  {
    id: 'experience',
    title: 'Experience Agentforce',
    body: 'Explore real AI agents driving live results for global brands, and see how they were configured.',
    href: '/products/agentforce/how-it-works',
    cta: 'Learn more',
  },
  {
    id: 'proof',
    title: 'Explore Customer Proof',
    body: 'Hear how customers across industries use Agentforce to transform their business.',
    href: '/customer-stories',
    cta: 'Learn more',
  },
];

export const agentforceOutcomesIntro = {
  title: "Better outcomes for everyone. That's the point.",
  body: 'Resolve cases. Recommend products. Engage customers and prospects. Around the clock. Hand off to humans only when needed.',
};

export const agentforceOutcomes = [
  {
    id: 'service',
    title: 'Customer service',
    body: 'Provide always-on support for answering questions, resolving cases, managing orders, and troubleshooting issues.',
    benefit: 'Reduced response times, always-on service, cost savings.',
  },
  {
    id: 'employee',
    title: 'Employee Support',
    body: 'Give every employee a specialized agent that answers questions and automates routine tasks.',
    benefit: 'Higher productivity and faster resolution time.',
  },
  {
    id: 'scheduling',
    title: 'Appointment Scheduling',
    body: 'Schedule from history and context, then send follow-ups, reschedules, and reminders.',
    benefit: 'Faster scale, more personalization, and lower operating cost.',
  },
  {
    id: 'sales',
    title: 'Sales Development',
    body: 'Answer product questions, handle objections, and book meetings for sales reps around the clock.',
    benefit: 'Higher efficiency, increased win rates, and shorter deal cycles.',
  },
  {
    id: 'recommend',
    title: 'Product Recommendation',
    body: 'Automate communications about event information and details, book sessions, and provide logistics and surveys.',
    benefit: 'Personalized marketing and a streamlined experience.',
  },
  {
    id: 'events',
    title: 'Event Support',
    body: 'Automate communications about event information and details, book sessions, and provide logistics and surveys.',
    benefit: 'Personalized marketing and a streamlined experience.',
  },
];

export const agentforcePlatform = [
  {
    id: 'lifecycle',
    title: 'Agent Development Lifecycle',
    body: 'Build, run, and scale AI agents with a complete set of tools.',
  },
  {
    id: 'builder',
    title: 'Agent Builder',
    body: 'Configure Agentforce, subagents, actions, and instructions in a few clicks.',
  },
  {
    id: 'script',
    title: 'Agent Script',
    body: 'Give builders precise control to create business-ready agents that deliver reliable results.',
  },
  {
    id: 'voice',
    title: 'Agentforce Voice',
    body: 'Bring AI-powered voice to every channel.',
  },
  {
    id: 'observability',
    title: 'Agentforce Observability',
    body: 'Monitor, analyze, and optimize agent performance in near real time.',
  },
  {
    id: 'mcp',
    title: 'Agentforce MCP Support',
    body: 'Connect Agentforce to tools and resources through verified partner support.',
  },
  {
    id: 'orchestration',
    title: 'Multi-Agent Orchestration',
    body: 'Build a collaborative agent team that works together on complex problems.',
  },
];

export const agentforceResources = [
  {
    id: 'partner',
    kind: 'Partner',
    title: 'Find the right consulting partner for Agentforce',
    cta: 'Learn more',
    href: '/partners',
  },
  {
    id: 'grown-ups',
    kind: 'Guide',
    title: "The Grown-Up's Guide to Operating an Agentic Enterprise",
    cta: 'Get the guide',
    href: 'https://www.salesforce.com/agentforce/resources/grown-ups-guide-to-agents/',
    external: true,
  },
  {
    id: 'practical',
    kind: 'Guide',
    title: 'A Practical Guide to Reliable AI Agents That Work',
    cta: 'Learn more',
    href: '/products/agentforce/how-it-works',
  },
  {
    id: 'voice-demo',
    kind: 'Demo',
    title: 'Demo series: Beyond IVR — see Agentforce Voice in action',
    cta: 'Watch demo',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
  },
  {
    id: 'indeed',
    kind: 'Blog',
    title: 'How Indeed builds, tests, and deploys agents without opening a browser',
    cta: 'Learn more',
    href: '/customer-stories',
  },
];

export const agentforceNextSteps = [
  {
    id: 'build',
    title: 'Build agents fast.',
    body: 'Take a closer look at how agent building works in the demo library.',
    cta: 'Watch Demo',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
  },
  {
    id: 'guidance',
    title: 'Get expert guidance.',
    body: 'Launch Agentforce with speed, confidence, and results you can measure.',
    cta: 'See how',
    href: '/products/agentforce#how',
  },
  {
    id: 'rep',
    title: 'Talk to a rep.',
    body: 'Tell us about your business needs, and we’ll point you to the right next step.',
    cta: 'Contact us',
    href: '/contact',
  },
];

export const agentforceFaq = [
  {
    id: 'ai-agent',
    question: 'What is an AI agent?',
    answer:
      'AI agents are autonomous applications that execute specialized tasks for employees and customers. They use large language models to understand context, decide a next step, and respond in a company’s voice using trusted business data, including CRM and Data 360. They can work across portals and messaging, and hand complex issues to a person.',
    defaultOpen: true,
  },
  {
    id: 'build',
    question: 'How do you build AI agents?',
    answer:
      'Businesses build agents with Agent Builder using Salesforce Platform tools to create standard and custom subagents and actions. Prompts can be grounded in trusted enterprise data.',
  },
  {
    id: 'types',
    question: 'What types of AI agents are there?',
    answer:
      'Agentforce includes ready-to-start agents across service, sales, marketing, commerce, and more. Examples on the public page include a service agent, a sales development agent, a sales coach, a merchandiser, a buyer agent, and a campaign optimizer.',
  },
  {
    id: 'einstein',
    question: 'How does Einstein work?',
    answer:
      'Einstein is embedded in the Salesforce Platform. It uses CRM and external data to surface insights, predictions, and generated content in the flow of work.',
  },
  {
    id: 'builder',
    question: 'What is an AI agent builder?',
    answer:
      'An AI agent builder is a platform for building and customizing agents. Agent Builder is the low-code tool for tailoring ready-made agents or creating new ones.',
  },
  {
    id: 'what',
    question: 'What is Agentforce?',
    answer:
      'Agentforce is a proactive, autonomous AI application that answers questions, takes actions, and improves productivity. It can be equipped with the business knowledge it needs to execute tasks.',
  },
  {
    id: 'how',
    question: 'How does Agentforce work?',
    answer:
      'Agentforce reasons through complex requests, retrieves knowledge about the business, takes action, and scales across teams. The public page describes this as starting with the Atlas reasoning engine.',
  },
  {
    id: 'cost',
    question: 'How much does Agentforce cost?',
    answer:
      'The public page says Salesforce customers can get started with Agentforce through Salesforce Foundations, with options that include Flex Credits, resolutions, or per-user licensing. This clone does not show a price calculator.',
  },
];
