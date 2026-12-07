/**
 * Salesforce Customer Success & Support Services Hub data.
 * Extracted verbatim from live https://www.salesforce.com/in/services/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const usAsset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const supportSubnav = {
  brand: 'Customer Success',
  brandHref: '/customer-success',
  logo: 'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-no-type-logo.svg',
  solutionsGroups: [
    {
      heading: 'Success Plans',
      items: [
        { label: 'Overview', href: '/customer-success/success-plans' },
        { label: 'Standard Success Plan', href: '/customer-success/success-plans' },
        { label: 'Premier Success Plan', href: '/customer-success/success-plans' },
        { label: 'Signature Success Plan', href: '/customer-success/success-plans' },
        { label: 'Success Plans for Slack', href: '/products/slack' },
      ],
    },
    {
      heading: 'Professional Services',
      items: [{ label: 'Overview', href: '/customer-success/professional-services' }],
    },
  ],
  resourceLinks: [
    { label: 'Build an AI-Ready Workforce Today', href: '/products/agentforce' },
    { label: 'Accelerate AI Readiness with a Strong Foundation', href: '/products/agentforce/why' },
    { label: 'Scaling AI You Can Trust', href: '/products/agentforce/how-it-works' },
    { label: 'Empower your Business and Workforce with Human-Centred AI', href: '/products/agentforce' },
    { label: 'Maximise AI Business Impact', href: '/learning/resources' },
    { label: 'End User Support', href: '/support' },
  ],
};

export const supportAnnouncement = {
  text: 'Launch an AI agent in weeks, not months. See how Salesforce did it on 9 December.',
  ctaLabel: 'Register now',
  ctaHref: 'https://www.salesforce.com/events/webinars/ai-agents-and-humans-solve-complex-cases/',
};

export const supportHero = {
  title: 'Discover your path to success powered by humans and agents.',
  body: 'Create more value than you ever thought possible. From on-demand resources and tailored support to expert advisory services and hands-on implementation, Salesforce Customer Success provides everything you need to bring your vision to life — with guidance from the people who know our products best.',
  ctaLabel: 'Contact us',
  ctaHref: '/contact',
  image: usAsset('2024/11/01-marquee-hero-image.png?resize=1024,1024'),
  imageAlt: 'A woman smiling and working on a computer.',
  background: usAsset('2026/01/01-marquee-background.png?resize=1536,480'),
};

export const supportLogoWall = {
  heading:
    'See how global organisations transform their business with Salesforce Customer Success.',
  background: usAsset('2026/01/02-logo-background-2.png?resize=1536,480'),
  logos: [
    {
      name: 'Equinox',
      src: usAsset('2026/10/Equinox_logo.png?resize=1536,291'),
      alt: 'Equinox logo',
      href: 'https://www.salesforce.com/in/customer-stories/equinox/building-agents/',
    },
    {
      name: 'Fisher & Paykel',
      src: usAsset('2026/10/Fisherpaykel-logo.png?resize=768,68'),
      alt: 'Fisher & Paykel logo',
      href: 'https://www.salesforce.com/in/customer-stories/fisher-and-paykel/',
    },
    {
      name: 'Formula 1 & Salesforce',
      src: usAsset(
        '2026/10/PNG-RGB-72-DPI-F1_Salesforce_GlobalPartner_Lockup1_Hzn_Positive_Micro_RGB-1.png',
      ),
      alt: 'Formula 1 and Salesforce logos',
      href: 'https://www.salesforce.com/in/customer-stories/formula-one/agentic-fan-marketing/',
    },
    {
      name: 'Live Nation',
      src: usAsset('2026/10/LYV_BIG.png?resize=1536,340'),
      alt: 'Live Nation logo',
      href: 'https://www.salesforce.com/in/customer-stories/live-nation/',
    },
    {
      name: 'Xero',
      src: usAsset('2026/10/Xero-Wordmark-Blue.png?resize=768,218'),
      alt: 'Xero logo',
      href: 'https://www.salesforce.com/au/customer-stories/xero/',
    },
    {
      name: 'Vivint',
      src: usAsset('2026/10/Vivint.png?resize=1536,366'),
      alt: 'Vivint logo',
      href: 'https://www.salesforce.com/in/customer-stories/vivint/',
    },
  ],
};

export const agentforceFoundation = {
  heading: 'Set your foundation for long-term Agentforce success.',
  body: 'Salesforce Customer Success offers self-service resources and expert services from our CRM, AI and data experts with a special focus on Agentforce, the agentic layer of the Salesforce Platform, through Success Plans and Professional Services.',
  cards: [
    {
      id: 'trailhead',
      title: 'Trailhead',
      body: 'Learn how Agentforce fits your business goals, launch your first agent and build a plan for AI success.',
      ctaLabel: 'Learn more',
      href: '/learning/trailhead',
    },
    {
      id: 'success-plans',
      title: 'Success Plans',
      body: 'Achieve your workplace efficiency goals with Agentforce using innovative tools, guidance and support.',
      ctaLabel: 'Learn more',
      href: '/customer-success/success-plans',
    },
    {
      id: 'agentic-services',
      title: 'Agentic Enterprise Services',
      body: 'Designed to take you from your first agents to enterprise-wide use — delivering real business value at scale.',
      ctaLabel: 'Learn more',
      href: '/customer-success/professional-services',
    },
  ],
};

export const solutionsCarousels = {
  heading: 'Explore our solutions for every stage of your Salesforce journey.',
  background: usAsset('2026/01/03-card-blade-logo-background.png?resize=1536,480'),
  chevronIcon: 'https://a.sfdcstatic.com/shared/images/pbc/icons/chevron-right.svg',
  rows: [
    {
      id: 'success-plans',
      title: 'Success Plans',
      ctaLabel: 'Learn more',
      ctaHref: '/customer-success/success-plans',
      cards: [
        {
          id: 'standard',
          title: 'Standard Success Plan',
          body: 'Set your company up for success with free, always-on resources and essential support for all your needs.',
          href: '/customer-success/success-plans',
        },
        {
          id: 'premier',
          title: 'Premier Success Plan',
          body: 'Start strong and discover new ways to get more value from Salesforce every day with personalised programmes, expert guidance and expedited support.',
          href: '/customer-success/success-plans',
        },
        {
          id: 'signature',
          title: 'Signature Success Plan',
          body: 'Clear a path to become an agentic enterprise and run at peak performance with your go-to advocate, specialised programmes, and the fastest support.',
          href: '/customer-success/success-plans',
        },
        {
          id: 'slack-plans',
          title: 'Success Plans for Slack',
          body: 'Find the right mix of expert guidance, technical support, training, and proactive services to help your teams work better in Slack.',
          href: '/products/slack',
        },
      ],
    },
    {
      id: 'professional-services',
      title: 'Professional Services',
      ctaLabel: 'Learn more',
      ctaHref: '/customer-success/professional-services',
      cards: [
        {
          id: 'get-started',
          title: 'Get Started',
          body: 'We work with you to quickly set a clear plan, apply proven best practices, and design a Salesforce foundation that reflects how your business actually runs—so you can see value early and make confident decisions from the start.',
          href: '/customer-success/professional-services',
        },
        {
          id: 'build',
          title: 'Build',
          body: 'Turn ideas into working solutions with speed and precision. Test early, refine with real feedback, and launch with confidence — while we handle the hands-on build, integration, and data work so new capabilities start delivering value right away.',
          href: '/customer-success/professional-services',
        },
        {
          id: 'optimise',
          title: 'Optimise',
          body: 'We work side by side with your team to keep Salesforce performing at its best. From tuning performance to strengthening security and simplifying complexity, we help ensure Salesforce scales smoothly as your business evolves.',
          href: '/customer-success/professional-services',
        },
        {
          id: 'transform',
          title: 'Transform',
          body: 'Change doesn’t have to feel complex. We help you adopt AI and emerging capabilities with the right guardrails, skills, and ways of working — so your teams can innovate safely today and continue improving over time.',
          href: '/customer-success/professional-services',
        },
      ],
    },
  ],
};

export const supportPromoBlades = [
  {
    id: 'futurum',
    imageSide: 'left',
    image: usAsset('2025/09/futurum-badge.png?resize=768,768'),
    imageAlt:
      'Badge showing Help of Salesforce ranked as the number one Agentic Help Solution by Futurum',
    heading:
      'See why Agentforce on Help was ranked the #1 Agentic help solution by Futurum Research.',
    ctaLabel: 'Read the report',
    ctaHref:
      'https://www.salesforce.com/in/agentforce/resources/futurum-agentic-help-solution/?d=pb',
    external: true,
    footnote:
      '*Source: Agentic Support Services: Benchmarking Enterprise Software Customer Help, a commissioned study by Futurum on behalf of Salesforce, August 2025',
  },
  {
    id: 'csa-2026',
    imageSide: 'left',
    image: usAsset('2026/10/success_award_logo_844x844.png'),
    imageAlt: 'Astro in a circle celebrating the 2026 Customer Success Award Winners',
    heading:
      'Meet the 2026 Customer Success Award winners demonstrating innovation, impact, and customer excellence with Agentforce.',
    ctaLabel: 'Read the blog',
    ctaHref: '/customer-success/awards',
    external: false,
  },
  {
    id: 'g2-fall',
    imageSide: 'right',
    image: usAsset('2026/01/04-promo-blade_G2-Fall-2025.png?resize=1024,1024'),
    imageAlt: 'G2 Badges',
    heading: 'Thank you for rating us 4.5 stars on G2.',
    ctaLabel: 'Read the reviews',
    ctaHref: 'https://www.g2.com/products/salesforce-customer-success/reviews',
    external: true,
  },
];

export const equinoxTestimonial = {
  logo: usAsset('2026/10/Equinox_logo.png?resize=1536,291'),
  logoAlt: 'Equinox logo',
  quoteIcon: 'https://a.sfdcstatic.com/shared/images/pbc/icons/quotation-english.svg',
  quote:
    'The biggest surprise is still not being able to see the end of what the possibility is. If we have a problem, we can solve it with the tools we’ve already invested in.',
  authorName: 'Eswar Veluri',
  authorTitle: 'EVP and Chief Technology Officer, Equinox',
  ctaLabel: 'Read the story',
  ctaHref: 'https://www.salesforce.com/in/customer-stories/equinox/building-agents/',
};

export const trailheadModulesSection = {
  heading: 'Learn new skills with free, guided learning on Trailhead.',
  background: usAsset('2026/01/07-trailhead-background-1-1.png?resize=1536,469'),
  modules: [
    {
      id: 'premier-success-plans',
      tag: 'Module',
      title: 'Salesforce Success Plans',
      description: 'Get more value from Salesforce with Success Plans.',
      ctaLabel: 'Start learning',
      href: 'https://trailhead.salesforce.com/content/learn/modules/premier-success-plans',
      badge:
        'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/premier-success-plans/5f81e2ec1959a2413f52ab474945ca95_badge.png',
    },
    {
      id: 'agentforce-quick-look',
      tag: 'Module',
      title: 'Agentforce Key Components: Quick Look',
      description:
        'Learn how AI agents use LLMs and context to assist customers and human agents.',
      ctaLabel: 'Start learning',
      href: 'https://trailhead.salesforce.com/content/learn/modules/agentforce-agents-quick-look',
      badge:
        'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/agentforce-agents-quick-look/4cf356491cf8efec76413b315449019f_badge.png',
    },
  ],
};

export const supportTrendsSection = {
  heading:
    'Keep up with the latest Salesforce Customer Success trends, insights and conversations.',
  cards: [
    {
      id: 'behind-the-build',
      tag: 'Webinar',
      title: 'Behind the Build: Deploying Agentforce on Help.Salesforce',
      ctaLabel: 'Watch the webinar',
      href: 'https://www.salesforce.com/events/webinars/behind-build-deploying-agentforce-helpsalesforce/?d=pb',
      external: true,
      image: usAsset(
        '2025/04/Resource-Card-Behind-the-Build_-Deploying-Agentforce-on-Help.Salesforce-1.png?resize=1024,576',
      ),
      imageAlt: 'Salesforce branded card with webinar speaker headshots',
    },
    {
      id: '8-questions',
      tag: 'Blog',
      title: '8 Questions to Build Your First Agentforce Use Case',
      ctaLabel: 'Read the blog',
      href: 'https://www.salesforce.com/in/blog/agentforce-use-case/',
      external: true,
      image: usAsset(
        '2025/04/Resource-Card_-Build-Your-First-AgF-Use-Case.png?resize=1024,576',
      ),
      imageAlt: '8 Questions to Build Your First Agentforce Use Case',
    },
    {
      id: 'csa-winners',
      tag: 'Blog',
      title: 'The 2026 Customer Success Awards',
      ctaLabel: 'Read the blog',
      href: '/customer-success/awards',
      external: false,
      image: usAsset('2026/10/CSA-Winners-2026.jpg?resize=1536,1024'),
      imageAlt: 'Photo of the 2026 Customer Success Award Winners at Dreamforce.',
    },
    {
      id: 'ai-future-work',
      tag: 'Webinar',
      title: 'AI and the Future of Work: What’s Changing and How to Prepare',
      ctaLabel: 'Watch the webinar',
      href: 'https://www.salesforce.com/events/webinars/ai-future-work-whats-changing-how/?d=pb',
      external: true,
      image: usAsset(
        '2026/02/08_resource-card_AI-Future-of-Work-webinar.webp?resize=1024,576',
      ),
      imageAlt: 'Headshots of webinar speakers',
    },
  ],
};

export const supportContactCta = {
  heading: 'Ready to take the next step with Salesforce Customer Success?',
  body: 'Tell us a bit more so the right person can keep in touch faster.',
  ctaLabel: 'Contact us',
  ctaHref: '/contact',
  image: usAsset('2026/01/1-up-contact-us-5.png?resize=1024,1024'),
  imageAlt: 'An image of Astro with headshots of Trailblazers around him.',
};

export const supportFaq = [
  {
    id: 'what-is-cs',
    question: 'What is Salesforce Customer Success?',
    defaultOpen: true,
    paragraphs: [
      'Salesforce Customer Success offers self-service resources and expert services from our CRM, AI and data experts with a special focus on Agentforce, our AI-powered agent solution, through:',
      'Success Plans: Three levels to help you to get the most out of Salesforce, including tools to enhance your use of Agentforce with dedicated support.',
      'Professional Services: Comprehensive advisory and implementation services, including Agentforce deployments from Salesforce’s leading consultants.',
    ],
  },
  {
    id: 'why-cs',
    question: 'Why is Customer Success important?',
    paragraphs: [
      'Salesforce Customer Success maximises your ROI, drives user adoption, and provides solutions to accelerate your business goals. With proactive support and data-driven insights, we ensure long-term growth and seamless integration. Access to our product experts ensures your business achieves your set goals.',
    ],
  },
  {
    id: 'how-work',
    question: 'How do I work with Customer Success?',
    paragraphs: [
      'As a Salesforce customer, you immediately have access to our Standard Success Plan, which includes essential resources to help you to get the most out of Agentforce. For more advanced support, such as optimising Agentforce, connect with your Account Executive to explore the best solutions for your business needs.',
    ],
  },
  {
    id: 'when-work',
    question: 'When do I work with Customer Success?',
    paragraphs: [
      'Success is unique to your organisation and Customer Success is here to help you to achieve your goals. Whether you’re focused on measurable results, AI adoption with Agentforce or overall business growth, we provide the expertise and resources to support you every step of the way.',
    ],
  },
  {
    id: 'get-started-agentforce',
    question: 'How can Customer Success help my business get started with Agentforce?',
    paragraphs: [
      'Customer Success offers everything you need to get started with Agentforce — from free resources like Trailhead to Success Plans that provide on-demand tools and tailored support. For customised solutions, Salesforce Professional Services can quickly deploy an AI agent aligned with your company’s goals and define a roadmap to scale AI-driven automation enterprise-wide.',
    ],
  },
];
