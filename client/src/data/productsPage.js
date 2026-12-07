/**
 * Complete Salesforce Products overview page data.
 * Extracted verbatim from live https://www.salesforce.com/in/products/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const wpCdn = 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4';

export const productsSubnav = {
  brand: 'Salesforce Products',
  brandHref: '/products',
  logo: 'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-no-type-logo.svg',
  links: [
    { id: 'overview', label: 'Overview', href: '/products', active: true },
    {
      id: 'new',
      label: 'New to Salesforce',
      items: [
        { label: 'What is CRM?', href: '/crm/what-is-crm' },
        { label: 'Small Business Solutions', href: '/small-business' },
        { label: 'Starter Suite', href: '/small-business/starter' },
        { label: 'Product Pricing', href: '/pricing' },
      ],
    },
    {
      id: 'ai',
      label: 'AI Resources',
      items: [
        { label: 'Explore Agentforce', href: '/products/agentforce' },
        { label: 'How Agentforce Works', href: '/products/agentforce/how-it-works' },
        { label: 'Why Agentforce?', href: '/products/agentforce/why' },
        { label: 'Agentforce Use Cases', href: '/products/agentforce/use-cases' },
      ],
    },
    {
      id: 'updates',
      label: 'Product Updates',
      items: [
        { label: 'Salesforce Platform', href: '/products/platform' },
        { label: 'Data 360', href: '/products/data' },
        { label: 'Tableau Analytics', href: '/products/analytics' },
        { label: 'Slack', href: '/products/slack' },
      ],
    },
  ],
  ctaLabel: 'Take guided tour',
  ctaHref: 'https://www.salesforce.com/in/products/demos/interactive-portfolio/?d=pb',
};

export const productsHero = {
  titleLead: 'The only AI platform built on',
  titleAccent: '25+ years of customer success',
  body: 'Every agent you deploy on Salesforce runs on your data, your workflows, and your customer history — not standalone AI. Bring together humans, agents, apps, and data on one platform, so agents don’t sit on top of your business. They work alongside your people.',
  tourLabel: 'Take guided tour',
  tourHref: 'https://www.salesforce.com/in/products/demos/interactive-portfolio/?d=pb',
  jumpLabel: 'Jump to products',
  jumpHref: '#products-list',
  desktopBg: `${wpCdn}/2026/04/Group-2147232153-3.png?resize=1536,481`,
  mobileBg: `${wpCdn}/2026/04/03-Mobile-Bkgd-1536x2152-1.webp?resize=1462,2048`,
};

export const audienceSection = {
  headingStart: 'Salesforce ',
  headingAccent: 'delivers value fast',
  headingEnd: ' for companies of all sizes',
  tabs: [
    {
      id: 'emerging',
      label: 'Emerging Businesses',
      heading: 'Explore success stories from market pioneers.',
      ctaLabel: 'Explore all stories',
      ctaHref: '/customer-stories',
      logos: [
        {
          name: 'Engine',
          href: 'https://www.salesforce.com/in/customer-stories/engine/',
          src: `${wpCdn}/2026/02/hp__earnings-engine-logo.webp`,
        },
        {
          name: 'Good360',
          href: 'https://www.salesforce.com/in/customer-stories/good360/',
          src: `${wpCdn}/2025/09/good360-logo-eyebrow.png`,
        },
        {
          name: 'Precina',
          href: 'https://www.salesforce.com/in/customer-stories/precina/',
          src: `${wpCdn}/2024/12/Precina@3x.png`,
        },
        {
          name: 'reMarkable',
          href: 'https://www.salesforce.com/in/customer-stories/remarkable/',
          src: `${wpCdn}/2025/08/Logo-320x180-reMarkable.png`,
        },
      ],
    },
    {
      id: 'enterprise',
      label: 'Enterprise Businesses',
      heading: 'See how we help leading enterprises succeed.',
      ctaLabel: 'Explore all stories',
      ctaHref: '/customer-stories',
      logos: [
        {
          name: 'PepsiCo',
          href: 'https://www.salesforce.com/in/customer-stories/pepsico/',
          src: `${wpCdn}/2025/09/PepsiCo-eyebrow.svg`,
        },
        {
          name: 'Pandora',
          href: 'https://www.salesforce.com/in/customer-stories/pandora/',
          src: `${wpCdn}/2026/04/Pandora-logo.png`,
        },
        {
          name: 'Williams Sonoma',
          href: 'https://www.salesforce.com/in/news/press-releases/2025/10/14/williams-sonoma-inc-agentforce-customer-support/',
          src: `${wpCdn}/2026/04/ckohp__logo-williamssonoma.png`,
        },
        {
          name: 'MrBeast',
          href: 'https://www.salesforce.com/in/customer-stories/mrbeast/',
          src: `${wpCdn}/2026/04/ckohp__logo-mrbeast.png`,
        },
      ],
    },
  ],
};

export const platformShowcase = {
  heading: 'Meet Agentforce 360. A single, open platform for the Agentic Enterprise.',
  image: `${wpCdn}/2026/04/marquee-salesforce-products-marquee.webp?resize=1536,865`,
  imageAlt: 'Agentforce 360 unified platform visual showcase',
};

export const systemPillars = [
  {
    id: 'engagement',
    eyebrow: 'System of Engagement',
    title: 'Give employees one place to coordinate with agents',
    body: 'Slack is where humans ask questions and agents take action. And with Slackbot, everyone gets a personal AI assistant that knows your company’s data, policies, and history.',
    image: `${wpCdn}/2026/04/Image-4_1x1-No-Bkgd.webp?resize=1024,1024`,
    imageAlt: 'Slack and Slackbot connecting employees with AI agents',
    imageSide: 'right',
    primary: { label: 'Dive into Slack', href: '/products/slack' },
    secondary: {
      label: 'Watch demo',
      href: 'https://www.salesforce.com/in/form/demo/slack/?d=pb',
      external: true,
    },
  },
  {
    id: 'agency',
    eyebrow: 'System of Agency',
    title: 'Build, deploy, and govern enterprise-grade agents with confidence',
    body: 'Create agents your way — with clicks, code, or both. Then deploy with confidence: Agentforce gives IT the security controls, monitoring, and management tools to scale AI across your entire organisation.',
    image: `${wpCdn}/2026/04/Image-7Alt_1x1-1.webp?resize=1024,1024`,
    imageAlt: 'Agentforce enterprise agent builder and governance tools',
    imageSide: 'left',
    primary: { label: 'Build with Agentforce', href: '/products/agentforce' },
    secondary: {
      label: 'Watch demo',
      href: 'https://www.salesforce.com/in/agentforce/demos/overview/?d=pb',
      external: true,
    },
  },
  {
    id: 'work',
    eyebrow: 'System of Work',
    title: 'Where teams work, agents work too — closing deals, resolving cases, driving revenue',
    body: 'Customer 360 apps help agents and humans drive end-to-end value for every line of business — front office and back — from sales, service, and marketing to supply chain, finance, and operations.',
    image: `${wpCdn}/2026/04/image_5_1x1_no_bkgd_1x.webp?resize=1024,1024`,
    imageAlt: 'Customer 360 apps across sales, service, marketing, and operations',
    imageSide: 'right',
    primary: { label: 'Discover Customer 360', href: '/crm' },
    secondary: {
      label: 'Take guided tour',
      href: 'https://www.salesforce.com/in/products/demos/interactive-portfolio/?d=pb',
      external: true,
    },
  },
  {
    id: 'context',
    eyebrow: 'System of Context',
    title: 'Turn fragmented data into trusted context for humans and agents',
    bodyPrefix: 'With Data 360 and ',
    bodyLink: { label: 'Informatica', href: '/products/platform/informatica' },
    bodySuffix:
      ', data from across systems is unified with Zero Copy integration — eliminating data silos and ensuring every decision is grounded in real-time context.',
    image: `${wpCdn}/2026/04/Image-6Alt_1x1-No-Bkgd-2.webp?resize=1024,1024`,
    imageAlt: 'Data 360 and Informatica Zero Copy data unification',
    imageSide: 'left',
    primary: { label: 'Explore Data 360', href: '/products/data' },
    secondary: {
      label: 'Watch demo',
      href: 'https://www.salesforce.com/in/form/data/data-cloud-explainer/?d=pb',
      external: true,
    },
  },
];

export const catalogSection = {
  headingLead: 'All Salesforce products. ',
  headingAccent: 'One deeply unified platform.',
  ctaLabel: 'Watch product demos',
  ctaHref: 'https://www.salesforce.com/in/products/demos/',
  products: [
    {
      name: 'Agentforce',
      href: '/products/agentforce',
      icon: `${wpCdn}/2024/09/icon-agentforce.svg`,
    },
    {
      name: 'Data 360',
      href: '/products/data',
      icon: `${wpCdn}/2024/06/icon-data-cloud.svg`,
    },
    {
      name: 'Salesforce Platform',
      href: '/products/platform',
      icon: `${wpCdn}/2024/06/icon-platform.svg`,
    },
    {
      name: 'Agentforce Sales',
      href: '/products/sales',
      icon: `${wpCdn}/2024/06/icon-sales.svg`,
    },
    {
      name: 'Agentforce Revenue Operations',
      href: '/products/revenue-management',
      icon: `${wpCdn}/2025/05/sales-revenue-cloud-icon.png`,
    },
    {
      name: 'Agentforce Service',
      href: '/products/service',
      icon: `${wpCdn}/2024/06/icon-service.svg`,
    },
    {
      name: 'Agentforce Field Service',
      href: '/products/field-service',
      icon: `${wpCdn}/2025/04/field-service-icon.svg`,
    },
    {
      name: 'Agentforce Marketing',
      href: '/products/marketing',
      icon: `${wpCdn}/2024/06/icon-marketing.svg`,
    },
    {
      name: 'Agentforce Commerce',
      href: '/products/commerce',
      icon: `${wpCdn}/2024/06/icon-commerce.svg`,
    },
    {
      name: 'Tableau',
      href: '/products/analytics',
      icon: `${wpCdn}/2024/06/icon-tableau.svg`,
    },
    {
      name: 'MuleSoft',
      href: '/products/platform/mulesoft',
      icon: `${wpCdn}/2024/06/icon-mulesoft.svg`,
    },
    {
      name: 'Slack',
      href: '/products/slack',
      icon: `${wpCdn}/2024/06/icon-slack.svg`,
    },
    {
      name: 'Net Zero Cloud',
      href: '/net-zero',
      icon: `${wpCdn}/2024/06/icon-net-zero.svg`,
    },
    {
      name: 'Small Business',
      href: '/small-business',
      icon: `${wpCdn}/2024/06/icon-small-business.svg`,
    },
    {
      name: 'Partners',
      href: '/partners',
      icon: `${wpCdn}/2024/06/icon-partner-apps.svg`,
    },
    {
      name: 'Customer Success',
      href: '/customer-success',
      icon: `${wpCdn}/2024/06/icon-cust-success.svg`,
    },
    {
      name: 'Heroku',
      href: '/products/platform/heroku',
      icon: `${wpCdn}/2024/06/icon-heroku.svg`,
    },
  ],
};

export const g2Promo = {
  heading: 'Voted #1 Best Software Company on G2',
  body: 'Thank you for ranking us the #1 Grid® leader in 211 categories, with 93,075 reviews and an average 4.4-star rating.',
  ctaLabel: 'Find out more',
  ctaHref: 'https://www.g2.com/sellers/salesforce',
  image: `${wpCdn}/2026/04/promo-g2-2026-5.jpg?resize=1024,1024`,
  imageAlt: 'G2 2026 Best Software Company #1 recognition badge',
};

export const allInOnePromo = {
  heading: 'Get started with an all-in-one CRM',
  body: 'Connect marketing, sales, service, and commerce on one platform and boost collaboration in Slack with an easy-to-use suite that adapts to your needs.',
  ctaLabel: 'Start for free',
  ctaHref: '/get-started',
  image: `${wpCdn}/2026/04/Image-3_1x1-No-Bkgd.webp?resize=1024,1024`,
  imageAlt: 'Trailblazers succeeding with Salesforce all-in-one CRM',
};

export const starterSuitePromo = {
  heading: 'Get started with the all-in-one CRM for small businesses.',
  body: 'Grow faster with the #1 AI CRM designed for small businesses in any industry. Connect marketing, sales, service, and commerce on one platform and boost collaboration in Slack with an easy-to-use suite that adapts to your needs.',
  ctaLabel: 'Try Starter Suite for free',
  ctaHref: '/get-started',
  image: `${wpCdn}/2025/03/starter-suite-promo.webp?resize=768,768`,
  imageAlt: 'Salesforce Starter Suite CRM for small businesses',
};

export const productsFaq = [
  {
    id: 'digital-labour',
    question: 'What is digital labour?',
    defaultOpen: true,
    paragraphs: [
      [
        { text: 'Digital labour', href: '/products/agentforce' },
        ' refers to technologies (such as AI automation and AI agents) that mimic human decision-making and cognitive abilities. It powers everything from lead nurturing to 24/7 customer support to campaign generation — extending human capacity at speeds and scales no human-only workforce can match.',
      ],
    ],
  },
  {
    id: 'agentic-enterprise',
    question: 'What is an Agentic Enterprise and what does it mean for my business?',
    paragraphs: [
      [
        'An ',
        { text: 'Agentic Enterprise', href: '/products/agentforce' },
        ' is a company where humans and AI agents collaborate seamlessly. Employees are enhanced by digital labour to boost productivity, unlock insights, drive results, and strengthen every customer relationship through trusted, data-driven experiences. This requires a deeply unified platform to deliver efficiencies that scale and customer success that lasts.',
      ],
    ],
  },
  {
    id: 'agentic-era',
    question: 'What is the agentic era?',
    paragraphs: [
      [
        'The agentic era is a turning point in how work gets done. For the first time, AI doesn’t just respond to queries or perform simple repetitive tasks — it’s evolved to reason, adapt, and handle cognitive work once reserved for people. Employees gain digital partners that think, learn, and act alongside them — driving faster decisions, more personalised customer experiences, and productivity at a scale a human-only workforce could never achieve.',
      ],
    ],
  },
  {
    id: 'become-agentic',
    question: 'How can my business become an Agentic Enterprise?',
    paragraphs: [
      [
        'Becoming an Agentic Enterprise starts with a clear vision and team alignment around your goals. From there, identify your initial high-impact use cases, transform your existing processes for humans and agents to work together, and build a trusted, unified data foundation that provides a single source of truth for every decision.',
      ],
    ],
  },
  {
    id: 'ai-agent',
    question: 'What is an AI agent?',
    paragraphs: [
      [
        'An ',
        { text: 'AI agent', href: '/products/agentforce/how-it-works' },
        ' is an intelligent reasoning application that can use data and large language models to conduct planning, task execution and conversations. An agent takes action based on a trigger, which can be changes in data, conversations and scheduled automations. It then uses that trigger to determine a plan of action. The plan of action is determined by the predefined topics assigned to an agent. A topic is a job to be done, complete with the instructions and set of actions the agent can execute to achieve that goal. The agent then reasons through the query, selects a relevant topic, selects the action to take and gathers the data required to execute. Agentforce is the platform where IT teams can define the following parameters for their AI agents.',
      ],
    ],
  },
  {
    id: 'customer-360',
    question: 'Is Customer 360 a product?',
    paragraphs: [
      [
        'Customer 360 is not one specific product; it’s an end state we help our customers achieve by using the breadth of our portfolio. We offer apps for virtually every team within your organisation, which means everyone — your employees and AI agents — can take action on a 360-degree view and is united around the customer to manage and grow customer relationships.',
      ],
    ],
  },
  {
    id: 'silos',
    question:
      'How does Salesforce create a 360-degree view of my customer if our data is living in silos and disparate systems?',
    paragraphs: [
      [
        'Disconnected data is a top barrier to great customer and employee experiences. Too often it sits in disconnected silos, cut off from the trusted source of truth your organisation needs. The answer is ',
        { text: 'Data 360', href: '/products/data' },
        ', which unifies all your data from any source into a comprehensive, trusted view of your business. ',
        { text: 'MuleSoft', href: '/products/platform/mulesoft' },
        ', the world’s #1 integration and API platform, connects data from anywhere (yes, even mainframes) so you can unite all your islands of data to get a complete view of your customers and business. And with our ',
        { text: 'Zero Copy Partner Network', href: '/products/data/connectivity' },
        ', organisations can easily connect and use all their data within the ',
        { text: 'Salesforce Platform', href: '/products/platform' },
        ' without needing to move or copy data between platforms.',
      ],
      [
        'Once your data is unified, ',
        { text: 'Tableau', href: '/products/analytics' },
        ' helps to explore data, uncover patterns, and act on insights across your business. Together, our data solutions give employees and agents governed real-time intelligence — ensuring they only access the data they’re authorised to use — while still enabling more personalised experiences at every touchpoint.',
      ],
    ],
  },
  {
    id: 'what-is-agentforce',
    question: 'What is Agentforce?',
    paragraphs: [
      [
        { text: 'Agentforce', href: '/products/agentforce' },
        ' is Salesforce’s groundbreaking suite of customisable agents and tools, deeply integrated with the ',
        { text: 'Salesforce Platform', href: '/products/platform' },
        ' that helps companies build, customise, and deploy autonomous agents to support employees and customers. With Agentforce, you can get out-of-the-box templates for quickly building and customising AI agents that meet specific business requirements. These agents can also be personalised using familiar Salesforce tools, including prompt templates, Flows, and Apex. Agents are able to carry out business tasks using a company’s CRM data, external data, and metadata while adhering to strict privacy and security guidelines and action guardrails. Because these agents are completely integrated with your Customer 360 apps across sales, service, marketing, commerce, and more, they can seamlessly hand off to employees right in the flow of work. You can collaborate with your agents as a true extension of your team in any Salesforce app, partner app, or custom app you build.',
      ],
    ],
  },
  {
    id: 'crm-without-ai',
    question:
      'I’m just looking to get started with CRM and don’t think I need AI solutions yet. Is Salesforce right for me?',
    paragraphs: [
      [
        'Yes. Our CRM apps are designed to meet you exactly where you are today and help you embrace the latest technologies. Some organisations may just need one of our market-leading CRM solutions to support a single department or business goal, while others may benefit from connecting more of their teams and data on an AI-powered CRM platform to manage customer relationships more holistically.',
      ],
    ],
  },
  {
    id: 'results',
    question: 'How do I know Salesforce can deliver results for my business?',
    paragraphs: [
      [
        'We’re proud of the results our customers see with Salesforce. But you don’t have to take our word for it. A customer survey completed in August 2025 revealed 97% of our customers achieved positive ROI with Salesforce and 98% were satisfied with Salesforce. On average, customers report a 34% faster response to customers, 33% faster decision-making, 33% faster collaboration, and 34% increase in employee productivity, among other metrics, across their entire Salesforce implementation. Read our ',
        { text: 'customer success stories', href: '/customer-stories' },
        ' to learn more about the value Salesforce provides.',
      ],
    ],
  },
  {
    id: 'pricing',
    question: 'How is Salesforce priced?',
    paragraphs: [
      ['We offer a variety of pricing options for our customers, including:'],
      [
        'Starter Suite, Pro Suite, or Foundation Suites: When you select a suite, you get a bundle of some of our most popular features in one package to create a Customer 360 out of the box across sales, service, marketing, commerce, and Data 360. Starter Suite is great for startups, whereas Foundations provides a more robust set of features for more established businesses.',
      ],
      [
        'Add-ons: Each add-on you select helps you to customise your CRM solution to get exactly what your organisation needs. We offer add-ons with different tiers of functionality, which is similar to how our editions have varying levels of functionality for most products.',
      ],
      [
        'To learn more, please visit the ',
        { text: 'Salesforce Product Pricing', href: '/pricing' },
        ' page.',
      ],
    ],
  },
  {
    id: 'ai-included',
    question: 'Is AI included in all Salesforce apps and solutions?',
    paragraphs: [
      [
        'Customers must purchase product-specific add-ons to take advantage of Agentforce and other generative AI capabilities embedded within Salesforce clouds. However, many predictive AI features are offered as add-ons to our standard cloud editions. ',
        { text: 'Get in touch', href: '/contact' },
        ' with our sales team to learn more.',
      ],
    ],
  },
  {
    id: 'integrations',
    question: 'Does Salesforce integrate with other applications? How?',
    paragraphs: [
      [
        'Salesforce CRM apps are deeply integrated, as they operate from one core platform with one metadata framework that creates a common language across apps. This means you can customise something in one app — for example, a customised object specific to your business like a “pet name” for an animal hospital or a “vehicle” for a car dealership — and that same customisation can appear across every other app, automatically. In addition, Salesforce is open to external apps and technologies by design, because we never want to box our customers into solutions. Our platform is built to provide a seamless back-end experience with any external partner, model, data store or productivity suite you currently use. We also operate a robust SaaS marketplace, AgentExchange, where partners build customised apps to extend your use of Salesforce.',
      ],
      [
        'You can also integrate any system with Salesforce thanks to MuleSoft, the world’s #1 integration and API platform owned and operated by Salesforce. With the MuleSoft Anypoint Platform™, you can connect any system, application, data and device to unleash the full power of the #1 AI CRM.',
      ],
      [
        'And we know how important unified data is to trusted AI, so we make it easy to bring in any external data to Salesforce with our ',
        { text: 'Zero Copy Partner Network', href: '/products/data/connectivity' },
        '. Zero copy enables organisations to easily connect and use all of their data within the Salesforce Platform without needing to move or copy data between platforms. Learn more about zero copy ',
        { text: 'here', href: '/products/data/how-it-works' },
        '.',
      ],
    ],
  },
  {
    id: 'public-ai-diff',
    question: 'How are Salesforce AI solutions different from public generative AI models?',
    paragraphs: [
      [
        'Public generative AI models can do amazing things, but the model learns from everything you enter into your prompts. That’s why enterprise AI is different — you certainly can’t have public models learning from your sensitive customer data.',
      ],
      [
        'Salesforce helps you harness AI to deliver impactful customer experiences across your business with data privacy and security built in. Our Einstein Trust Layer prevents sensitive data from leaving the Salesforce trust boundary, so you can use AI in every app, across every user, and in every workflow across your CRM with confidence. Learn more about how ',
        { text: 'Salesforce AI', href: '/products/agentforce' },
        ' delivers trusted, extensible AI grounded in the fabric of our ',
        { text: 'Salesforce Platform', href: '/products/platform' },
        '.',
      ],
    ],
  },
  {
    id: 'learn-more',
    question: 'Where can I learn more about Salesforce products?',
    paragraphs: [
      [
        'If you haven’t already, be sure to watch ',
        {
          text: 'our latest demos',
          href: 'https://www.salesforce.com/in/products/demos/',
          external: true,
        },
        ' of Salesforce in action. Continue learning about all the incredible solutions that help companies become an Agentic Enterprise by exploring ',
        { text: 'the product pages', href: '#products-list', anchor: true },
        ' of our website.',
      ],
    ],
  },
];
