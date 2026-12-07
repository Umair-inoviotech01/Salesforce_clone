/**
 * About Salesforce / Our Story page data.
 * Extracted verbatim from live https://www.salesforce.com/in/company/our-story/.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

const usAsset = (path) =>
  `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const ourStoryHero = {
  line1: 'We’re Salesforce,',
  line2Prefix: 'the ',
  line2Accent: '#1 AI CRM.',
  body: 'Since we opened our doors in 1999, we’ve had a singular focus — helping our customers improve their customer relationships. We’ve been leaders in AI for over 10 years, fuelling productivity for our customers so they can deliver exceptional experiences to their own. It’s no surprise, then, that over 150,000 companies worldwide now trust Salesforce to drive growth.',
  background: usAsset('2024/12/marquee-our-story-bg.jpg?resize=2048,640'),
  foreground: usAsset('2024/12/Product_Overview_Agentforce_11.5-Update.png'),
  foregroundAlt:
    'Three Trailblazers in hoodies stand beside Salesforce robot mascots Agent Astro, Agent Codey and Agent Einstein.',
};

export const agentforceInnovation = {
  sectionHeading: 'We’re innovating our way into customers’ hearts.',
  title: 'Meet Agentforce. What AI was meant to be.',
  body: 'Businesses succeed when they create meaningful connection. Agentforce fuels connection, multiplying your workforce with autonomous agents that can serve customers round the clock and help your employees work better and faster. With specialised, customisable AI agents working together with humans across sales, service, marketing, commerce and IT, it’s easy to deliver amazing experiences that customers love.',
  ctaLabel: 'Explore Agentforce',
  ctaHref: '/products/agentforce',
  video: {
    uuid: 'SoaZMzbG3LrFckm9uqeBk3',
    title: 'What is Agentforce?',
    poster: 'https://cdn.vidyard.com/thumbnails/44571342/kk5eJ55wqklacOGWsbh_zKpAnC63KPLk.jpg',
  },
};

export const historyTimeline = {
  heading: 'A history of firsts that put customers first.',
  image: usAsset('2024/12/1-up-history.jpg?resize=1536,1024'),
  imageAlt:
    'A timeline featuring images of key moments in Salesforce history, beginning with the original office in a Telegraph Hill flat.',
  checkIcon: 'https://a.sfdcstatic.com/shared/images/pbc/icons/check.svg',
  ctaLabel: 'Learn about our products',
  ctaHref: '/products',
  milestones: [
    {
      year: '1999',
      beforeLink:
        'Salesforce opens its doors, pioneering software as a Service (SaaS) by bringing Customer Relationship Management software (',
      linkLabel: 'CRM',
      linkHref: '/crm/what-is-crm',
      afterLink: ') to the cloud.',
    },
    {
      year: '2009',
      text: 'Service Cloud transforms customer service with unified customer information and automation.',
    },
    {
      year: '2012',
      text: 'Gartner ranks Salesforce #1 in CRM.',
    },
    {
      year: '2016',
      text: 'Einstein is born, ushering in the AI CRM era with predictive insights and personalised recommendations.',
    },
    {
      year: '2024',
      text: 'Agentforce defines a new era of customer engagement with autonomous agents that work 24/7, take action and seamlessly hand off to humans.',
    },
  ],
};

export const customerVideoTabs = {
  heading: 'Helping customers succeed. It’s a Salesforce thing.',
  secondaryCtaLabel: 'Explore all stories',
  secondaryCtaHref: '/customer-stories',
  tabs: [
    {
      id: 'wiley',
      label: 'Wiley',
      quote: '“Agentforce outperforms our old chatbot by over 40%.”',
      authorName: 'Kevin Quigley',
      authorRole: 'Senior Manager, CT Technology & Solutions, Wiley',
      ctaLabel: 'See the Wiley story',
      ctaHref: 'https://www.salesforce.com/in/customer-stories/wiley/',
      video: {
        uuid: 'DW8w9ZPQWqNP1CnpJ5tDLn',
        title: 'Wiley Agentforce customer story',
        poster:
          'https://cdn.vidyard.com/thumbnails/Q0OU_0FN60h2Pg2D-N9uAA/69ae2458075ff8e6190dc8.jpg',
      },
    },
    {
      id: 'opentable',
      label: 'OpenTable',
      quote:
        '“Service Cloud and Agentforce help us to deliver effortless experiences that diners and restaurants love.”',
      authorName: 'George Pokorny',
      authorRole: 'Senior Vice President of Global Customer Success, OpenTable',
      ctaLabel: 'See the OpenTable story',
      ctaHref: 'https://www.salesforce.com/in/customer-stories/opentable/',
      video: {
        uuid: 'qsadcEetBdRfHk2hbsLCu4',
        title: 'OpenTable Service Cloud and Agentforce customer story',
        poster:
          'https://cdn.vidyard.com/thumbnails/44608800/FW9Ukv2rPGVeG6sS_JzO8fQ_WqkJbp_N.jpg',
      },
    },
    {
      id: 'saks',
      label: 'Saks',
      quote:
        '“Agentforce will free up our people to work in a different way with our clients. It isn’t going to replace, it’s going to augment.”',
      authorName: 'Mark Metrick',
      authorRole: 'CEO, Saks Global',
      ctaLabel: 'See the Saks story',
      ctaHref: 'https://www.salesforce.com/in/customer-stories/saks/',
      video: {
        uuid: 'nwHMabmxihL7GMTY7h6dsn',
        title: 'Saks Agentforce customer story',
        poster:
          'https://cdn.vidyard.com/thumbnails/P6-nKc3aEd5bioyIhQ__SQ/110abe09a02f73690c9fcb.jpg',
      },
    },
    {
      id: 'fedex',
      label: 'FedEx',
      quote: 'FedEx grows delivering revenue with unified B2B data in one view.',
      body: 'Data 360 brings web, delivery and account data together for more effective sales follow-up.',
      ctaLabel: 'See the FedEx story',
      ctaHref: 'https://www.salesforce.com/in/customer-stories/fedex/',
      video: {
        uuid: 'aDeSiy4p5JYrsMSDXPZbq5',
        title: 'FedEx Data 360 customer story',
        poster:
          'https://cdn.vidyard.com/thumbnails/44612228/R2Zy__CfsZdYSJaAeYD5cY2CcSTA5QNP.jpg',
      },
    },
  ],
};

export const impactEcosystemBand = {
  heading:
    'Every product we offer plays a part in building the connections that drive success — and that success can be harnessed to create positive change.',
  image: usAsset('2024/12/text-every-product-bg.webp?resize=2048,445'),
  imageAlt:
    'Trailblazer surrounded by floating Salesforce Agentforce, Slack, Analytics, and Commerce cloud icons',
};

export const trailblazersSection = {
  heading: 'We are Trailblazers.',
  body: 'We’re not a typical company. And that’s by design. We call our community of Salesforce employees, customers and partners “Trailblazers.” Trailblazers around the world reach across roles, companies and industries to help one another learn, grow and succeed.',
  ctaLabel: 'Explore Trailblazer Community',
  ctaHref: '/support/trailblazer-community',
  image: usAsset('2024/01/our-story-1-up-trailblazers.jpg?resize=2048,640'),
  imageAlt: 'Together we are trailblazers',
};

export const valuesSection = {
  heading: 'Driven by our values.',
  subtitle:
    'Our core values guide everything we do as a company and as people. Our mission is to bring out the best in one another, deliver success to our customers and inspire the entire industry through our actions.',
  cards: [
    {
      id: 'trust',
      title: 'In trust we trust.',
      body: 'Trust is our #1 value. We build trust with stakeholders by leading with ethics and through the integrity of our technology. We are dedicated to transparency, deep listening and delivering on our commitments.',
      linkLabel: 'Start building trust',
      href: '/company/trust',
      image: usAsset('2024/12/story-values-page-trust-img.webp?resize=2048,2048'),
      imageAlt:
        'Four Salesforce mascots hold out a picnic blanket as a safety net while Codey reaches for honey in a beehive on a branch above.',
    },
    {
      id: 'customer-success',
      title: 'When our customers succeed, we succeed.',
      body: 'So we champion them to achieve extraordinary things. We innovate and expand our business offerings to provide our stakeholders with new avenues to achieve ever greater success.',
      linkLabel: 'Read success stories',
      href: '/customer-stories',
      image: usAsset('2024/12/story-values-page-success-img.webp?resize=2048,2048'),
      imageAlt:
        'Salesforce mascots Einstein, Astro, Appy and Codey cross the finish line of a foot race together.',
    },
    {
      id: 'innovation',
      title: 'Sparking change with innovation.',
      body: 'Our customers’ input helps us to develop products that best serve their business needs. Providing continual technology releases and new initiatives gives them a competitive advantage.',
      linkLabel: 'See latest innovations',
      href: '/company/innovation',
      image: usAsset('2024/12/story-values-page-innovation-img.webp?resize=2048,2048'),
      imageAlt:
        'Salesforce mascots Einstein, Astro and Codey 3-D print miniature images of themselves.',
    },
    {
      id: 'equality',
      title: 'Equality for all.',
      body: 'We believe everyone should be seen, heard, valued and empowered to succeed. Hearing diverse perspectives fuels innovation, deepens connections between people and makes us a better company.',
      linkLabel: 'Follow our journey',
      href: '/company/equality',
      image: usAsset('2024/12/story-values-page-equality-img.webp?resize=2048,2048'),
      imageAlt:
        'Four Salesforce mascots stand on different size stumps so that they are all exactly the same height as mascot Codey.',
    },
    {
      id: 'sustainability',
      title: 'Net zero, now.',
      body: 'We lead boldly to address the climate emergency and accelerate the world’s journey to net zero. We know that the wellbeing of our planet and our most vulnerable communities rests on a healthy climate.',
      linkLabel: 'Go net zero now',
      href: '/company/sustainability',
      image: usAsset('2024/12/story-values-page-sustainability-img.webp?resize=2048,2048'),
      imageAlt: 'Salesforce mascots Codey and Astro plant seedling trees together.',
    },
  ],
};

export const stakeholderPledge = {
  heading: 'We believe business is the greatest platform for change.',
  body: 'We are passionate proponents of stakeholder capitalism, committed to doing well by all our stakeholders — our customers, employees, partners, communities, the planet and society as a whole. And we lead by example, spearheading initiatives in philanthropy, racial equality and justice, climate action and advocacy and the ethical and humane use of technology.',
  ctaLabel: 'See our values in action',
  ctaHref: '/company/impact',
  pledgeTitle: 'A win-win-win approach.',
  pledgeBody:
    'Our founders launched the 1-1-1 model, which commits 1% of our equity, our technology and our peoples’ time to improving education, equality and the environment for everyone. Today, more than 18,000 companies worldwide have joined us in our Pledge 1% movement.',
  pledgeCtaLabel: 'Take the Pledge',
  pledgeCtaHref: '/company/philanthropy',
  video: {
    uuid: 'sUbbFrdms6Ae7yBLBtnESL',
    title: '1% to change the world',
    poster: 'https://cdn.vidyard.com/thumbnails/41682345/3CvSZih71RiP2FuO0zkGhA.jpg',
  },
};

export const learnMoreAboutUs = {
  heading: 'Learn more about us.',
  cards: [
    {
      id: 'careers',
      title: 'Careers',
      body: 'Be a part of the future of AI in business.',
      linkLabel: 'Find Salesforce careers',
      href: '/company/careers',
      image: usAsset('2024/12/story-careers.webp?resize=2048,1153'),
      imageAlt: 'A group of Salesforce employees sit, arm-in-arm, on a bench in the woods.',
    },
    {
      id: 'investors',
      title: 'Investor Relations',
      body: 'Learn more about us and our financial results.',
      linkLabel: 'Explore investor relations',
      href: '/company/investors',
      image: usAsset('2024/12/story-investors_4d9e62.jpg?resize=2048,1153'),
      imageAlt: 'Agentforce mascots Agent Astro and Agent Einstein hover above a mountain range.',
    },
    {
      id: 'awards',
      title: 'Awards and Recognition',
      body: 'Focusing on customers has its rewards.',
      linkLabel: 'See all awards',
      href: '/company/newsroom',
      image: usAsset('2024/12/story-awards.webp?resize=1536,865'),
      imageAlt: 'A photo collage with text that reads, "One of the world’s most admired companies."',
    },
  ],
};

export const ourStoryCloser = {
  heading: 'Questions? We’ll put you on the right path.',
  body: 'Ask about Salesforce products, pricing, implementation or anything else. Our highly trained reps are standing by, ready to help.',
  ctaLabel: 'Contact us',
  ctaHref: '/contact',
  image: usAsset('2022/12/closer-small.jpg?resize=1024,683'),
  imageAlt: 'Two Trailblazers smiling',
};
