/**
 * Products overview content, taken from the public Salesforce products page
 * (salesforce.com/products) and shortened for this educational clone.
 * Product links go to preview routes until those detail pages exist.
 */

export const productsHero = {
  eyebrow: 'Products',
  title: 'The #1 CRM',
  body: 'Salesforce brings humans, agents, and platforms together — so every AI agent works with full context, inside real workflows, governed by trusted controls.',
  tourHref: '/preview/tour',
  tourLabel: 'Take guided tour',
  jumpHref: '#all-products',
  jumpLabel: 'Jump to products',
};

export const productAudiences = [
  {
    id: 'emerging',
    label: 'Emerging Businesses',
    title: 'Explore success stories from market pioneers.',
    body: 'See how growing companies use Salesforce products to sell, serve, and market with a shared view of the customer.',
    href: '/preview/customers',
    cta: 'Explore all stories',
  },
  {
    id: 'enterprise',
    label: 'Enterprise Businesses',
    title: 'See how we help leading enterprises succeed.',
    body: 'Large organizations use the same platform to connect teams, data, and AI agents across the business.',
    href: '/preview/customers',
    cta: 'Explore all stories',
  },
];

export const productHighlights = [
  {
    id: 'interfaces',
    title: 'Unlock more value from your data & apps',
    body: 'Bring Salesforce to any interface, with the trusted context, semantics, and workflows that run your business — available in the AI tools your teams already use.',
    href: '/products/agentforce',
  },
  {
    id: 'agents',
    title: 'Deploy enterprise-ready agents with confidence',
    body: 'Meet customers and employees wherever they are: web, phone, or apps. Start with pre-built agents, then customize as your needs grow.',
    href: '/products/agentforce',
  },
  {
    id: 'apps',
    title: 'Where teams work, agents work too',
    body: 'Customer 360 apps help agents and humans drive value for every line of business — from sales, service, and marketing to operations.',
    href: '/products/sales',
  },
  {
    id: 'data',
    title: 'Turn fragmented data into trusted context',
    body: 'Data 360 unifies data across systems so humans and agents can act on trusted context instead of disconnected records.',
    href: '/products/data',
  },
];

export const productGroups = [
  {
    id: 'ai',
    title: 'AI & Interfaces',
    products: [
      {
        name: 'AIforce',
        slug: 'aiforce',
        description: 'Transform the Salesforce you already have into a live, intelligent interface.',
      },
      {
        name: 'Agentforce',
        slug: 'agentforce',
        href: '/products/agentforce',
        description: 'Build, deploy, and manage AI agents at scale.',
      },
      {
        name: 'Slack',
        slug: 'slack',
        href: '/products/slack',
        description: 'Where people, agents, and platforms connect with one AI teammate.',
      },
      {
        name: 'Claudeforce',
        slug: 'claudeforce',
        description: 'Put Salesforce to work inside Claude with a prebuilt connection and ready-to-use sales skills.',
      },
      {
        name: 'Agentforce Coworker',
        slug: 'agentforce-coworker',
        description: 'An AI teammate that knows your business from day one.',
      },
      {
        name: 'Headless Toolkit',
        slug: 'headless-toolkit',
        description: 'Bring Salesforce into any AI agent, application, or custom interface.',
      },
      {
        name: 'Agentforce Operations',
        slug: 'agentforce-operations',
        description: 'Turn human-first processes into AI-first operations.',
      },
      {
        name: 'Agent Fabric',
        slug: 'agent-fabric',
        description: 'A control plane to manage and govern every agent, regardless of where it was built.',
      },
    ],
  },
  {
    id: 'crm',
    title: 'CRM Apps',
    products: [
      {
        name: 'Sales',
        slug: 'sales',
        href: '/products/sales',
        description: 'Grow revenue with agents that use full customer context to prospect, forecast, and close faster.',
      },
      {
        name: 'Service',
        slug: 'service',
        href: '/products/service',
        description: 'Drive outcomes at every customer touchpoint.',
      },
      {
        name: 'Marketing',
        slug: 'marketing',
        href: '/products/marketing',
        description: 'Use agents to assemble campaigns, act on intent, and keep adapting to drive revenue.',
      },
      {
        name: 'Commerce',
        slug: 'commerce',
        href: '/products/commerce',
        description: 'Turn conversations into conversions — from ecommerce and POS to order management.',
      },
      {
        name: 'Revenue Management',
        slug: 'revenue-management',
        href: '/products/revenue-management',
        description: 'Run pricing, quoting, contracting, and billing across every channel.',
      },
      {
        name: 'Field Service and Operations',
        slug: 'field-service',
        href: '/products/field-service',
        description: 'Equip a mobile workforce to deliver critical services faster and at scale.',
      },
      {
        name: 'IT & HR Service',
        slug: 'it-hr-service',
        href: '/products/it-hr-service',
        description: 'Run IT and HR service on one platform so requests get resolved, not just ticketed.',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    products: [
      {
        name: 'Data 360',
        slug: 'data',
        href: '/products/data',
        description: 'Turn fragmented data into trusted enterprise context for humans and agents.',
      },
      {
        name: 'Platform',
        slug: 'platform',
        href: '/products/platform',
        description: 'Build your Agentic Enterprise on a trusted, open, and unified platform.',
      },
      {
        name: 'Informatica',
        slug: 'informatica',
        description: 'Ground every agent with data that is complete, accurate, and governed.',
      },
      {
        name: 'Tableau',
        slug: 'analytics',
        href: '/products/analytics',
        description: 'Explore data, visualize insights, and make faster decisions with enterprise analytics.',
      },
      {
        name: 'MuleSoft',
        slug: 'mulesoft',
        description: 'Integrate applications, govern APIs, and automate processes for connected experiences.',
      },
    ],
  },
  {
    id: 'ecosystem',
    title: 'Salesforce Ecosystem',
    products: [
      {
        name: 'Small Business',
        slug: 'small-business',
        description: 'A CRM with AI agents that help a small team sell more and respond faster.',
      },
      {
        name: 'Customer Success',
        slug: 'customer-success',
        description: 'Discover a path to success powered by humans and agents.',
      },
      {
        name: 'Partners',
        slug: 'partners',
        description: 'Connect with third-party agents, apps, and experts that help you build and grow.',
      },
      {
        name: 'AgentExchange',
        slug: 'agentexchange',
        description: 'Discover and deploy trusted agents, apps, and capabilities wherever you work.',
      },
      {
        name: 'Heroku',
        slug: 'heroku',
        description: 'Extend Agentforce with custom logic, dynamic data, and secure execution.',
      },
      {
        name: 'Net Zero Cloud',
        slug: 'net-zero',
        description: 'Work toward net zero targets with sustainability data and agentic AI.',
      },
    ],
  },
];

export const productsFaq = [
  {
    id: 'digital-labor',
    question: 'What is digital labor?',
    answer:
      'Digital labor refers to technologies (such as AI automation and AI agents) that mimic human decision-making and cognitive abilities. It powers work such as lead nurturing, 24/7 customer support, and campaign generation.',
    defaultOpen: true,
  },
  {
    id: 'agentic-enterprise',
    question: 'What is an Agentic Enterprise and what does it mean for my business?',
    answer:
      'An Agentic Enterprise is a company where humans and AI agents collaborate. Employees use digital labor to boost productivity, unlock insights, and drive results.',
  },
  {
    id: 'agentic-era',
    question: 'What is the agentic era?',
    answer:
      'The agentic era is a turning point in how work gets done. AI does more than answer queries or repeat simple tasks — it can reason, adapt, and handle cognitive work.',
  },
  {
    id: 'become',
    question: 'How can my business become an Agentic Enterprise?',
    answer:
      'Start with a clear vision and team alignment. Then identify high-impact use cases and reshape processes so humans and agents can work together. Salesforce describes the result as a “dual dividend” of customer and employee success.',
  },
  {
    id: 'ai-agent',
    question: 'What is an AI agent?',
    answer:
      'An AI agent is an intelligent reasoning application that can use data and large language models to plan, complete tasks, and hold conversations. It takes action based on a trigger.',
  },
  {
    id: 'customer-360',
    question: 'Is Customer 360 a product?',
    answer:
      'Customer 360 is not one specific product. It is an end state Salesforce helps customers reach by using the breadth of the product portfolio.',
  },
];
