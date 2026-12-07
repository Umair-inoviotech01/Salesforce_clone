/**
 * Customer Success Stories page data.
 * Extracted verbatim from live https://www.salesforce.com/in/customer-stories/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const usAsset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

const inAsset = (path) =>
  `https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/${path}`;

export const customerStoriesHero = {
  title: 'Salesforce delivers Customer Success.',
  description:
    'With Salesforce, the world’s best-loved companies empower humans to do more with AI, acting on all their data to find deeper insights, drive automation and create greater customer success. See how.',
  background: usAsset('2024/06/bg-marquee.png?resize=1536,458'),
  video: {
    uuid: 'YJLhEtvCwKp9DxKqkYkCW2',
    title: 'FY25Q2 Quarterly Earnings Film WTV2',
    poster: 'https://play.vidyard.com/YJLhEtvCwKp9DxKqkYkCW2.jpg',
    embedUrl:
      'https://play.vidyard.com/YJLhEtvCwKp9DxKqkYkCW2?disable_popouts=1&type=inline&hidden_controls=0&hide_playlist=0&hide_html5_playlist=0&viral_sharing=0&name_overlay=0&autoplay=1&preload=metadata&v=4.3.25',
  },
};

export const agentforceSuccessSection = {
  heading: 'Customer Success with Agentforce',
  cards: [
    {
      id: 'tasc-outsourcing',
      badge: 'Customer Story',
      customer: 'TASC Outsourcing',
      title: 'TASC Outsourcing increases email response rates by 6x with Agentforce',
      description:
        'Manual prospecting can slow down sales momentum. But with Agentforce doing the heavy-lifting, TASC’s sales reps are poised to reach new heights of productivity.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/tasc-outsourcing/',
      image: inAsset('2025/10/TASC-AgentForce-copy.png?w=1280'),
      imageAlt: 'TASC Outsourcing Agentforce story',
    },
    {
      id: 'ambuja-neotia',
      badge: 'Customer Story',
      customer: 'Ambuja Neotia',
      title: 'Ambuja Neotia enriches experiences with Agentforce and a 360 customer view',
      description:
        'Digital labour and a 360-degree customer view boost rep efficiency, enhance customer interactions, and drive round-the-clock support.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/ambuja-neotia/',
      image: inAsset('2025/08/Marquee.png?w=1280'),
      imageAlt: 'Ambuja Neotia Agentforce story',
    },
    {
      id: 'hero-fincorp',
      badge: 'Customer Story',
      customer: 'Hero FinCorp',
      title: 'Hero FinCorp trims loan approval time from 2 days to 30 minutes.',
      description:
        'Agentforce reduces handoffs, eliminates backlogs and improves customer experiences.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/hero-fincorp/',
      image: inAsset(
        '2025/12/production-resource-card-Hero-Fincorp-Agentforce-720x405-1.png',
      ),
      imageAlt: 'Hero FinCorp logo',
    },
  ],
};

export const data360SuccessSection = {
  heading: 'Customer Success with Data 360',
  cards: [
    {
      id: 'air-india',
      badge: 'Customer Story',
      customer: 'Air India',
      title: 'Air India delivers effortless, world-class service with Einstein.',
      description:
        'Learn how the airline connects data to enhance generative AI and improve agent productivity.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/air-india-delivers-world-class-service-data-ai/',
      image:
        'https://wp.salesforce.com/en-us/wp-content/uploads/sites/4/2024/04/production-resource-card-Air-India-720x405-1.png?w=1280',
      imageAlt: 'Read the Air India story.',
    },
    {
      id: 'royal-enfield',
      badge: 'Customer Story',
      customer: 'Royal Enfield',
      title: 'Royal Enfield builds a loyal biker community through AI-driven marketing',
      description:
        'Learn how the motorcycle brand cements its cult status with connected, bespoke communication.',
      ctaLabel: 'Learn More',
      href: 'https://www.salesforce.com/in/resources/customer-stories/royal-enfield/',
      image: inAsset(
        '2025/11/production-card-royal-enfield-1200x675-2.jpg?resize=1024,576',
      ),
      imageAlt: 'Royal Enfield customer story',
    },
    {
      id: 'sai-silks-kalamandir',
      badge: 'Customer Story',
      customer: 'Sai Silks Kalamandir',
      title:
        'Sai Silks Kalamandir unifies customer data to power personalised marketing at scale',
      description:
        'Discover how Sai Silks Kalamandir uses data and insights to strengthen connections with every customer.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/Sai-Silks-Kalamandir/',
      image: inAsset('2026/04/KLM_0317.webp?w=1280'),
      imageAlt: 'Sai Silks Kalamandir customer story',
    },
    {
      id: 'uti-amc',
      badge: 'Customer Story',
      customer: 'UTI AMC',
      title: 'UTI AMC unifies 20M+ investor profiles to power hyper-personalised campaigns',
      description:
        'By harnessing a unified customer view and orchestrating personalised, automated journeys, UTI AMC is reimagining engagement — not just to market better, but to connect deeper and build lasting trust.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/uti-amc/',
      image: inAsset('2025/09/AdobeStock_938728229.png?w=1280'),
      imageAlt: 'UTI AMC customer story',
    },
    {
      id: 'genpact',
      badge: 'Customer Story',
      customer: 'Genpact',
      title:
        'Genpact builds an advanced tech ecosystem powered by AI + data + automation',
      description:
        'Learn how the company is reimagining organisation-wide processes and customer experiences.',
      ctaLabel: 'Learn more',
      href: 'https://www.salesforce.com/in/customer-stories/genpact/',
      image: inAsset('2025/04/AdobeStock_538336549.jpeg?w=1280'),
      imageAlt: 'Genpact customer story',
    },
  ],
};

export const directorySection = {
  heading: 'Explore all our customer stories.',
  background: usAsset('2024/06/bg-cards.png?resize=1536,394'),
  closeIcon: 'https://a.sfdcstatic.com/shared/images/pbc/icons/close.svg',
};

export const customerStoryCards = [
  // Page 1 — Exact 12 live India directory cards
  {
    id: 'm3m-noida',
    customer: 'M3M Noida',
    title: 'M3M Noida improves decision-making quality by 50% with Tableau',
    description:
      'Unified real-time dashboards give leadership instant visibility across sales, marketing, and property operations.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/10/M3M-Noida.jpg?w=1024'),
    imageAlt: 'M3M Noida customer story',
    products: ['Tableau', 'Sales Cloud'],
    industries: ['Construction & Real Estate'],
    businessSizes: ['Enterprises'],
    topics: ['Analytics', 'Data Management'],
  },
  {
    id: 'indiafirst-life',
    customer: 'IndiaFirst Life',
    title: 'IndiaFirst Life issues insurance policies 58% faster',
    description:
      'Automated onboarding, underwriting workflows, and unified customer profiles accelerate policy issuance across channels.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/09/ifl-logo.webp?w=1024'),
    imageAlt: 'IndiaFirst Life logo',
    imageFit: 'contain',
    products: ['Financial Services Cloud', 'Service Cloud'],
    industries: ['Financial Services'],
    businessSizes: ['Enterprises'],
    topics: ['Customer Service', 'Automation'],
  },
  {
    id: 'licious',
    customer: 'Licious',
    title: 'Licious turns customer data into actionable, cohort-driven growth',
    description:
      'Unified profiles and real-time segmentation help Licious deliver relevant offers and boost repeat orders.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/07/Liciuos.webp?w=768'),
    imageAlt: 'Licious logo',
    imageFit: 'contain',
    products: ['Data 360', 'Marketing Cloud'],
    industries: ['Consumer Goods', 'Retail'],
    businessSizes: ['Midmarkets'],
    topics: ['Data Management', 'Marketing'],
  },
  {
    id: 'm3m-india',
    customer: 'M3M India',
    title:
      'M3M India builds personalised, connected real estate journeys with a unified customer view',
    description:
      'Connecting buyer inquiries, site visits, and post-sale service creates seamless luxury property experiences.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/03/m3m-india.jpg?w=1536'),
    imageAlt: 'M3M India',
    products: ['Sales Cloud', 'Service Cloud', 'Data 360'],
    industries: ['Construction & Real Estate'],
    businessSizes: ['Enterprises'],
    topics: ['Sales', 'Customer Service'],
  },
  {
    id: 'hero-fincorp-dir',
    customer: 'Hero FinCorp',
    title: 'Hero FinCorp trims loan approval time from 2 days to 30 minutes.',
    description:
      'Agentforce reduces handoffs, eliminates backlogs and improves customer experiences.',
    href: 'https://www.salesforce.com/in/customer-stories/hero-fincorp/',
    image: inAsset(
      '2026/04/production-resource-card-Hero-Fincorp-Agentforce-720x405-1-compressed.webp?w=1024',
    ),
    imageAlt: 'Hero FinCorp logo',
    products: ['Agentforce', 'Financial Services Cloud'],
    industries: ['Financial Services'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Automation'],
  },
  {
    id: 'tata-realty',
    customer: 'Tata Realty',
    title:
      'Tata Realty and Infrastructure Limited drives 10% higher conversions with Agentforce',
    description:
      'AI agents engage homebuyers around the clock, qualify inquiries faster, and schedule site visits seamlessly.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/02/Varnam-1.jpg?w=1536'),
    imageAlt: 'Logo of Tata realty and infrastructure',
    products: ['Agentforce', 'Sales Cloud'],
    industries: ['Construction & Real Estate'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Sales'],
  },
  {
    id: 'flame-university',
    customer: 'FLAME University',
    title:
      'FLAME University offers smooth, personalised student engagement with Salesforce',
    description:
      'Admissions and student success teams connect every touchpoint from initial inquiry through graduation.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2026/07/flame-university-in-card-image.jpg?w=1280'),
    imageAlt: 'FLAME University customer story',
    products: ['Education Cloud', 'Marketing Cloud'],
    industries: ['Education'],
    businessSizes: ['Midmarkets'],
    topics: ['Customer Service', 'Marketing'],
  },
  {
    id: 'jk-cement',
    customer: 'JK Cement',
    title: 'JK Cement replaces 12+ apps with one platform for seamless operations',
    description:
      'Dealer management, sales pipelines, and service workflows run on one unified platform across India.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2025/11/JK-Cement-feature-image.png?w=1280'),
    imageAlt: 'JK Cement customer story',
    products: ['Sales Cloud', 'Service Cloud', 'Salesforce Platform'],
    industries: ['Manufacturing and Automotive'],
    businessSizes: ['Enterprises'],
    topics: ['Sales', 'Automation'],
  },
  {
    id: 'ather-energy',
    customer: 'Ather Energy',
    title:
      'Ather Energy builds a dealer-centric solution to streamline and transform dealership operations',
    description:
      'Dealership teams unify test rides, vehicle delivery, and service history to deliver electric-mobility experiences at scale.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2025/10/Ather-brand-image.jpg?w=1280'),
    imageAlt: 'Ather Energy customer story',
    products: ['Automotive Cloud', 'Service Cloud'],
    industries: ['Manufacturing and Automotive'],
    businessSizes: ['Midmarkets'],
    topics: ['Customer Service', 'Sales'],
  },
  {
    id: 'tasc-dir',
    customer: 'TASC Outsourcing',
    title: 'TASC Outsourcing increases email response rates by 6x with Agentforce',
    description:
      'Manual prospecting can slow down sales momentum. With Agentforce doing the heavy-lifting, TASC’s sales reps reach new heights of productivity.',
    href: 'https://www.salesforce.com/in/customer-stories/tasc-outsourcing/',
    image: inAsset('2025/10/TASC-AgentForce-copy.png?w=1280'),
    imageAlt: 'TASC Outsourcing customer story',
    products: ['Agentforce', 'Sales Cloud'],
    industries: ['Professional Services'],
    businessSizes: ['Midmarkets'],
    topics: ['AI', 'Sales'],
  },
  {
    id: 'razorpay',
    customer: 'Razorpay',
    title:
      'Razorpay turns high-velocity payments data into faster, smarter business decisions.',
    description:
      'Unified merchant insights empower sales and support teams to act quickly in a fast-moving fintech market.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2025/09/AdobeStock_1391901034.png?w=1280'),
    imageAlt: 'Razorpay customer story',
    products: ['Data 360', 'Tableau', 'Sales Cloud'],
    industries: ['Financial Services', 'Technology'],
    businessSizes: ['Enterprises'],
    topics: ['Analytics', 'Data Management'],
  },
  {
    id: 'dr-reddys',
    customer: "Dr. Reddy's Laboratories",
    title: "Dr. Reddy’s Laboratories supercharges HCP engagement with unified data",
    description:
      'Connected data gives field teams a complete view of healthcare professionals for timely, compliant engagement.',
    href: 'https://www.salesforce.com/in/customer-stories/',
    image: inAsset('2025/09/AdobeStock_1461666385.png?w=1280'),
    imageAlt: "Dr. Reddy's Laboratories customer story",
    products: ['Data 360', 'Health Cloud'],
    industries: ['Healthcare and Life Sciences'],
    businessSizes: ['Enterprises'],
    topics: ['Data Management', 'Customer Service'],
  },

  // Page 2 — Featured India & Global customer stories
  {
    id: 'air-india-dir',
    customer: 'Air India',
    title: 'Air India delivers effortless, world-class service with Einstein.',
    description:
      'Learn how the airline connects data to enhance generative AI and improve agent productivity.',
    href: 'https://www.salesforce.com/in/customer-stories/air-india-delivers-world-class-service-data-ai/',
    image:
      'https://wp.salesforce.com/en-us/wp-content/uploads/sites/4/2024/04/production-resource-card-Air-India-720x405-1.png?w=1280',
    imageAlt: 'Air India customer story',
    products: ['Data 360', 'Service Cloud', 'Agentforce'],
    industries: ['Travel, Transportation & Hospitality'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Customer Service'],
  },
  {
    id: 'royal-enfield-dir',
    customer: 'Royal Enfield',
    title: 'Royal Enfield builds a loyal biker community through AI-driven marketing',
    description:
      'Learn how the motorcycle brand cements its cult status with connected, bespoke communication.',
    href: 'https://www.salesforce.com/in/resources/customer-stories/royal-enfield/',
    image: inAsset(
      '2025/11/production-card-royal-enfield-1200x675-2.jpg?resize=1024,576',
    ),
    imageAlt: 'Royal Enfield customer story',
    products: ['Data 360', 'Marketing Cloud'],
    industries: ['Manufacturing and Automotive'],
    businessSizes: ['Enterprises'],
    topics: ['Marketing', 'AI'],
  },
  {
    id: 'sai-silks-dir',
    customer: 'Sai Silks Kalamandir',
    title:
      'Sai Silks Kalamandir unifies customer data to power personalised marketing at scale',
    description:
      'Discover how Sai Silks Kalamandir uses data and insights to strengthen connections with every customer.',
    href: 'https://www.salesforce.com/in/customer-stories/Sai-Silks-Kalamandir/',
    image: inAsset('2026/04/KLM_0317.webp?w=1280'),
    imageAlt: 'Sai Silks Kalamandir customer story',
    products: ['Data 360', 'Marketing Cloud'],
    industries: ['Retail'],
    businessSizes: ['Midmarkets'],
    topics: ['Data Management', 'Marketing'],
  },
  {
    id: 'uti-amc-dir',
    customer: 'UTI AMC',
    title: 'UTI AMC unifies 20M+ investor profiles to power hyper-personalised campaigns',
    description:
      'Harnessing a unified customer view and automated journeys reimagines investor engagement and trust.',
    href: 'https://www.salesforce.com/in/customer-stories/uti-amc/',
    image: inAsset('2025/09/AdobeStock_938728229.png?w=1280'),
    imageAlt: 'UTI AMC customer story',
    products: ['Data 360', 'Marketing Cloud'],
    industries: ['Financial Services'],
    businessSizes: ['Enterprises'],
    topics: ['Data Management', 'Marketing'],
  },
  {
    id: 'genpact-dir',
    customer: 'Genpact',
    title: 'Genpact builds an advanced tech ecosystem powered by AI + data + automation',
    description:
      'Learn how the company is reimagining organisation-wide processes and customer experiences.',
    href: 'https://www.salesforce.com/in/customer-stories/genpact/',
    image: inAsset('2025/04/AdobeStock_538336549.jpeg?w=1280'),
    imageAlt: 'Genpact customer story',
    products: ['Data 360', 'Agentforce', 'Sales Cloud'],
    industries: ['Professional Services', 'Technology'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Automation'],
  },
  {
    id: 'ambuja-neotia-dir',
    customer: 'Ambuja Neotia',
    title: 'Ambuja Neotia enriches experiences with Agentforce and a 360 customer view',
    description:
      'Digital labour and a 360-degree customer view boost rep efficiency and drive round-the-clock support.',
    href: 'https://www.salesforce.com/in/customer-stories/ambuja-neotia/',
    image: inAsset('2025/08/Marquee.png?w=1280'),
    imageAlt: 'Ambuja Neotia customer story',
    products: ['Agentforce', 'Service Cloud'],
    industries: ['Construction & Real Estate'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Customer Service'],
  },
  {
    id: 'kawasaki',
    customer: 'Kawasaki Engines',
    title: 'Kawasaki explores natural-language app building',
    description:
      'Kawasaki’s IT strategy team uses Salesforce to create dashboards and tools faster across teams.',
    href: 'https://www.salesforce.com/customer-stories/kawasaki-engines-tony-gondick-interview/',
    image: usAsset(
      '2026/11/Logo-card-Kawasaki-Engines-Interview-with-Tony-Gondick-1440x810-1.png',
    ),
    imageAlt: 'Kawasaki Engines story card',
    products: ['Sales Cloud', 'Slack'],
    industries: ['Manufacturing and Automotive'],
    businessSizes: ['Midmarkets'],
    topics: ['AI', 'Sales'],
  },
  {
    id: 'city-of-hope',
    customer: 'City of Hope',
    title: 'An intake agent extends cancer care beyond the clinic',
    description:
      '43% of appointments scheduled through Agentforce are made outside regular business hours.',
    href: 'https://www.salesforce.com/customer-stories/cityofhope/',
    image: usAsset('2026/11/Hub-Resource-Card-City-of-Hope-1440x810-1.webp'),
    imageAlt: 'City of Hope customer story image',
    products: ['Health Cloud', 'Agentforce'],
    industries: ['Healthcare and Life Sciences'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Customer Service'],
  },
  {
    id: 'bombardier-agentic-enterprise',
    customer: 'Bombardier',
    title: 'Bombardier connects work across the aircraft lifecycle',
    description:
      'Salesforce connects data, sales, agents, and service from an aircraft’s first pitch through field repair.',
    href: 'https://www.salesforce.com/customer-stories/bombardier/',
    image: usAsset('2026/11/Logo-card-Bombardier-1440x810-1.png'),
    imageAlt: 'Bombardier customer story image',
    products: ['Agentforce', 'Field Service Cloud', 'Sales Cloud'],
    industries: ['Manufacturing and Automotive'],
    businessSizes: ['Enterprises'],
    topics: ['Customer Service', 'Sales'],
  },
  {
    id: 'simplyhealth',
    customer: 'Simplyhealth',
    title: 'Simplyhealth looks to unlock value from a decade of data',
    description:
      'The healthcare provider simplifies legacy systems to get more value from its CRM investment.',
    href: 'https://www.salesforce.com/customer-stories/simplyhealth/tim-gough-interview/',
    image: usAsset(
      '2026/11/Logo-card-Simplyhealth-Interview-with-Tim-Gough-1440x810-1.png',
    ),
    imageAlt: 'Simplyhealth customer story image',
    products: ['Marketing Cloud', 'Data 360'],
    industries: ['Healthcare and Life Sciences'],
    businessSizes: ['Midmarkets'],
    topics: ['Data Management'],
  },
  {
    id: 'medivest',
    customer: 'Medivest',
    title: 'Medivest improves case visibility',
    description:
      'The organisation connects its teams and partners in Salesforce and reports a 75% improvement in audit efficiency.',
    href: 'https://www.salesforce.com/customer-stories/medivest/',
    image: usAsset('2026/11/story-medivest-og.jpg'),
    imageAlt: 'Medivest customer story image',
    products: ['Sales Cloud', 'Service Cloud'],
    industries: ['Financial Services'],
    businessSizes: ['Small-Midsize Businesses'],
    topics: ['Customer Service'],
  },
  {
    id: 'aflac',
    customer: 'Aflac Japan',
    title: 'Aflac Japan prepares personalised proposals with Agentforce',
    description:
      'Agentforce uses unified customer context to help representatives prepare tailored plans faster.',
    href: 'https://www.salesforce.com/customer-stories/aflac/',
    image: usAsset('2026/11/Logo-card-Aflac-1440x810-1.png'),
    imageAlt: 'Aflac Japan customer story image',
    products: ['Agentforce', 'Financial Services Cloud', 'Data 360'],
    industries: ['Financial Services'],
    businessSizes: ['Enterprises'],
    topics: ['AI', 'Sales'],
  },
];

export const nextStepSection = {
  heading: 'Ready to take the next step?',
  backdropImage: usAsset('2023/07/contact-us-footer.jpg?resize=1536,576'),
  cards: [
    {
      id: 'watch-demo',
      title: 'Watch a demo.',
      description: 'See how Salesforce can help your business succeed today.',
      ctaLabel: 'Watch now',
      href: 'https://www.salesforce.com/in/form/demo/product-demos/',
      external: true,
      icon: usAsset('2024/08/screen.svg'),
    },
    {
      id: 'talk-expert',
      title: 'Talk to an expert.',
      description: 'Tell us a bit more so the right person can keep in touch faster.',
      ctaLabel: 'Request a call',
      href: '/contact',
      external: false,
      icon: usAsset('2024/08/call.svg'),
    },
    {
      id: 'stay-updated',
      title: 'Stay up to date.',
      description:
        'Get the latest research, industry insights and product news delivered straight to your inbox.',
      ctaLabel: 'Sign up for the newsletter',
      href: 'https://www.salesforce.com/in/form/other/role-based-newsletter/',
      external: true,
      icon: usAsset('2024/08/email.svg'),
    },
  ],
};
