const indBottomImg =
  'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/10/nav-industries-bottom-desktop.jpg?w=840';

export const secondaryNav = [
  {
    id: 'industries',
    label: 'Industries',
    type: 'flyout',
    promo: {
      title: 'Explore Salesforce for industries.',
      body: 'Get industry-specific innovations that modernise your business, save time, and lower costs.',
      ctaLabel: 'See all industries',
      ctaHref: '/industries',
      topImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/10/nav-industries-promo-sky-desktop.jpg?w=840',
      bottomImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/09/nav-industries-promo-bottom-desktop-1.png?w=420',
    },
    items: [
      {
        id: 'automotive',
        label: 'Automotive',
        title: 'Automotive',
        description: 'Drive a lifetime of loyalty.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-automotive.svg?w=1024',
        href: '/industries/automotive',
        cta: 'Explore automotive solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'OEM', href: '/industries/automotive' },
          { label: 'Dealer/Retailers', href: '/industries/automotive' },
          { label: 'Captive', href: '/industries/automotive' },
          { label: 'Software-Defined Vehicle (SDV)', href: '/industries/automotive' },
          { label: 'Automotive Cloud', href: '/industries/automotive' },
          { label: 'Automotive Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'communications',
        label: 'Communications',
        title: 'Communications',
        description: 'Deliver the connected future, faster.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-communications.svg?w=1024',
        href: '/industries/communications',
        cta: 'Explore communications solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Unify the Telecom Customer Journey', href: '/industries/communications' },
          { label: 'Accelerate Communication Sales', href: '/industries/communications' },
          { label: 'Simplify Wholesale Transactions', href: '/industries/communications' },
          { label: 'Light up Fibre Experiences', href: '/industries/communications' },
          { label: 'Fulfil the Perfect Order', href: '/industries/communications' },
          { label: 'Optimise Telecom Customer Service', href: '/industries/communications' },
          { label: 'Communications Cloud', href: '/industries/communications' },
          { label: 'Communications Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'construction',
        label: 'Construction & Real Estate',
        title: 'Engineering, Construction & Real Estate',
        description: 'Achieve operational excellence.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-eng.svg?w=1024',
        href: '/industries/construction',
        cta: 'Explore engineering, construction and real estate',
        bottomImage: indBottomImg,
        links: [
          { label: 'Real Estate', href: '/industries/construction' },
          { label: 'Engineering & Construction', href: '/industries/construction' },
          { label: 'Residential & Commercial Services', href: '/industries/construction' },
        ],
      },
      {
        id: 'consumer-goods',
        label: 'Consumer Goods',
        title: 'Consumer Goods',
        description: 'Deliver profitable growth.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-consumer-goods.svg?w=1024',
        href: '/industries/consumer-goods',
        cta: 'Explore consumer goods solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Fast-Moving Consumer Goods', href: '/industries/consumer-goods' },
          { label: 'Home Durables', href: '/industries/consumer-goods' },
          { label: 'Distributors', href: '/industries/consumer-goods' },
          { label: 'Apparel, Footwear and Accessories', href: '/industries/consumer-goods' },
          { label: 'Beauty', href: '/industries/consumer-goods' },
          { label: 'Consumer Goods Cloud', href: '/industries/consumer-goods' },
          { label: 'Consumer Goods Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'education',
        label: 'Education',
        title: 'Education',
        description: 'Deliver connected education journeys for life on the #1 AI CRM.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-education.svg?w=1024',
        href: '/industries/education',
        cta: 'Explore education solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Recruitment & Admissions', href: '/industries/education' },
          { label: 'Academic Operations', href: '/industries/education' },
          { label: 'Student Success', href: '/industries/education' },
          { label: 'Advancement & Alumni Relations', href: '/industries/education' },
          { label: 'Communications, Marketing and Engagement', href: '/industries/education' },
          { label: 'Lifelong Learning', href: '/industries/education' },
          { label: 'K-12', href: '/industries/education' },
          { label: 'Education Cloud', href: '/industries/education' },
          { label: 'Education Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'energy',
        label: 'Energy & Utilities',
        title: 'Energy & Utilities',
        description: 'Lead the energy transition.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-energy.svg?w=1024',
        href: '/industries/energy',
        cta: 'Explore energy & utilities solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Power & Utilities', href: '/industries/energy' },
          { label: 'Oil & Gas', href: '/industries/energy' },
          { label: 'Energy & Utilities Cloud', href: '/industries/energy' },
          { label: 'Energy & Utilities Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'financial-services',
        label: 'Financial Services',
        title: 'Financial Services',
        description: 'Empower your customer’s financial success with trusted AI.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-fin-services.svg?w=1024',
        href: '/industries/financial-services',
        cta: 'Explore financial services solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Scale Service', href: '/industries/financial-services' },
          { label: 'Streamline Onboarding', href: '/industries/financial-services' },
          { label: 'Personalise Engagement', href: '/industries/financial-services' },
          { label: 'Modernise Insurance Sales', href: '/industries/financial-services' },
          { label: 'Next Gen Service for Banking', href: '/industries/financial-services' },
          { label: 'Next Gen Advisor for Wealth', href: '/industries/financial-services' },
          { label: 'Financial Services Cloud', href: '/industries/financial-services' },
          { label: 'Financial Services Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'healthcare',
        label: 'Healthcare',
        title: 'Healthcare',
        description: 'Accelerate outcomes with Agentforce 360 for Health.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-healthcare.svg?w=1024',
        href: '/industries/healthcare',
        cta: 'Explore healthcare solutions',
        links: [
          { label: 'Provider', href: '/industries/healthcare' },
          { label: 'Health Cloud', href: '/industries/healthcare' },
          { label: 'Health Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'life-sciences',
        label: 'Life Sciences',
        title: 'Life Sciences',
        description: 'Improve clinical and commercial outcomes with Agentforce 360 for Life Sciences.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/10/icon-ind-life-science.svg?w=1024',
        href: '/industries/life-sciences',
        cta: 'Explore life sciences solutions',
        links: [
          { label: 'Pharma', href: '/industries/life-sciences' },
          { label: 'Life Sciences Cloud', href: '/industries/life-sciences' },
          { label: 'Life Sciences Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'manufacturing',
        label: 'Manufacturing',
        title: 'Manufacturing',
        description: 'Connect the value chain.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-manufacturing.svg?w=1024',
        href: '/industries/manufacturing',
        cta: 'Explore manufacturing solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Modernise Commercial Operations', href: '/industries/manufacturing' },
          { label: 'Transform the Service Experience', href: '/industries/manufacturing' },
          { label: 'Simplify Partner Engagement', href: '/industries/manufacturing' },
          { label: 'Manufacturing Cloud', href: '/industries/manufacturing' },
          { label: 'Manufacturing Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'media',
        label: 'Media',
        title: 'Media',
        description: 'Cultivate loyal audiences faster.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-media.svg?w=1024',
        href: '/industries/media',
        cta: 'Explore media solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Accelerate Advertising Sales', href: '/industries/media' },
          { label: 'Automate Media and Entertainment Processes', href: '/industries/media' },
          { label: 'Grow Subscriber Relationships', href: '/industries/media' },
          { label: 'Maximise Audience Engagement', href: '/industries/media' },
          { label: 'Streamline Production and Operations', href: '/industries/media' },
          { label: 'Media Cloud', href: '/industries/media' },
          { label: 'Media Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'nonprofit',
        label: 'Nonprofit',
        title: 'Nonprofit',
        description: 'Build relationships that drive change.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-nonprofit.svg?w=1024',
        href: '/industries/nonprofit',
        cta: 'Explore nonprofit solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Fundraising', href: '/industries/nonprofit' },
          { label: 'Marketing and Engagement', href: '/industries/nonprofit' },
          { label: 'Programme and Outcome Management', href: '/industries/nonprofit' },
          { label: 'IT Operations for Nonprofit', href: '/industries/nonprofit' },
          { label: 'Grantmaking', href: '/industries/nonprofit' },
          { label: 'Volunteer Management', href: '/industries/nonprofit' },
          { label: 'Nonprofit Cloud', href: '/industries/nonprofit' },
          { label: 'Nonprofit Cloud Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'professional-services',
        label: 'Professional Services',
        title: 'Professional Services',
        description: 'Increase client trust.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-pro-services.svg?w=1024',
        href: '/industries/professional-services',
        cta: 'Explore professional services solutions',
        links: [
          { label: 'Accounting, Tax and Audit', href: '/industries/professional-services' },
          { label: 'Consulting', href: '/industries/professional-services' },
          { label: 'Staffing and Recruiting', href: '/industries/professional-services' },
          { label: 'Legal', href: '/industries/professional-services' },
        ],
      },
      {
        id: 'public-sector',
        label: 'Public Sector',
        title: 'Public Sector',
        description: 'Modernise government service.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-public-sector.svg?w=1024',
        href: '/industries/public-sector',
        cta: 'Explore public sector solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Federal/National', href: '/industries/public-sector' },
          { label: 'State and Local', href: '/industries/public-sector' },
          { label: 'Defence and National Security', href: '/industries/public-sector' },
          { label: 'Government Cloud', href: '/industries/public-sector' },
          { label: 'Public Sector Solutions', href: '/industries/public-sector' },
          { label: 'Government Cloud Pricing', href: '/pricing' },
          { label: 'Public Sector Apps Pricing', href: '/pricing' },
        ],
      },
      {
        id: 'retail',
        label: 'Retail',
        title: 'Retail',
        description: 'Smarter retail starts with Salesforce.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-retail.svg?w=1024',
        href: '/industries/retail',
        cta: 'Explore retail solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Fashion', href: '/industries/retail' },
          { label: 'Restaurants', href: '/industries/retail' },
          { label: 'Grocery, Drug and Convenience Shops', href: '/industries/retail' },
          { label: 'Mass Merchants and Department Shops', href: '/industries/retail' },
          { label: 'Retail Cloud POS', href: '/industries/retail' },
        ],
      },
      {
        id: 'technology',
        label: 'Technology',
        title: 'Technology',
        description: 'Drive cost-efficient growth with intelligent automated processes.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-tech.svg?w=1024',
        href: '/industries/technology',
        cta: 'Explore technology solutions',
        bottomImage: indBottomImg,
        links: [
          { label: 'Unlock Partner Growth', href: '/industries/technology' },
          { label: 'Drive Recurring Revenue', href: '/products/revenue-management' },
        ],
      },
      {
        id: 'travel',
        label: 'Travel, Transportation & Hospitality',
        title: 'Travel, Transportation & Hospitality',
        description: 'Deliver connected experiences.',
        icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-ind-travel.svg?w=1024',
        href: '/industries/travel',
        cta: 'Explore travel, transportation and hospitality experiences',
        bottomImage: indBottomImg,
        links: [
          { label: 'Travel', href: '/industries/travel' },
          { label: 'Transportation and Logistics', href: '/industries/travel' },
          { label: 'Hospitality', href: '/industries/travel' },
        ],
      },
      {
        id: 'all-industries',
        label: 'See all industries',
        href: '/industries',
        isFooterLink: true,
      },
    ],
  },
  {
    id: 'customers',
    label: 'Customers',
    type: 'flyout',
    promo: {
      title: 'Explore success stories.',
      body: 'See how our customers transform their businesses with CRM + AI + Data + Trust.',
      ctaLabel: 'See all stories',
      ctaHref: '/customer-stories',
      topImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/06/nav-customers-l3-default-top-desktop.jpg?w=840',
      bottomImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2023/09/nav-customers-l3-default-bottom-desktop.jpeg?w=840',
    },
    items: [
      {
        id: 'customer-stories',
        label: 'Customer Stories',
        title: 'Customer Stories',
        description: 'Explore success stories from customers of all sizes, in every industry.',
        href: '/customer-stories',
        cta: 'See all stories',
        bottomImage:
          'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2023/09/nav-customers-l3-customer-stories-bottom-desktop.jpeg?w=840',
        links: [
          { label: 'Tableau Stories', href: '/customers/tableau' },
          { label: 'MuleSoft Stories', href: '/customers/mulesoft' },
          { label: 'Slack Stories', href: '/customers/slack' },
          { label: 'Heroku Stories', href: '/customers/heroku' },
        ],
      },
      {
        id: 'salesforce-on-salesforce',
        label: 'Salesforce on Salesforce Stories',
        title: 'Salesforce on Salesforce Stories',
        description:
          'Explore success stories of how Salesforce uses our own technology to run every part of our business.',
        href: '/customers/salesforce-on-salesforce',
        cta: 'See all stories',
        links: [],
      },
      {
        id: 'trailblazer-stories',
        label: 'Trailblazer Stories',
        title: 'Trailblazer Stories',
        description:
          'Meet the innovators driving business impact and building successful careers with Salesforce.',
        href: '/customers/trailblazer-stories',
        cta: 'See all stories',
        links: [
          { label: 'Trailblazer Series', href: '/customers/trailblazer-series' },
          { label: 'Trailblazer 360 Blog', href: '/customers/blog' },
          { label: 'Be a Trailblazer', href: '/customers/be-a-trailblazer' },
        ],
      },
    ],
  },
  {
    id: 'events',
    label: 'Events',
    type: 'flyout',
    promo: {
      title: 'Salesforce Events',
      body: 'Join us in person or on Salesforce+ to experience expert-led learning and groundbreaking innovation.',
      ctaLabel: 'See all events',
      ctaHref: '/events',
      topImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/06/nav-events-top-image-1.png?w=840',
      bottomImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/11/nav-events-bottom-image-1.png?w=840',
    },
    items: [
      {
        id: 'world-tours',
        label: 'World Tours',
        title: 'World Tours',
        description:
          'Join us in cities around the world to experience the latest Salesforce innovations in apps, data, and agents. Connect with leaders and experts from your industry at a World Tour near you.',
        href: '/events',
        cta: 'Learn more',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Find a World Tour near you',
            description:
              'Browse current World Tour events, or sign up today to be the first to know when one is coming to a city near you.',
            href: '/events/world-tours',
          },
          {
            label: 'World Tour New York',
            description: 'Unlock more value across your business. All in one day.',
            href: '/events/world-tour-nyc',
          },
          {
            label: 'World Tour Essentials Philadelphia',
            description: 'Experience expert-led sessions and product announcements on demand.',
            href: '/events/world-tour-philadelphia',
          },
        ],
      },
      {
        id: 'dreamforce',
        label: 'Dreamforce',
        title: 'Dreamforce',
        description:
          'Catch all the groundbreaking innovations, inspiring keynotes, and unforgettable moments now streaming free on Salesforce+.',
        href: '/events/dreamforce',
        cta: 'Find out more',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Save the date for Dreamforce 2027',
            description:
              'Join the list to be among the first to know when registration opens and receive the latest Dreamforce announcements.',
            href: '/events/dreamforce-2027',
          },
          {
            label: 'Dreamforce 2026 Main Keynote',
            description:
              'Discover what it means to become an Agentic Enterprise, where humans, agents, and platforms together promote customer success.',
            href: '/events/dreamforce-keynote',
          },
          {
            label: 'Dreamforce 2026 Must-See Moments',
            description:
              'Explore groundbreaking innovations powered by the #1 agentic CRM to drive customer success and transform your enterprise.',
            href: '/events/dreamforce-moments',
          },
        ],
      },
      {
        id: 'agentforce-world-tours',
        label: 'Agentforce World Tours',
        title: 'Agentforce World Tours',
        description:
          'Join us in cities around the world to experience the latest Salesforce innovations in apps, data, and agents. Connect with leaders and experts from your industry at an Agentforce World Tour near you.',
        href: '/events',
        cta: 'Find out more',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Agentforce World Tour Mumbai 2026',
            description:
              'Join us at Agentforce World Tour Mumbai to explore agentic AI, CRM innovation, and future-ready solutions.',
            href: '/events/world-tours',
          },
        ],
      },
      {
        id: 'tableau-conference',
        label: 'Tableau Conference',
        title: 'Tableau Conference',
        description:
          'The data and analytics event of the year, where AI, analytics, and trusted data come together to power better decisions.',
        href: '/events/tableau-conference',
        cta: 'Learn more',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Save the date for Tableau Conference 2027',
            description:
              'Sign up now for exclusive savings, speaker announcements, and a sneak peek at the deep technical sessions and hands-on workshops.',
            href: '/events/tableau-conference-2027',
          },
          {
            label: 'Tableau Conference 2026 Highlights',
            description:
              'Stream Tableau Conference highlights on demand; keynotes, sessions, and more available anytime on Salesforce+.',
            href: '/events/tableau-highlights',
          },
          {
            label: 'Tableau Conference 2026 Keynote',
            description:
              'Watch the Tableau Conference Keynote and go from seeing to doing with agentic analytics.',
            href: '/events/tableau-keynote',
          },
        ],
      },
      {
        id: 'connections',
        label: 'Connections',
        title: 'Connections',
        description:
          'Relive the marketing event of the year, where bold marketers and breakthrough agents come together to drive big impact.',
        href: '/events/connections',
        cta: 'Learn more',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Save the date for Connections 2027',
            description:
              'Sign up now for exclusive savings, speaker announcements, and a sneak peek at the hands-on sessions, AI innovations, and networking experiences.',
            href: '/events/connections-2027',
          },
          {
            label: 'Connections 2026 Highlights',
            description:
              'Learn how companies are navigating AI agents, agentic marketing, and the future of customer experiences.',
            href: '/events/connections-highlights',
          },
          {
            label: 'Connections 2026 Keynote',
            description:
              'Join leaders at Salesforce as they tackle the role of the agentic marketer and new innovations for the Agentic Enterprise.',
            href: '/events/connections-keynote',
          },
        ],
      },
      {
        id: 'tdx',
        label: 'TDX',
        title: 'TDX',
        description:
          'Where frontier AI meets the enterprise. Get hands-on with cutting-edge AI, build intelligent apps and agents, and tackle real-world challenges alongside peers and experts.',
        href: '/events/tdx',
        cta: 'Register now',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Why attend',
            description:
              'Discover how TDX helps you take AI ideas from experimentation to production, deepen your technical expertise, and stay ahead of what’s next.',
            href: '/events/tdx-why',
          },
          {
            label: 'Sessions',
            description:
              'Get a preview of what’s coming: technical deep dives, product roadmaps, and hands-on workshops.',
            href: '/events/tdx-sessions',
          },
          {
            label: 'FAQ',
            description:
              'Find answers to your questions about registration, travel, accessibility, and making the most of your TDX experience.',
            href: '/events/tdx-faq',
          },
        ],
      },
      {
        id: 'salesforce-plus',
        label: 'Salesforce+',
        title: 'Salesforce+',
        description:
          'Fuel your professional growth and transform your company with our free live streaming and on-demand events.',
        href: '/events/salesforce-plus',
        cta: 'Visit Salesforce+',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Watch Dreamforce On-Demand',
            description: 'Stream the world’s largest, most trusted technology event.',
            href: '/events/dreamforce',
          },
          {
            label: 'Agentforce and AI',
            description: 'Join us to learn how AI agents are driving customer success.',
            href: '/events/plus-agentforce',
          },
          {
            label: 'Data, Analytics, and Integration',
            description: 'Explore data and AI demos, trainings, and release announcements.',
            href: '/events/plus-data',
          },
          {
            label: 'My List',
            description: 'Save inspiring content to watch later.',
            href: '/events/plus-mylist',
          },
        ],
      },
      {
        id: 'more-events',
        label: 'More Salesforce Events',
        title: 'More Salesforce Events',
        description:
          'Dive into highlights from past events and explore on-demand content for every role and industry.',
        href: '/events',
        cta: 'See all events',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/06/nav-events-l2-bottom-2.png?w=840',
        links: [
          {
            label: 'Webinars',
            description: 'Join live webinars or listen to on-demand webinars at any time.',
            href: '/events/webinars',
          },
          {
            label: 'Community Led',
            description:
              'Learn from peers, build your Salesforce network, and give back to the community.',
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
            description: 'Learn and get hands-on with the latest product innovations.',
            href: '/events/developers',
          },
          {
            label: 'Local User Groups',
            description: 'Join groups to meet, collaborate, and learn new skills with Trailblazers.',
            href: '/events/user-groups',
          },
        ],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Learning',
    type: 'flyout',
    promo: {
      title: 'Become a Trailblazer.',
      body: 'Unlock free hands-on learning, our global community, original series, and support.',
      ctaLabel: 'Join for free',
      ctaHref: '/learning/trailhead',
      centered: true,
    },
    items: [
      {
        id: 'trailhead',
        label: 'Learning on Trailhead',
        title: 'Learning on Trailhead',
        description:
          'Skill up for the future from anywhere with Trailhead, our free, online learning platform.',
        href: '/learning/trailhead',
        cta: 'Explore Trailhead',
        links: [
          {
            label: 'Trails',
            description: 'Explore guided learning paths to quickly learn in-demand skills.',
            href: '/learning/trails',
          },
          {
            label: 'Expert-led Learning',
            description: 'Accelerate learning with access to Salesforce experts.',
            href: '/learning/academy',
          },
          {
            label: 'Salesforce Certification',
            description: 'Earn resume-worthy Salesforce credentials.',
            href: '/learning/certification',
          },
          {
            label: 'Career Paths',
            description: 'Find your career in the Salesforce ecosystem.',
            href: '/learning/career-paths',
          },
          {
            label: 'Salesforce Academic Programs',
            description: 'Discover free curriculum and resources for students and educators.',
            href: '/learning/higher-education',
          },
        ],
      },
      {
        id: 'try-free',
        label: 'Try Salesforce for Free',
        title: 'Try Salesforce for Free',
        description:
          'Explore free trial offers for Salesforce data, analytics, and CRM products — for any size business, in any industry.',
        href: '/learning/free-trial',
        cta: 'Get started',
        links: [
          {
            label: 'Starter Suite',
            description:
              'The marketing, sales, service, and commerce tools you need to succeed — all in a single CRM suite.',
            href: '/small-business/starter',
          },
          {
            label: 'Developer Edition',
            description:
              'Build enterprise-quality apps fast and get hands-on with Agentforce and Data Cloud.',
            href: '/learning/developer-edition',
          },
        ],
      },
      {
        id: 'new-to-salesforce',
        label: 'New to Salesforce',
        title: 'New to Salesforce',
        description:
          'Salesforce is the #1 AI CRM, with AI agents, data, and CRM apps on a single, unified platform.',
        href: '/learning/what-is-salesforce',
        cta: 'Learn more about Salesforce',
        links: [
          {
            label: 'What is CRM?',
            description:
              'Learn all about what CRM is, what it does, and how it can improve customer relationships.',
            href: '/crm/what-is-crm',
          },
          {
            label: 'What is Customer 360?',
            description:
              'Salesforce’s category-leading apps for sales, service, marketing, commerce, IT, and more.',
            href: '/learning/customer-360',
          },
          {
            label: 'What are AI agents?',
            description: 'Learn more about AI agents and how they can help your business.',
            href: '/learning/ai-agents',
          },
          {
            label: 'What is Agentforce?',
            description:
              'It’s always-on digital labor augmenting every employee, department, and business process to improve customer experiences.',
            href: '/learning/agentforce-video',
          },
        ],
      },
      {
        id: 'blogs',
        label: 'Blogs',
        title: 'Blogs',
        description: 'Discover tips and insights from experts to supercharge your digital journey.',
        href: '/learning/blogs',
        cta: 'Explore all blogs',
        links: [
          {
            label: 'The 360 Blog',
            description: 'Get the latest on AI, data, digital labor, and more.',
            href: '/learning/360-blog',
          },
          {
            label: 'AI Research Blog',
            description:
              'Keep up with Salesforce’s AI research team and stay on the cutting edge of technology.',
            href: '/learning/ai-research',
          },
          {
            label: 'Developer Blog',
            description: 'Get the latest tooling innovation news, insights, and inspiration.',
            href: '/learning/developer-blog',
          },
          {
            label: 'Salesblazer',
            description:
              'Grow your career with the latest in sales content, training, and events — all part of the world’s leading sales community.',
            href: '/learning/salesblazer',
          },
        ],
      },
      {
        id: 'resources',
        label: 'Resources',
        title: 'Resources',
        description: 'Find free articles, guides, best practices, research, and more.',
        href: '/learning/resources',
        cta: 'Explore all resources',
        links: [
          {
            label: 'Analyst Reports',
            description:
              'Read the latest studies and reports from the world’s best-known business analysts.',
            href: '/learning/analyst-reports',
          },
          {
            label: 'Partners',
            description: 'Explore industry-leading Salesforce partner apps and experts.',
            href: '/partners',
          },
          {
            label: 'Developer Documentation',
            description: 'Get developer guides, tutorials, sample code, and API references.',
            href: '/learning/developer-docs',
          },
          {
            label: 'Newsletter',
            description:
              'Sign up to receive the latest Salesforce tips and insights, tailored just for you.',
            href: '/learning/newsletter',
          },
        ],
      },
    ],
  },
  {
    id: 'support',
    label: 'Support',
    type: 'flyout',
    promo: {
      title: 'Questions? We can help.',
      body: 'Get answers fast with Agentforce. Explore product documentation, access learning resources, log cases, and more.',
      ctaLabel: 'Get started',
      ctaHref: '/support',
      topImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2025/07/nav-support-l1-top.jpg?w=840',
      bottomImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/11/nav-support-l1-bottom.jpg?w=840',
    },
    items: [
      {
        id: 'help',
        label: 'Help & Documentation',
        title: 'Help & Documentation',
        description:
          'Need help? Ask Agentforce. Find documentation, access learning resources, log cases, and more – all the support you need, wherever you need it.',
        href: '/support',
        cta: 'Ask Agentforce on Salesforce Help',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/07/nav-support-l2-bottom.jpg?w=840',
        links: [
          {
            label: 'Known Issues',
            description:
              'Find up-to-date information and status about our technology bugs and workarounds.',
            href: '/support/known-issues',
          },
          {
            label: 'Developer Documentation',
            description: 'Find tutorials, sample code, developer guides, and API references.',
            href: '/support/developer-docs',
          },
          {
            label: 'Architecture Centre',
            description:
              'Explore diagrams, decision guides, and resources to build trusted, easy, and adaptable solutions.',
            href: '/support/architecture',
          },
        ],
      },
      {
        id: 'communities',
        label: 'Communities',
        title: 'Communities',
        description:
          'Meet people, learn skills, find apps and experts, and share feedback by joining Salesforce communities.',
        href: '/support/communities',
        cta: 'Explore communities',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/07/nav-support-l2-bottom.jpg?w=840',
        links: [
          {
            label: 'Trailblazer Community',
            description: 'Connect with peers to learn skills and grow.',
            href: '/support/trailblazer-community',
          },
          {
            label: 'Slack Community',
            description: 'Connect with Slack end users, admins, and developers.',
            href: '/support/slack-community',
          },
          {
            label: 'MuleSoft Community',
            description: 'Connect with MuleSoft developers, architects and business users.',
            href: '/support/mulesoft-community',
          },
          {
            label: 'Tableau Community',
            description:
              'Connect with Tableau analysts, admins, developers and business users.',
            href: '/support/tableau-community',
          },
          {
            label: 'Partner Community',
            description: 'Collaborate, learn, and manage your partner business.',
            href: '/support/partner-community',
          },
          {
            label: 'IdeaExchange',
            description: 'Help us build the Salesforce roadmap by sharing your feedback.',
            href: '/support/ideaexchange',
          },
        ],
      },
      {
        id: 'services-plans',
        label: 'Services & Plans',
        title: 'Services & Plans',
        description: 'Reach your goals with our customer success experts.',
        href: '/customer-success',
        cta: 'See all services',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/07/nav-support-l2-bottom.jpg?w=840',
        links: [
          {
            label: 'Success Plans',
            description:
              'Get the right level of support and guidance to grow your business.',
            href: '/customer-success/success-plans',
          },
          {
            label: 'Professional Services',
            description:
              'Implement, innovate, and transform your enterprise with help from Salesforce experts.',
            href: '/customer-success/professional-services',
          },
        ],
      },
      {
        id: 'account-management',
        label: 'Account management',
        title: 'Account management',
        description: 'Manage your Salesforce subscriptions and contracts.',
        href: '/support/your-account',
        cta: 'Explore Your Account features.',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/07/nav-support-l2-bottom.jpg?w=840',
        links: [
          {
            label: 'Your Account App',
            description:
              'Make payments, buy products, and manage renewals (Salesforce login required).',
            href: '/support/your-account',
          },
          {
            label: 'Billing Portal',
            description:
              'Access invoices and make payments (Trailblazer ID login required).',
            href: '/support/billing',
          },
          {
            label: 'Digital Wallet',
            description:
              'Track and manage consumption with near-real time usage data.',
            href: '/support/digital-wallet',
          },
        ],
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    type: 'flyout',
    promo: {
      title: 'Hear our story.',
      body: 'We believe in building relationships – not just between companies and customers, but among our global communities.',
      ctaLabel: 'Learn about us',
      ctaHref: '/company/our-story',
      topImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/10/nav-company-promo-sky-desktop.jpg?w=840',
      bottomImage:
        'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2022/10/nav-company-promo-bottom-desktop.jpg?w=840',
    },
    items: [
      {
        id: 'about',
        label: 'About Salesforce',
        title: 'About Salesforce',
        description: 'Learn about our history, products, and values.',
        href: '/company/our-story',
        cta: 'See our story',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [
          { label: 'What Is Salesforce?', href: '/learning/what-is-salesforce' },
          { label: 'Leadership', href: '/company/leadership' },
          { label: 'Global Offices', href: '/company/locations' },
          { label: 'Salesforce Swag Store', href: '/company/swag' },
          { label: 'Salesforce Ventures', href: '/company/ventures' },
          { label: 'Investor Relations', href: '/company/investors' },
        ],
      },
      {
        id: 'values',
        label: 'Our Values',
        title: 'Our Values',
        description:
          'We are guided by our values and strive to do well in business whilst doing good in our communities.',
        href: '/company/values',
        cta: 'See what drives us',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [
          { label: 'Trust', href: '/company/trust' },
          { label: 'Customer success', href: '/customer-stories' },
          { label: 'Innovation', href: '/company/innovation' },
          { label: 'Equality', href: '/company/equality' },
          { label: 'Sustainability', href: '/company/sustainability' },
        ],
      },
      {
        id: 'impact',
        label: 'Our Impact',
        title: 'Our Impact',
        description:
          'Business is the greatest platform for change. We use the full power of Salesforce to make the world a better place for all of our stakeholders.',
        href: '/company/impact',
        cta: 'Learn about our Impact initiatives',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [
          { label: 'Equality', href: '/company/equality' },
          { label: 'Accessibility', href: '/company/accessibility' },
          { label: 'Sustainability', href: '/company/sustainability' },
          { label: 'Philanthropy', href: '/company/philanthropy' },
          { label: 'Ethical and Humane Use', href: '/company/ethical-use' },
          { label: 'Commitment to Education', href: '/company/education' },
        ],
      },
      {
        id: 'careers',
        label: 'Careers',
        title: 'Careers',
        description: 'Start a new journey with us – a career here at Salesforce.',
        href: '/company/careers',
        cta: 'See all careers',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [{ label: 'University Recruiting', href: '/company/university' }],
      },
      {
        id: 'news',
        label: 'News',
        title: 'Newsroom',
        description: 'Stay informed with the latest news and announcements, fresh off the press.',
        href: '/company/newsroom',
        cta: 'Visit the newsroom',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [
          { label: 'Analyst Reports', href: '/learning/analyst-reports' },
          { label: 'Quarter in Review', href: '/company/quarter' },
        ],
      },
      {
        id: 'legal',
        label: 'Legal',
        href: '/company/legal',
      },
      {
        id: 'brands',
        label: 'More Salesforce Brands',
        title: 'More Salesforce Brands',
        description: 'Explore the Salesforce brands delivering success now.',
        href: '/company/brands',
        cta: 'See our brands',
        bottomImage:
          'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2022/10/nav-company-bottom-desktop.jpg?w=840',
        links: [
          { label: 'Slack', href: '/products/slack' },
          { label: 'Tableau', href: '/products/analytics' },
          { label: 'MuleSoft', href: '/products/platform/mulesoft' },
          { label: 'Informatica', href: '/products/platform/informatica' },
          { label: 'Heroku', href: '/products/platform/heroku' },
          { label: 'Qualified', href: '/company/qualified' },
          { label: 'Contentful', href: '/products/marketing/cms' },
          { label: 'Fin', href: '/products/service/fin' },
          { label: 'Listen Labs', href: '/company/listen-labs' },
        ],
      },
    ],
  },
];
