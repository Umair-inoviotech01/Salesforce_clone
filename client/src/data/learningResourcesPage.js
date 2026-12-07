/**
 * Salesforce Learning & Resources Hub page data.
 * Extracted verbatim from live https://www.salesforce.com/in/resources/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const usAsset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const resourcesAnnouncement = {
  text: 'G2 names Salesforce the best CRM for small business.',
  ctaLabel: 'Read the report',
  ctaHref: 'https://www.salesforce.com/in/form/sales/g2-crm-leader-grid-report/?d=pb',
};

export const resourcesHero = {
  title: 'Explore free articles, guides, demos, best practices, research and more.',
};

export const resourcesSections = [
  {
    id: 'hands-on',
    heading: 'Get hands on with Salesforce products by exploring real use cases and solutions.',
    columns: 3,
    cards: [
      {
        id: 'try-free',
        title: 'Try Salesforce for Free',
        description:
          'Explore free trial offers for Salesforce data, analytics and CRM products — for any size business, in any industry.',
        ctaLabel: 'Explore all free trials',
        href: '/learning/free-trial',
        image: usAsset('2025/10/resource-try-salesforce.webp?resize=1024,576'),
        imageAlt:
          'An abstracted look at a Salesforce dashboard with the message: “Welcome Richard Hemenez.”',
      },
      {
        id: 'product-demos',
        title: 'Salesforce Product Demos',
        description:
          'See how your business can strengthen customer relationships and boost productivity with the #1 AI CRM with these Salesforce product demos.',
        ctaLabel: 'Explore product demos',
        href: '/products',
        image: usAsset('2025/10/resource-product-demos.webp?resize=1024,576'),
        imageAlt:
          'Atop an abstracted illustration of a product screen are pop-ups for a sales opportunity forecast, Flow Builder and Campaign Performance.',
      },
      {
        id: 'webinars',
        title: 'Upcoming and On-Demand Webinars',
        description:
          'Register to watch our upcoming live webinars or listen to on-demand webinars at any time. Whatever your business needs, you’ll find a wealth of knowledge and business insights.',
        ctaLabel: 'Explore all webinars',
        href: '/events/webinars',
        image: usAsset('2025/10/resource-index-webinars_aa6a6d.jpg?resize=1024,576'),
        imageAlt:
          'A screen featuring a webinar titled, “Making cross-channel personalisation a reality.”',
      },
    ],
  },
  {
    id: 'featured-topics',
    heading: 'Discover featured resources on the latest topics.',
    columns: 3,
    cards: [
      {
        id: 'agentic-ai',
        title: 'Agentic AI',
        description:
          'Get the latest information on agentic AI, including news, examples, how-tos and other resources to help your company stay one step ahead.',
        ctaLabel: 'Explore agentic AI resources',
        href: '/products/agentforce',
        image: usAsset('2025/10/resource-agentic-ai.jpg?resize=1024,576'),
        imageAlt:
          'A developer is writing code on a laptop with two large monitors open at their workstation.',
      },
      {
        id: 'employee-experience',
        title: 'Employee Experience',
        description:
          'Find essential skills employees need to thrive in the age of AI agents.',
        ctaLabel: 'Explore employee experience resources',
        href: '/products/it-hr-service',
        image: usAsset('2025/10/resource-employee-experience.jpg?resize=1024,576'),
        imageAlt:
          'Four colleagues in a conference room look at and discuss content on a tablet.',
      },
      {
        id: 'data-activation',
        title: 'Data Activation',
        description:
          'Browse practical strategies, tools and resources to help you to assess the quality of your data and learn how to prepare it for AI.',
        ctaLabel: 'Explore data activation resources',
        href: '/products/data',
        image: usAsset('2025/10/resource-data-activation.jpg?resize=1024,576'),
        imageAlt: 'Hands work on a keyboard connected to a tablet featuring a dashboard.',
      },
      {
        id: 'partner-apps',
        title: 'Partner Apps',
        description:
          'Learn how to get ahead of trends and supercharge professional relationships.',
        ctaLabel: 'Explore partner apps resources',
        href: '/partners',
        image: usAsset('2025/10/resource-partner-apps.jpg?resize=1024,576'),
        imageAlt: 'App icons for Docusign, Ncino and Vonage.',
      },
      {
        id: 'sustainability',
        title: 'Sustainability',
        description: 'Be prepared with the latest sustainability trends and insights.',
        ctaLabel: 'Explore sustainability resources',
        href: '/net-zero',
        image: usAsset('2025/10/resource-sustainability.webp?resize=1024,576'),
        imageAlt: 'Overhead shot of a lush forest.',
      },
      {
        id: 'salesforce-on-salesforce',
        title: 'Salesforce on Salesforce',
        description:
          'Go behind the scenes with Salesforce on Salesforce. Get an inside look at how we test, deploy and adopt our own innovations to power our global business.',
        ctaLabel: 'Explore Salesforce on Salesforce',
        href: '/customers/salesforce-on-salesforce',
        image: usAsset('2025/10/resource-salesforce-on-salesforce.webp?resize=1024,576'),
        imageAlt:
          'An illustrated diagram suggestive of an AI-driven chat conversation with the Salesforce on Salesforce logo.',
      },
    ],
  },
  {
    id: 'product-best-practices',
    heading: 'Get the most out of our products with these tips, tricks and best practices.',
    columns: 3,
    cards: [
      {
        id: 'sales',
        title: 'Sales',
        description: 'Discover sales best practices that build lasting customer relationships.',
        ctaLabel: 'Explore Sales resources',
        href: '/products/sales',
        image: usAsset('2025/09/resource-index-reopen-sales.jpg?resize=1024,576'),
        imageAlt: 'Two colleagues collaborate looking at a laptop.',
      },
      {
        id: 'service',
        title: 'Service',
        description: 'Turn every service engagement into customer happiness.',
        ctaLabel: 'Explore Service resources',
        href: '/products/service',
        image: usAsset('2025/09/resource-index-service.jpg?resize=1024,576'),
        imageAlt: 'Two call centre workers with headsets.',
      },
      {
        id: 'marketing',
        title: 'Marketing',
        description: 'Transform your marketing into next-level customer experiences.',
        ctaLabel: 'Explore Marketing resources',
        href: '/products/marketing',
        image: usAsset('2025/09/resource-index-marketing.jpg?resize=1024,576'),
        imageAlt: 'Two colleagues laughing while they work at a table together.',
      },
      {
        id: 'commerce',
        title: 'Commerce',
        description: 'Connect commerce to the entire customer experience.',
        ctaLabel: 'Explore Commerce resources',
        href: '/products/commerce',
        image: usAsset('2025/09/resource-index-commerce.webp?resize=1024,576'),
        imageAlt:
          'A hand holding a mobile phone with Apple Pay open beside a bluetooth payment terminal.',
      },
      {
        id: 'ai-app-dev',
        title: 'AI App Development',
        description:
          'Get the most out of Salesforce Platform with resources like guides, videos, tips, tricks and best practices.',
        ctaLabel: 'Explore AI app development resources',
        href: '/products/platform',
        image: usAsset('2025/09/resource-index-app-dev.jpg?resize=1024,576'),
        imageAlt: 'Two developers at work at their desks.',
      },
      {
        id: 'data-360',
        title: 'Data 360',
        description:
          'Get the most out of Data 360 with resources like guides, videos, tips, tricks and best practices.',
        ctaLabel: 'Explore Data 360 resources',
        href: '/products/data',
        image: usAsset('2025/10/resource-data-cloud.jpg?resize=1024,576'),
        imageAlt:
          'A data 360 interface layered with icons for apps, including Snowflake, Data Bricks, Azure, Google Cloud and AWS.',
      },
      {
        id: 'small-business',
        title: 'Small Business',
        description:
          'Get all the tips, tools and techniques for small and growing businesses.',
        ctaLabel: 'Explore small business resources',
        href: '/small-business',
        image: usAsset('2025/09/resource-index-small-business.jpg?resize=1024,576'),
        imageAlt: 'A baker in a small commercial kitchen weighs out balls of dough.',
      },
    ],
  },
  {
    id: 'industry-resources',
    heading: 'Find resources related to your industry.',
    columns: 3,
    cards: [
      {
        id: 'retail',
        title: 'Retail',
        description: 'Learn how to power personalised shopping experiences.',
        ctaLabel: 'Explore retail resources',
        href: '/industries/retail',
        image: usAsset('2025/09/resource-index-retail-consumer-goods.jpg?resize=1024,576'),
        imageAlt: 'A worker in a clothing store holding a tablet.',
      },
      {
        id: 'healthcare-life-sciences',
        title: 'Healthcare & Life Sciences',
        description:
          'Learn about the healthcare and life sciences trends, tools and best practices to better your patient experiences.',
        ctaLabel: 'Explore healthcare and life sciences resources',
        href: '/industries/healthcare',
        image: usAsset('2025/09/resource-index-healthcare-life-sciences.jpg?resize=1024,576'),
        imageAlt: 'A doctor in a medical lab holding a tablet.',
      },
      {
        id: 'financial-services',
        title: 'Financial Services',
        description: 'Innovate at the speed of changing markets.',
        ctaLabel: 'Explore financial services resources',
        href: '/industries/financial-services',
        image: usAsset('2025/09/resource-index-financial-services.jpg?resize=1024,576'),
        imageAlt: 'A financial advisor reviews a plan with a senior couple.',
      },
      {
        id: 'energy-utilities',
        title: 'Energy and Utilities',
        description:
          'Adapt and thrive in the expanding energy economy with the latest energy trends, insights and conversations.',
        ctaLabel: 'Explore energy and utilities resources',
        href: '/industries/energy',
        image: usAsset('2025/10/resource-energy-utilities.jpg?resize=1024,576'),
        imageAlt: 'Two workers in hard hats hold a tablet as they review a large solar array.',
      },
      {
        id: 'public-sector',
        title: 'Public Sector',
        description:
          'How can technology improve the public sector? Learn the latest trends and best practices for government agencies and more.',
        ctaLabel: 'Explore public sector resources',
        href: '/industries/public-sector',
        image: usAsset('2025/09/resource-index-government.jpg?resize=1024,576'),
        imageAlt:
          'A woman stands at a whiteboard presenting ideas to two colleagues seated at a conference table.',
      },
    ],
  },
  {
    id: 'role-resources',
    heading: 'Find resources tailored to your role.',
    columns: 4,
    cards: [
      {
        id: 'it-leaders',
        title: 'IT Leaders',
        description:
          'Explore the latest insights, strategies and solutions to drive innovation for IT leaders like you.',
        ctaLabel: 'Explore IT leaders resources',
        href: '/products/it-hr-service',
        image: usAsset('2025/09/resource-index-ai.jpg?resize=1024,576'),
        imageAlt:
          'Four colleagues seated at a conference table review information on a laptop.',
      },
      {
        id: 'developers',
        title: 'Developers',
        description:
          'Read our developer blog to elevate your skills and connect with the larger Salesforce Developers community.',
        ctaLabel: 'Explore the Developer Blog',
        href: '/learning/developer-blog',
        image: usAsset('2025/10/resource-developer-1.jpg?resize=1024,576'),
        imageAlt: 'Three attendees at a tech conference are engaged with a laptop.',
      },
      {
        id: 'admins',
        title: 'Admins',
        description:
          'Get best practices, insights and career advice for Salesforce Admins.',
        ctaLabel: 'Explore the Admin Blog',
        href: '/learning/blogs',
        image: usAsset('2025/10/resource-admins.jpg?resize=1024,576'),
        imageAlt:
          'Two women in a crowded training room laugh as they engage with the speaker.',
      },
      {
        id: 'architects',
        title: 'Architects',
        description:
          'Connect with Salesforce architects and discover new ways to learn as a leader, builder and problem solver.',
        ctaLabel: 'Explore Architect resources',
        href: '/support/architecture',
        image: usAsset('2025/10/resource-architects.webp?resize=1024,576'),
        imageAlt:
          'Two colleagues share a light-hearted moment as they look at a laptop together.',
      },
    ],
  },
];

export const resourcesPreFooter = {
  heading: 'Take the next step with Salesforce.',
  cards: [
    {
      id: 'free-crm',
      title: 'Get Salesforce. Free.',
      description:
        'Hit the ground running fast with out-of-the-box CRM tools all in one place, for free.',
      ctaLabel: 'Start for free',
      href: '/get-started',
      external: false,
      icon: usAsset('2024/08/screen.svg'),
    },
    {
      id: 'talk-expert',
      title: 'Talk to an expert.',
      description:
        'Ask about Salesforce products, pricing, implementation, or anything else. Our highly trained reps are standing by, ready to help.',
      ctaLabel: 'Contact us',
      href: '/contact',
      external: false,
      icon: usAsset('2024/08/call.svg'),
    },
    {
      id: 'stay-updated',
      title: 'Stay up to date.',
      description:
        'Get the latest research, industry insights, and product news delivered straight to your inbox.',
      ctaLabel: 'Sign up for newsletter',
      href: '/learning/newsletter',
      external: false,
      icon: usAsset('2024/08/email.svg'),
    },
  ],
};
