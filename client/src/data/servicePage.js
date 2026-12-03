/**
 * Service Cloud page content, shortened from the public page
 * https://www.salesforce.com/service/ (reviewed December 2026).
 * Unfinished destinations use /preview/*. Official demo and trial links stay external.
 */

export const serviceHero = {
  eyebrow: 'Service Cloud',
  title: 'Drive outcomes at every customer touchpoint',
  body: 'Bring AI agents, human expertise, and trusted data together to deliver resolutions, personalized experiences, and stronger customer relationships across the customer journey.',
  primary: {
    label: 'Watch demos',
    href: 'https://www.salesforce.com/service/demos/crm-overview/',
    external: true,
  },
  secondary: {
    label: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/freetrial-service-ee/',
    external: true,
  },
  image: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/06/Service-Marquee-2880x900-1.jpg?w=1440',
    alt: 'Service Cloud customer support workspace',
  },
};

export const serviceLogos = [
  {
    name: 'G2',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/02/G2_Logo_DarkBlue_RGB.png?w=200',
  },
  {
    name: 'AAA',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/03/AAA-logo.png',
  },
  {
    name: 'Southwest',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/11/02-partner-logo-southwest@2x.png',
  },
  {
    name: 'OpenTable',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/logo-opentable.png',
  },
  {
    name: 'Fisher & Paykel',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/logo-fisher-paykel.png',
  },
];

export const serviceStories = [
  {
    id: 'f1',
    title: "Formula 1 resolves fans' race-day issues 50% faster with Service Cloud",
    body: 'Powered by unified data, AI-generated service replies personalized for each support case help fans get back to the race in less time.',
    href: '/preview/customers',
    cta: 'See their story',
  },
  {
    id: 'crocs',
    title: 'Crocs guides shoppers from discovery to support with Service Cloud',
    body: 'Grounded in Data 360, a retail superagent recommends products, answers questions, resolves order issues, and knows when to involve a service rep.',
    href: '/preview/customers',
    cta: 'See their story',
  },
  {
    id: 'bloomerang',
    title: 'Bloomerang transformed support with Fin on Service Cloud',
    body: 'The public page features Bloomerang as a Service Cloud customer using Fin for support.',
    href: '/preview/customers',
    cta: 'See their story',
  },
];

export const serviceFin = {
  title: 'The highest-performing Agent for customer service',
  body: 'Fin resolves 76% of customer queries on average, including complex ones that take up a team’s time today. Customers get instant service while the team stays in control of the experience.',
  cta: 'Learn more about Fin',
  href: 'https://www.salesforce.com/service/fin/',
  external: true,
};

export const serviceRoles = [
  {
    id: 'customers',
    title: 'AI Agents for Customers',
    body: 'Resolve customer questions instantly, around the clock, with autonomous AI.',
  },
  {
    id: 'reps',
    title: 'AI Agents for Service Reps',
    body: 'Give human reps context and next steps so they can close cases faster.',
  },
  {
    id: 'supervisors',
    title: 'AI Agents for Supervisors',
    body: 'Optimize operations with a real-time view of the team.',
  },
  {
    id: 'field',
    title: 'AI Agents for Field Teams',
    body: 'Turn reactive field operations into proactive service.',
  },
  {
    id: 'employees',
    title: 'AI Agents for Employees',
    body: 'Support every employee where they already work.',
  },
];

export const serviceIndustries = [
  {
    id: 'healthcare',
    title: 'Healthcare',
    body: 'Simplyhealth will multiply service and sales capacity with Agentforce.',
  },
  {
    id: 'banking',
    title: 'Banking',
    body: 'Agibank delivers frictionless service and growth with Agentforce.',
  },
  {
    id: 'retail',
    title: 'Retail',
    body: 'Pandora makes every online shopper feel like a gem with Agentforce.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    body: 'GE Appliances switches on instant, personalized service with Agentforce.',
  },
  {
    id: 'financial',
    title: 'Financial Services',
    body: 'Sammons Financial Group gives callers on-demand account support with Agentforce.',
  },
];

export const serviceGroups = [
  {
    id: 'customer',
    title: 'Customer Service',
    items: [
      {
        name: 'Fin',
        body: 'The highest-performing agent for customer service. Fast to deploy, and every customer gets an experience the team controls.',
      },
      {
        name: 'Self-Service',
        body: 'Deliver faster resolutions with 24/7 personalized support, whenever customers need an answer.',
      },
      {
        name: 'Customer Service Management',
        body: 'Drive efficiency across the cases, knowledge, and workflows a service team already runs.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact Center',
    items: [
      {
        name: 'Contact Center',
        body: 'Turn the contact center into an omni-channel engagement center, with every channel on one platform.',
      },
      {
        name: 'CCaaS Integrations',
        body: 'Unite cloud telephony and Salesforce CRM so calls resolve faster.',
      },
      {
        name: 'Digital Channels',
        body: 'Deliver personalized experiences across service channels.',
      },
    ],
  },
  {
    id: 'field',
    title: 'Field Service',
    items: [
      {
        name: 'Field Service and Operations',
        body: 'Boost front-line productivity with an end-to-end field service solution.',
      },
      {
        name: 'Asset Service Lifecycle Management',
        body: 'Maximize asset uptime by bringing customer and asset data together.',
      },
      {
        name: 'Visual Remote Assistant',
        body: 'Improve first-time fix rates with real-time remote service.',
      },
    ],
  },
  {
    id: 'employee',
    title: 'Employee Service',
    items: [
      {
        name: 'IT Service Cloud',
        body: 'Delight employees and empower IT teams with conversational IT support on one platform.',
      },
      {
        name: 'Service Cloud in Slack',
        body: 'Bring reps, experts, and AI agents together to solve hard cases where the conversation already happens.',
      },
    ],
  },
];

export const serviceNews = [
  {
    id: 'fin4',
    title: 'Introducing Fin 4: a step toward a fully agentic customer experience',
    href: 'https://www.salesforce.com/service/fin/',
    external: true,
  },
  {
    id: 'center',
    title: 'Introducing the agentic contact center: AI, channels, and CRM in one',
    href: '/preview/products/service/contact-center',
  },
  {
    id: 'it',
    title: 'IT Service Cloud',
    href: '/preview/products/service/it',
  },
  {
    id: 'state',
    title: 'The State of Service: AI Agents edition',
    href: '/preview/products/service/state-of-service',
  },
  {
    id: 'tour',
    title: 'Take a tour of the #1 AI CRM for service',
    href: 'https://www.salesforce.com/service/demos/crm-overview/',
    external: true,
  },
  {
    id: 'field',
    title: '57% of field service leaders say AI drives higher revenue',
    href: '/preview/products/service/field',
  },
];

export const serviceNextSteps = [
  {
    id: 'trial',
    title: 'Start your trial.',
    body: 'Try Service Cloud free for 30 days. No credit card and no installation.',
    cta: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/freetrial-service-ee/',
    external: true,
  },
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out.',
    cta: 'Request a call',
    href: '/preview/contact',
  },
  {
    id: 'news',
    title: 'Stay up to date.',
    body: 'Get research, industry insights, and product news.',
    cta: 'Sign up for newsletter',
    href: '/preview/newsletter',
  },
];

export const serviceFaqGroups = [
  {
    id: 'support',
    label: 'Customer Service & Support',
    items: [
      {
        id: 'what',
        question: 'What is customer service?',
        answer:
          'Customer service is the support offered before and after someone buys and uses a product. It helps people have an easier experience with the brand, which supports satisfaction and loyalty.',
        defaultOpen: true,
      },
      {
        id: 'software',
        question: 'What is customer service and support software?',
        answer:
          'It helps a business manage digital service interactions across channels, from self-service and phone to messaging and email. It includes features such as case management.',
      },
      {
        id: 'why',
        question: 'Why is customer service and support software so important?',
        answer:
          'It lets a business deliver support more efficiently, which raises satisfaction and loyalty. Teams can manage inquiries and track issues through to resolution.',
      },
      {
        id: 'support',
        question: 'What is customer support?',
        answer:
          'Customer support is the people and interactions that help someone using a product or service. That can mean answering a question, providing training, or troubleshooting an issue.',
      },
    ],
  },
  {
    id: 'operations',
    label: 'Knowledge & Incidents',
    items: [
      {
        id: 'knowledge',
        question: 'What is knowledge management?',
        answer:
          'Knowledge management means capturing, organizing, and distributing the information a support team needs, in a library that agents, technicians, and customers can reach.',
        defaultOpen: true,
      },
      {
        id: 'incident',
        question: 'What is incident management?',
        answer:
          'Incident management is a structured process support and operations teams use to respond to issues that disrupt normal service.',
      },
      {
        id: 'ticket',
        question: 'What is a support ticketing system?',
        answer:
          'A support ticketing system logs, organizes, and tracks customer inquiries so they can be resolved efficiently.',
      },
    ],
  },
];
