/**
 * Salesforce Events overview page data.
 * Extracted verbatim from live https://www.salesforce.com/in/events/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const usAsset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

const inAsset = (path) =>
  `https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/${path}`;

const auAsset = (path) =>
  `https://wp.sfdcdigital.com/en-au/wp-content/uploads/sites/12/${path}`;

export const eventsSubnav = {
  brand: 'Events',
  brandHref: '#upcoming',
  logo: 'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-no-type-logo.svg',
  exploreItems: [
    {
      label: 'Community Led',
      description:
        'Learn directly from certified peers and skill up on the Salesforce Platform.',
      href: '/events/community',
    },
    {
      label: 'Customer Success Events',
      description:
        'Build product knowledge and get implementation and adoption guidance from Salesforce experts.',
      href: '/events/customer-success',
    },
    {
      label: 'Developer Events',
      description: 'Get hands on with the latest product innovation.',
      href: '/events/developers',
    },
  ],
};

export const eventsPromoStrip = {
  text: 'Introducing SMB Growth Kit - a connected platform to sell, serve, collaborate & strategise.*',
  ctaLabel: 'Know more',
  ctaHref: '/small-business',
};

export const eventsHero = {
  eyebrow: 'September 15–17, 2026 | San Francisco and Salesforce+',
  title: 'Watch Dreamforce on demand on Salesforce+, free from anywhere.',
  body: 'Stream Dreamforce on Salesforce+ with 400+ sessions on demand, all for free. Experience AIforce, where people and agents connect with trusted customer context. Watch breakthrough innovations, real customer stories, and practical strategies to unlock human potential, accelerate growth, and connect with customers in a whole new way.',
  primaryLabel: 'Watch now',
  primaryHref: '/events/dreamforce',
  image: usAsset('2026/09/events-overview-sf-plus-df26.webp?resize=768,656'),
  imageAlt: 'Graphic featuring Marc Benioff at Dreamforce 2026',
};

export const smbGrowthPromo = {
  heading: 'Introducing SMB Growth Kit: One Connected Platform for Growing Businesses',
  body: 'Uniquely built for India’s growing businesses, the new SMB Growth Kit helps you sell faster, collaborate smarter and make confident decisions. Live in just 4 weeks!*',
  ctaLabel: 'Get SMB Growth Kit',
  ctaHref: '/small-business',
  image: inAsset('2026/07/Salesforce_SMB-Campagin-RD-Round_1.png?resize=1024,1024'),
  imageAlt: 'Built for the long innings. SMB Growth Kit from Salesforce.',
};

export const upcomingEventsSection = {
  heading: 'Big ideas. Bold experiences. Expert insights.',
  subtitle:
    'Explore upcoming Salesforce events worldwide. Register today or save the date for what’s next.',
  backdropImage: usAsset(
    '2024/07/THT-Category-pg-Product-Overview-background.png?resize=2048,375',
  ),
};

export const featuredEvents = [
  {
    id: 'dreamforce',
    title: 'Dreamforce',
    badge: 'San Francisco and Salesforce+',
    date: 'September 15–17, 2026',
    description:
      'The most valuable event in business for every role and every industry.',
    linkLabel: 'Watch now',
    href: '/events/dreamforce',
    image: usAsset('2025/10/dreamforce-2026-card.webp?resize=1024,576'),
  },
  {
    id: 'fin-pioneer',
    title: 'Fin Pioneer',
    badge: 'San Francisco | In Person & Online',
    date: 'October 7, 2026',
    description:
      'Join Fin and Salesforce at Pioneer to explore the future of AI-powered customer service.',
    linkLabel: 'Register for free',
    href: 'https://pioneer.fin.ai/',
    external: true,
    image: usAsset('2026/10/awt26-boston-campground.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-london',
    title: 'World Tour London',
    badge: 'London',
    date: 'October 15, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/uk/events/london/',
    external: true,
    image: usAsset('2026/08/awt26-london-training.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-sydney',
    title: 'World Tour Essentials Sydney',
    badge: 'Sydney',
    date: 'October 20, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/au/events/wt-essentials/sydney/',
    external: true,
    image: usAsset('2026/10/awt-sydney.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-melbourne',
    title: 'World Tour Essentials Melbourne',
    badge: 'Melbourne',
    date: 'October 27, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/au/events/wt-essentials/melbourne',
    external: true,
    image: usAsset('2026/10/awt-melbourne.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-philadelphia',
    title: 'World Tour Essentials Philadelphia',
    badge: 'Philadelphia',
    date: 'October 27, 2026',
    linkLabel: 'Register for free',
    href: '/events/world-tour-philadelphia',
    image: usAsset('2026/08/agentforce-world-tour-philadelphia.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-seattle',
    title: 'World Tour Essentials Seattle',
    badge: 'Seattle',
    date: 'November 3, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/in/events/world-tour/seattle/',
    external: true,
    image: usAsset('2026/08/agentforce-world-tour-seattle.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-paris',
    title: 'World Tour Essentials Paris',
    badge: 'Paris',
    date: 'November 5, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/fr/events/paris/',
    external: true,
    image: usAsset('2026/08/awt26-paris.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-tokyo',
    title: 'World Tour Tokyo',
    badge: 'Tokyo and Salesforce+',
    date: 'November 18-19, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/jp/events/world-tour/tokyo/',
    external: true,
    image: usAsset('2026/10/awt-tokyo.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-munich',
    title: 'World Tour München',
    badge: 'München (Munich)',
    date: 'November 25, 2026',
    linkLabel: 'Register for free',
    href: 'https://www.salesforce.com/de/events/munich/',
    external: true,
    image: usAsset('2026/10/awt-munich.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-amsterdam',
    title: 'World Tour Amsterdam',
    badge: 'RAI Amsterdam',
    date: 'November 26, 2026',
    linkLabel: 'Register for free',
    href: 'https://agentforceworldtouramsterdam-nov26.splashthat.com/',
    external: true,
    image: usAsset('2026/10/awrt-amsterdam.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-la',
    title: 'World Tour Essentials Los Angeles',
    badge: 'Los Angeles',
    date: 'December 1, 2026',
    linkLabel: 'Save the date',
    href: '/events/world-tours',
    image: usAsset('2026/08/agentforce-world-tour-los-angeles.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-nyc',
    title: 'World Tour New York',
    badge: 'New York City and Salesforce+',
    date: 'December 3, 2026',
    linkLabel: 'Register for free',
    href: '/events/world-tour-nyc',
    image: usAsset('2026/08/agentforce-world-tour-new-york.webp?resize=1024,576'),
  },
  {
    id: 'world-tour-atlanta',
    title: 'World Tour Essentials Atlanta',
    badge: 'Atlanta',
    date: 'December 9, 2026',
    linkLabel: 'Save the date',
    href: '/events/world-tours',
    image: usAsset('2024/11/eo-card-afwt-dusseldorf.jpg?resize=1024,576'),
  },
  {
    id: 'tdx',
    title: 'TDX',
    badge: 'San Francisco and Salesforce+',
    date: 'March 10-11, 2027',
    description:
      'The annual celebration conference for Salesforce developers, admins, architects & IT leaders.',
    linkLabel: 'Save the date',
    href: '/events/tdx',
    image: usAsset('2025/09/TDX-1080x608-1.webp?resize=1024,576'),
  },
  {
    id: 'tableau-conference',
    title: 'Tableau Conference',
    badge: 'San Diego and Salesforce+',
    date: 'Spring 2027',
    description: 'The flagship event for data and analytics enthusiasts.',
    linkLabel: 'Join the list',
    href: '/events/tableau-conference',
    image: usAsset('2025/09/WorldTour-1080x608-1.webp?resize=1024,576'),
  },
  {
    id: 'connections',
    title: 'Connections',
    badge: 'Chicago and Salesforce+',
    date: 'May 19-20, 2027',
    description:
      'Bringing together marketing innovators and leaders to explore how agentic marketing transforms customer experiences.',
    linkLabel: 'Save the date',
    href: '/events/connections',
    image: usAsset('2024/11/eo-card-cnx25.jpg?resize=1024,577'),
  },
];

export const worldTourSection = {
  heading: 'Experience the Agentforce World Tour live in cities worldwide.',
  body: 'From New York, London, and Paris to Mumbai, Tokyo, and Sydney, Agentforce World Tours offers the opportunity to learn from industry experts and real customer use cases, connect with peers, and get hands-on with innovations in Agentforce, Data Cloud, Slack, and every product across our deeply integrated platform. Sign up to be the first to know when registration opens and join us for innovation, inspiration, and experience how to become an Agentic Enterprise.',
  ctaLabel: 'Be the first to know',
  ctaHref: '/events/world-tours',
};

export const salesforcePlusSpotlight = {
  heading: 'Relive the excitement exclusively on Salesforce+.',
  bodyPrefix:
    'Catch highlights from past events and explore on-demand sessions for every role and industry — free, anytime — on ',
  linkLabel: 'Salesforce+',
  linkHref: '/events/salesforce-plus',
  bodySuffix: '.',
  image: usAsset('2025/09/salesforce-events-overview.webp?resize=1024,576'),
  imageAlt: 'Salesforce+ studio hosts sharing live event highlights',
  footnote: 'Dates subject to change, and more events to be added.',
};

export const eventCategorySection = {
  heading: 'Explore events that help you sharpen your customer focus.',
  cards: [
    {
      id: 'webinars',
      title: 'Free On-Demand Webinars',
      description: 'Get in-depth guidance on how to drive growth with Salesforce.',
      ctaLabel: 'Learn more',
      href: '/events/webinars',
      image: auAsset('2023/10/events-overview-webinars.jpeg'),
      imageAlt: 'Illustration of Codey and Appy with two smiling humans',
    },
    {
      id: 'salesforce-plus',
      title: 'Salesforce+',
      description: 'Stream live and recorded events and original programming.',
      ctaLabel: 'Learn more',
      href: '/events/salesforce-plus',
      image: auAsset('2023/10/events-overview-sfplus.png'),
      imageAlt: 'People smiling with text that reads Salesforce Plus',
    },
    {
      id: 'developer-events',
      title: 'Developer Events',
      description: 'Learn from the experts how to innovate with Salesforce.',
      ctaLabel: 'Learn more',
      href: '/events/developers',
      image: auAsset('2023/10/events-overview-developer.png'),
      imageAlt: 'Illustration of Codey on a blue background',
    },
    {
      id: 'customer-success-events',
      title: 'Customer Success Events',
      description: 'Learn all about Customer 360 in hands-on workshops.',
      ctaLabel: 'Learn more',
      href: '/events/customer-success',
      image: auAsset('2023/10/events-overview-customer-success.jpeg'),
      imageAlt: 'Astro waving',
    },
  ],
};

export const eventsQuestionsSection = {
  heading: 'Questions? We’ll put you on the right path.',
  backdropImage: auAsset('2023/06/contact-us-footer-service.jpg?resize=2048,765'),
  cards: [
    {
      id: 'talk-expert',
      title: 'Talk to an expert.',
      description: 'Tell us a bit more so the right person can reach out faster.',
      ctaLabel: 'Request a call',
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
      href: 'https://www.salesforce.com/in/form/other/blog-newsletter/?d=pb',
      external: true,
      icon: usAsset('2024/08/email.svg'),
    },
  ],
};
