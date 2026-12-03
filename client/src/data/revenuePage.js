/**
 * Content for /products/revenue-management.
 * Copy follows the public Revenue Cloud page (December 2026).
 * Images are public files on wp.sfdcdigital.com.
 */

const shot = (file) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/${file}`;

export const revenueBanner = {
  text: 'Dreamforce Revenue Cloud Keynote: See the power of a single revenue engine in action.',
  label: 'Watch Now',
  href: 'https://www.salesforce.com/plus/experience/dreamforce_2026/series/sales_at_dreamforce_2026/episode/episode-s1e5',
  external: true,
};

export const revenueHero = {
  eyebrow: 'Revenue Cloud',
  icon: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/sales-revenue-icon.svg',
    alt: '',
  },
  title: 'Growth creates complexity. Your revenue engine shouldn’t.',
  body: 'Agents embedded in revenue workflows enforce the rules behind every deal — so what you sell is exactly what you invoice. Agents handle the busy work. Humans make the decisions.',
  primary: {
    label: 'Watch demo',
    href: 'https://www.salesforce.com/sales/demos/revenue-cloud-demo/',
    external: true,
  },
  secondary: {
    label: 'Watch AI demos',
    href: 'https://www.salesforce.com/sales/demos/ai-powered-revenue-management/',
    external: true,
  },
};

export const revenueEngine = {
  title: 'One revenue engine. Your revenue context. Any experience.',
  body: 'A trusted, agentic platform that unifies pricing, quoting, contracting, and billing on a single data model — so intelligence, execution, and governance work on any surface, not just the Salesforce UI.',
};

export const revenueGroups = [
  {
    id: 'quote',
    title: 'Configure, price, and quote from anywhere.',
    links: [
      {
        label: 'Watch quoting demo',
        href: 'https://www.salesforce.com/sales/demos/agentforce-for-quoting-demo/',
        external: true,
      },
      {
        label: 'Watch configurator demo',
        href: 'https://www.salesforce.com/sales/demos/agentforce-revenue-management-configurator/',
        external: true,
      },
    ],
    items: [
      {
        id: 'quoting',
        name: 'Automatic Quoting with Agentforce',
        body: 'Help sellers create accurate quotes quickly with guided tools and clear workflows. Instantly generate, update, and send a quote with Agentforce. Protect revenue with product bundling and rules that keep pricing correct, and suggest upgrades and add-ons.',
        image: {
          src: shot('automatic-quoting-with-agentforce.jpg'),
          alt: 'Agentforce applying a discount to a newly created business quote.',
        },
      },
      {
        id: 'catalog',
        name: 'Unified Product Catalog and Pricing',
        body: 'Reduce SKU proliferation and expose products across channels with one attribute-based catalog. Integrate with PIM, PLM, and ERP, then invoke a configurable pricing engine anywhere in the process.',
        image: {
          src: shot('unified-product-catalog-and-pricing.jpg'),
          alt: 'Product Catalog Management with Constraint Builder and a calculation selected.',
        },
      },
      {
        id: 'configurator',
        name: 'Product Configurator',
        body: 'Define the rules that help sellers build accurate quotes for complex products. Use point-and-click tools or code to customize the experience so reps can get quotes out the door.',
        image: {
          src: shot('product-configurator.jpg'),
          alt: 'Constraint Builder and Configurator while a product is being configured.',
        },
      },
    ],
  },
  {
    id: 'insights',
    title: 'Fuel growth with real-time account insights.',
    items: [
      {
        id: 'assets',
        name: 'Asset Lifecycle Management',
        body: 'Manage the products, services, and entitlements a customer owns across the lifecycle. Amend, renew, or cancel anytime, track ARR and NRR, and notify customers when something changes.',
        image: {
          src: shot('asset-lifecycle-management.jpg'),
          alt: 'Account dashboard with active assets, upcoming renewals, and monthly spend.',
        },
      },
      {
        id: 'amendments',
        name: 'Amendments, Renewals, and Cancellations',
        body: 'Give reps a clear view of each customer and everything they own, including quantities and pricing. Amend live deals while keeping one source of truth across the customer lifecycle.',
        image: {
          src: shot('amendments-renewals-and-cancellations.jpg'),
          alt: 'Managed Assets table with product details, pricing, and billing schedules.',
        },
      },
      {
        id: 'subscriptions',
        name: 'Subscription Management',
        body: 'See monthly recurring revenue, quantities, and asset-level changes for every account. Forecast with confidence, spot churn risk, and find upsell potential.',
        image: {
          src: shot('subscription-management.jpg'),
          alt: 'Asset Actions dashboard with monthly recurring revenue and an upsell event.',
        },
      },
    ],
  },
  {
    id: 'contracts',
    title: 'Manage the entire contract lifecycle on CRM.',
    items: [
      {
        id: 'creation',
        name: 'Contract Creation and Updates',
        body: 'Go from opportunity to quote to contract without leaving CRM. Reps create and update contracts at any stage, and legal teams manage templates and clause libraries sellers can use.',
        image: {
          src: shot('contact-creation-and-updates.jpg'),
          alt: 'Contract lifecycle screen with CPQ Proposal selected to generate a contract.',
        },
      },
      {
        id: 'redlining',
        name: 'Accelerated Contract Redlining and Changes',
        body: 'Simplify negotiations with preapproved templates, AI-assisted clause generation and redlining, automated approvals, and e-signature.',
        image: {
          src: shot('accelerated-contract-redlining-and-changes.jpg'),
          alt: 'Contract draft changing payment terms from net 30 days to net 45 days.',
        },
      },
      {
        id: 'processes',
        name: 'Streamlined Contract Processes',
        body: 'Manage every contracting touchpoint from CRM. Kick off review and approval from the opportunity, track obligations, and give each team the permissions it needs.',
        image: {
          src: shot('touchpoint-and-obligation-support.jpg'),
          alt: 'Contract prepared for signature with the signer name already filled in.',
        },
      },
    ],
  },
  {
    id: 'orders',
    title: 'Orchestrate the perfect order.',
    items: [
      {
        id: 'automation',
        name: 'Order Automation',
        body: 'Break commercial orders into technical fulfillment orders on a design canvas. Orchestration plans adapt in real time and connect to downstream systems.',
        image: {
          src: shot('order-automation.jpg'),
          alt: 'Fulfillment Plan Viewer with a quality check marked complete.',
        },
      },
      {
        id: 'fallout',
        name: 'Reduced Order Fallout',
        body: 'Keep sales, order management, and finance aligned so teams spend less time on manual fixes and still meet service-level agreements.',
        image: {
          src: shot('reduced-order-fallout.jpg'),
          alt: 'Ship to Customer task marked overdue beside a completed software provisioning task.',
        },
      },
      {
        id: 'downstream',
        name: 'Downstream Process Initiation',
        body: 'Start fulfillment, compensation, revenue recognition, and billing from the order. Workflows respond to events and exceptions with rules for each part of the order.',
        image: {
          src: shot('downstream-process-initiation.jpg'),
          alt: 'Fulfillment plan with shipping complete and installation marked failed.',
        },
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Take confident action with revenue analytics.',
    items: [
      {
        id: 'pricing',
        name: 'Pricing Analytics',
        body: 'Monitor revenue, cost, margin, and margin percentage. See pricing performance, customer and product profitability, and margin trends.',
        image: {
          src: shot('pricing-analytics.jpg'),
          alt: 'Tableau Next pricing dashboard with current revenue and current margin.',
        },
      },
      {
        id: 'subscription-analytics',
        name: 'Subscription Revenue Analytics',
        body: 'See recurring revenue metrics such as MRR, ARR, and renewal retention. Forecast revenue, track customer health, and find growth opportunities.',
        image: {
          src: shot('subscription-revenue-analytics.jpg'),
          alt: 'Subscription revenue dashboard with MRR, active subscriptions, and booking revenue.',
        },
      },
      {
        id: 'order-analytics',
        name: 'Order Analytics',
        body: 'Find task delays, reduce order fallout, and keep fulfillment on time across individual orders and the whole operation.',
        image: {
          src: shot('order-analytics.jpg'),
          alt: 'Orders dashboard showing total orders and delayed orders.',
        },
      },
      {
        id: 'billing',
        name: 'Billing Analytics',
        body: 'Watch revenue recognition, days sales outstanding, and invoice health so finance can spot risk and keep reporting accurate.',
        image: {
          src: shot('billing-analytics-2.jpg'),
          alt: 'Billing dashboard with invoice failure rate and average invoice age.',
        },
      },
    ],
  },
];

export const revenueRelated = [
  {
    id: 'sales',
    name: 'Sales Cloud',
    body: 'Max out efficiency with better automation, data, and intelligence.',
    label: 'Learn more',
    href: '/products/sales',
  },
  {
    id: 'billing',
    name: 'Revenue Cloud Billing',
    body: 'Collect cash faster with a flexible billing engine that supports any charge type or payment schedule.',
    label: 'Learn more',
    href: '/preview/products/revenue-management/billing',
  },
  {
    id: 'performance',
    name: 'Sales Performance Management',
    body: 'Unlock peak performance with automation and insights from sales planning through execution.',
    label: 'Learn more',
    href: '/preview/products/revenue-management/performance',
  },
  {
    id: 'prm',
    name: 'Partner Relationship Management',
    body: 'Drive partner revenue by building personalized experiences for your partners.',
    label: 'Learn more',
    href: '/preview/products/revenue-management/prm',
  },
];

export const revenuePricing = {
  title: 'Get started with Revenue Cloud.',
  body: 'Find the right Revenue Cloud edition for your business needs.',
  label: 'View detailed pricing',
  href: 'https://www.salesforce.com/sales/revenue-lifecycle-management/pricing/',
  external: true,
};

export const revenueStories = [
  {
    id: 'genius',
    company: 'Genius Sports',
    quote:
      'Our opportunity-to-cash process was really starting to struggle. The messy middle may as well have been written specifically about our business. We needed to swarm on the friction and deliver for our commercial users.',
    name: 'Andy Gammon',
    role: 'Vice President of Information Technology, Genius Sports',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/genius-sports-customer-story.png',
      alt: 'Genius Sports customer story',
    },
    label: 'Read the story',
    href: 'https://www.salesforce.com/customer-stories/genius-sports/',
    external: true,
  },
  {
    id: 'admed',
    company: 'AdMed, Inc.',
    quote:
      'Salesforce Revenue Cloud is transforming the way we do business. We’re piloting the new quoting agent, and we expect it to cut manual work, accelerate deal cycles, and get quotes to clients faster. It’s about unlocking more closed-won opportunities and scaling smarter.',
    name: 'Bill Francy',
    role: 'President of Client Services, AdMed, Inc.',
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/10/bill-francy-headshot.png',
      alt: 'Bill Francy, President of Client Services, AdMed, Inc.',
    },
    label: 'Read the story',
    href: 'https://www.salesforce.com/news/stories/agentforce-for-revenue-announcement/',
    external: true,
  },
];

export const revenuePartners = {
  title: 'Get the most out of your Revenue Lifecycle Management software with partner apps and experts.',
  body: 'Accelerate revenue growth with thousands of prebuilt and consultant offerings on AgentExchange.',
  label: 'Check them out today',
  href: 'https://www.salesforce.com/agentforce/agentexchange/',
  external: true,
  logos: [
    {
      name: 'Cognizant',
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/05/cognizant.jpg',
    },
    {
      name: 'PwC',
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/04/pwc.jpg',
    },
    {
      name: 'Deloitte',
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/04/logowall-sales-deloitte-logo.png',
    },
    {
      name: 'Accenture',
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/04/logowall-sales-accenture-logo.png',
    },
    {
      name: 'Neocol',
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/04/neocol.jpg',
    },
  ],
};

export const revenueCommunity = {
  title: 'Join the Salesblazer Community',
  body: 'Looking to meet and learn from fellow sales professionals? The Salesblazer Community is the place for that.',
  label: 'Sign up on Slack',
  href: 'https://www.salesforce.com/joinsalesblazer',
  external: true,
};

export const revenueLearning = [
  {
    id: 'foundations',
    title: 'Revenue Lifecycle Management Foundations',
    href: 'https://trailhead.salesforce.com/content/learn/modules/revenue-lifecycle-management-foundations',
    external: true,
    label: 'Start the module',
  },
  {
    id: 'pricing',
    title: 'Salesforce Pricing: Quick Look',
    href: 'https://trailhead.salesforce.com/content/learn/modules/salesforce-pricing-quick-look',
    external: true,
    label: 'Start the module',
  },
  {
    id: 'configuration',
    title: 'Product Configuration with Revenue Cloud',
    href: 'https://trailhead.salesforce.com/content/learn/modules/product-configuration-with-revenue-cloud',
    external: true,
    label: 'Start the module',
  },
];

export const revenueResources = [
  {
    id: 'q2c',
    eyebrow: 'Playbook',
    title: 'Learn 6 Ways to Speed Up Quote-to-Cash',
    label: 'Download the e-book',
    href: 'https://www.salesforce.com/sales/resources/quote-to-cash-playbook/',
    external: true,
  },
  {
    id: 'cpq',
    eyebrow: 'E-book',
    title: '4 Steps to Your Best-Fit CPQ Solution',
    label: 'Get the report',
    href: 'https://www.salesforce.com/sales/resources/find-the-right-cpq-solution/',
    external: true,
  },
  {
    id: 'finance',
    eyebrow: 'Report',
    title: 'Discover the Latest Trends in Finance',
    label: 'Get the report',
    href: 'https://www.salesforce.com/sales/resources/cfo-priorities-report/',
    external: true,
  },
  {
    id: 'gartner',
    eyebrow: 'Report',
    title: 'See why Salesforce is a Leader',
    label: 'Get the report',
    href: 'https://www.salesforce.com/sales/resources/gartner-magic-quadrant-cpq/',
    external: true,
  },
];

export const revenueNextSteps = [
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out faster.',
    label: 'Request a call',
    href: 'https://www.salesforce.com/sales/contact/sales-revenue-contact/',
    external: true,
  },
  {
    id: 'learning',
    title: 'Start your learning.',
    body: 'Complete free Trailhead modules to get hands-on with Revenue Cloud.',
    label: 'Explore our trails',
    href: 'https://trailhead.salesforce.com/content/learn/trails/explore-revenue-cloud-fundamentals/',
    external: true,
  },
  {
    id: 'newsletter',
    title: 'Stay up to date.',
    body: 'Get the latest research, industry insights, and product news delivered to your inbox.',
    label: 'Sign up for newsletter',
    href: 'https://www.salesforce.com/form/other/salesblazer-newsletter/',
    external: true,
  },
];

export const revenueFaqTopics = [
  {
    id: 'rlm',
    label: 'Revenue Lifecycle Management',
    items: [
      {
        id: 'what',
        question: 'What is Revenue Lifecycle Management software?',
        answer:
          'It helps businesses launch flexible revenue models and manage customer relationships by automating work across the product-to-cash lifecycle on CRM.',
      },
      {
        id: 'features',
        question: 'Key features of revenue lifecycle management software',
        answer:
          'Platforms usually include quote-to-cash integrations, analytics, automation, and contract lifecycle management. CPQ connects to the tools you already use, and more advanced platforms use AI for repetitive tasks.',
      },
      {
        id: 'benefits',
        question: 'What are the benefits of Revenue Lifecycle Management software?',
        answer:
          'Teams get speed to launch and optimize revenue streams, lower operating cost, and automation at scale. Together those benefits support profitable growth.',
      },
      {
        id: 'choose',
        question: 'How do I choose the right Revenue Lifecycle Management software?',
        answer:
          'Look at functionality, ease of use, scalability, how it connects to other systems, and the return you expect.',
      },
      {
        id: 'align',
        question: 'How does RLM software help sales and finance teams align?',
        answer:
          'Sales, finance, legal, and operations share one platform and one source of truth. That visibility improves decisions, and AI can speed up data collection and reporting.',
      },
      {
        id: 'leakage',
        question: 'How does RLM software reduce revenue leakage?',
        answer:
          'One platform automates billing, invoicing, and contract work so fewer inaccuracies slip through and less revenue is left on the table.',
      },
    ],
  },
  {
    id: 'revops',
    label: 'Revenue Operations',
    items: [
      {
        id: 'revops',
        question: 'What is Revenue Operations (RevOps)?',
        answer:
          'RevOps is a B2B function that brings marketing, sales, service, customer success, and finance around shared goals: price for conversion and margin, reduce leakage, and use customer data to find new revenue.',
      },
      {
        id: 'recognition',
        question: 'What is revenue recognition?',
        answer:
          'Revenue recognition records revenue when it is earned, which is not always the same moment cash is collected.',
      },
      {
        id: 'optimization',
        question: 'What is revenue optimization?',
        answer:
          'It is the work of growing revenue by improving pricing, sales tactics, and how you acquire and keep customers.',
      },
      {
        id: 'why',
        question: 'Why is revenue optimization important?',
        answer:
          'It helps a business find growth while capturing the value of what it sells, which supports a stronger position in the market.',
      },
      {
        id: 'recurring',
        question: 'What is recurring revenue?',
        answer:
          'Recurring revenue is income expected from customers who pay on a schedule for ongoing access to a product or service, such as a subscription.',
      },
      {
        id: 'clm',
        question: 'What is contract lifecycle management (CLM)?',
        answer:
          'CLM is how a company manages a contract from creation through execution and renewal so agreements stay efficient, compliant, and visible.',
      },
    ],
  },
];
