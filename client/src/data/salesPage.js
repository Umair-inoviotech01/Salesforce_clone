/**
 * Sales Cloud page content, shortened from the public page
 * https://www.salesforce.com/sales/ (reviewed December 2026).
 * Unfinished destinations use /preview/*. Official demo and trial links stay external.
 */

export const salesHero = {
  eyebrow: 'Sales Cloud',
  title: 'Grow revenue with the #1 CRM that works for you',
  body: 'Sales Cloud turns every customer interaction into revenue. Real customer truth, three decades of relationship context, and agent-driven action come together in one revenue motion, delivered wherever your sellers work.',
  proof: 'The result? 30% more revenue. 25 hours back each week to sell.',
  primary: {
    label: 'Watch demos',
    href: 'https://www.salesforce.com/sales/demos/overview/',
    external: true,
  },
  secondary: {
    label: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/sales-ee/',
    external: true,
  },
  image: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/sales-overview-6up-data.jpg?w=1024',
    alt: 'Sales Cloud view of customer and deal data',
  },
};

export const salesFormula = [
  {
    id: 'truth',
    title: 'Truth',
    body: 'CRM data shouldn’t lag behind reality. Capture every interaction automatically, so the record shows what actually happened.',
    defaultOpen: true,
  },
  {
    id: 'context',
    title: 'Context',
    body: 'Walking into a call with half the story costs deals. Combine account history with live signals so every team sees the full picture.',
  },
  {
    id: 'action',
    title: 'Action',
    body: 'Signals lost between handoffs never become pipeline. One connected revenue motion gets sellers and agents acting on the right signal, at the right time.',
  },
];

export const salesPaths = [
  {
    id: 'foundation',
    eyebrow: 'Momentum',
    title: 'Build your data foundation',
    body: 'Capture every call, email, and meeting. Live buyer signals and account history give sellers and agents the full picture.',
    href: '/products/sales/cloud',
  },
  {
    id: 'pipeline',
    eyebrow: 'Hunter',
    title: 'Agentify pipeline and account management',
    body: 'Deploy agents to research prospects, prep deals, and monitor accounts around the clock. They flag risks and opportunities before deals stall.',
    href: '/products/sales/agents',
  },
  {
    id: 'headless',
    eyebrow: 'Headless sales',
    title: 'Bring sales intelligence, wherever you work',
    body: 'Surface account insights, update deals, and take action inside Slack, Teams, ChatGPT, and Claude, under enterprise guardrails.',
    href: '/products/sales/ai',
  },
  {
    id: 'performance',
    eyebrow: 'Sales performance management',
    title: 'Drive sales performance',
    body: 'Motivate sellers with real-time earnings, quota tracking, and SPIFFs. Live performance data gives managers facts for better coaching.',
    href: '/products/sales/performance-management',
  },
  {
    id: 'partner',
    eyebrow: 'Partner Cloud',
    title: 'Unlock partner revenue',
    body: 'Give partner sellers a shared view of the account. Track co-sold deals and MDF claims from referral to close.',
    href: '/products/sales/partner-cloud',
  },
  {
    id: 'revenue',
    eyebrow: 'Revenue Cloud',
    title: 'Accelerate quotes, contracts, and billing',
    body: 'Connect revenue workflows to reduce manual handoffs and deal-desk friction. Get from agreement to revenue faster.',
    href: '/products/sales/revenue-lifecycle-management',
  },
];

export const salesProof = [
  {
    id: 'start',
    title: 'Get started with Sales Cloud',
    body: 'Bring customer and deal data, intelligence, and AI agents together to automate work, surface what matters, and move revenue forward.',
    cta: 'Learn more',
    href: '/free-trial/sales',
  },
  {
    id: 'gartner',
    title: 'A Leader in CRM sales platforms',
    body: 'Salesforce is named a Leader in the Gartner Magic Quadrant for CRM Sales Platforms. The public page points readers to the 2026 report.',
    cta: 'Get the report',
    href: 'https://www.salesforce.com/sales/resources/gartner-mq-crm-sales-platforms-2026/',
    external: true,
  },
  {
    id: 'volkswagen',
    title: 'Volkswagen Group',
    body: 'The public page features a video: Volkswagen Group drives innovation with humans and AI agents, together.',
    cta: 'See customer stories',
    href: '/customer-stories',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/volkswagen-group-logo.png?w=290',
      alt: 'Volkswagen Group logo',
    },
  },
];

export const salesNews = [
  {
    id: 'keynote',
    title: 'Sales Keynote: Context wins. The #1 CRM works for you',
    href: '/events/dreamforce-keynote',
  },
  {
    id: 'model',
    title: 'Sales Cloud introduces a new agentic selling model',
    href: '/products/sales/agents',
  },
  {
    id: 'humans',
    title: 'Your path to growth is humans and agents',
    href: '/products/agentforce',
  },
  {
    id: 'state',
    title: 'Explore the latest trends in State of Sales',
    href: '/learning/analyst-reports',
  },
  {
    id: 'playbook',
    title: 'The sales leader’s playbook for driving growth with AI',
    href: '/learning/salesblazer',
  },
  {
    id: 'fast',
    title: 'Get started with AI sales agents fast',
    href: '/products/agentforce',
  },
];

export const salesSuite = [
  {
    id: 'revenue',
    title: 'Streamline CPQ, contracts, billing, and more with Revenue Cloud',
    body: 'Speed up quote-to-cash with revenue lifecycle management on the Salesforce Platform.',
    href: '/products/revenue-management',
  },
  {
    id: 'spiff',
    title: 'Say hello to Salesforce Spiff',
    body: 'Automate commissions, motivate sellers, and boost performance.',
    href: '/products/sales/performance-management',
  },
  {
    id: 'prm',
    title: 'Extend data and AI to partners with native PRM',
    body: 'Grow partner revenue across resellers, dealers, distributors, brokers, and franchisees.',
    href: '/products/sales/partner-cloud',
  },
  {
    id: 'starter',
    title: 'Take the first step with Starter Suite',
    body: 'Nurture leads, close deals, and keep customers coming back, with built-in AI.',
    href: '/small-business/starter',
  },
];

export const salesCommunity = {
  title: 'Join the Salesblazer Community',
  body: 'Looking to meet and learn from fellow sales professionals? The Salesblazer Community is the place for that.',
  cta: 'Sign up on Slack',
  href: 'https://www.salesforce.com/joinsalesblazer',
  external: true,
  trailTitle: 'Become a Salesblazer with free, guided learning on Trailhead',
  trailCta: 'Start learning',
  trailHref: 'https://trailhead.salesforce.com/',
};

export const salesInsights = [
  {
    id: 'state',
    kind: 'Report',
    title: 'Explore the latest trends in State of Sales',
    cta: 'Get the report',
    href: '/learning/analyst-reports',
  },
  {
    id: 'agents',
    kind: 'Guide',
    title: '5 ways to scale your sales teams with agents',
    cta: 'Get the guide',
    href: '/products/sales/agents',
  },
  {
    id: 'unlimited',
    kind: 'Demo',
    title: 'Save now and grow with Sales Cloud Unlimited',
    cta: 'Learn more',
    href: '/pricing',
  },
  {
    id: 'roi',
    kind: 'Report',
    title: 'Explore the ROI report on Sales Cloud agents',
    cta: 'Learn more',
    href: '/pricing/calculator',
  },
];

export const salesNextSteps = [
  {
    id: 'trial',
    title: 'Start your trial.',
    body: 'Try Sales Cloud free for 30 days. No credit card and no installation.',
    cta: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/sales-ee/',
    external: true,
  },
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out.',
    cta: 'Request a call',
    href: '/contact',
  },
  {
    id: 'news',
    title: 'Stay up to date.',
    body: 'Get research, industry insights, and product news.',
    cta: 'Sign up for newsletter',
    href: '/learning/newsletter',
  },
];

export const salesFaq = [
  {
    id: 'software',
    question: 'What is sales software?',
    answer:
      'Sales software helps a business manage its sales process. It usually includes contact records, pipeline tracking, analysis, and automation or AI that takes manual work off a rep’s plate. CRM software is the common “single source of truth,” where deals are tracked and recorded.',
    defaultOpen: true,
  },
  {
    id: 'small',
    question: 'Can sales software be used by small businesses?',
    answer:
      'Yes. It helps a small team organize the sales plan, assign tasks, track deals and customers, and move the process faster.',
  },
  {
    id: 'cloud',
    question: 'What is Sales Cloud?',
    answer:
      'Sales Cloud is sales force automation software that helps companies sell smarter and faster by putting what a sales team needs on one integrated platform.',
  },
  {
    id: 'benefits',
    question: 'What are the benefits of Sales Cloud?',
    answer:
      'The public page describes Sales Cloud as a sales suite where AI and automation are built in and designed to scale, on the Salesforce CRM platform.',
  },
  {
    id: 'start',
    question: 'How do I get started implementing Sales Cloud?',
    answer:
      'The public page says to start with a free trial, choose a plan, and configure the platform for the business. This clone does not collect trial signups.',
  },
  {
    id: 'automation',
    question: 'What is sales automation?',
    answer:
      'Sales automation uses technology to perform repetitive tasks, reducing manual time, effort, and error.',
  },
  {
    id: 'ai',
    question: 'Does Salesforce offer sales AI software and solutions?',
    answer:
      'Yes. Sales Cloud, plus solutions such as Revenue Cloud and partner relationship management, includes sales AI that streamlines workflows.',
  },
  {
    id: 'pipeline',
    question: 'What is a sales pipeline?',
    answer:
      'A sales pipeline is a visual view of where each prospect sits in the sales process. It shows the next step and where a deal is stuck.',
  },
];
