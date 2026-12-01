/**
 * Homepage Agentic Enterprise Deep Dive / resources (Phase 4H).
 * Verified from salesforce.com after G2 Recognition,
 * before “Get started with the #1 AI CRM”.
 * Images: public Salesforce Contentful CDN assets.
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Link policy:
 * - Trailhead + Slack shortlink → external (live destinations outside this clone)
 * - Salesforce.com marketing pages → /preview/... placeholders
 */

export const deepDiveSection = {
  heading: 'Your Agentic Enterprise deep dive starts here',
};

/**
 * Card fields:
 * - span: 2 = wide (lg:col-span-2), 1 = narrow
 * - theme: 'light' navy text | 'dark' white text | 'cover' image fill + white text
 * - image.placement: 'side' (wide cards) | 'stack' (narrow contain) | 'cover'
 * - ctaLabel: optional pill CTA inside the card
 * - external: open in new tab when true
 */
export const deepDiveTabs = [
  {
    id: 'learn',
    label: 'Learn new skills',
    cards: [
      {
        id: 'trailhead-learn',
        span: 2,
        theme: 'light',
        bg: '#fcc003',
        badge: 'Learning on Trailhead',
        title: 'Skill up for the Agentforce era with Trailhead',
        ctaLabel: 'Start learning for free',
        href: 'https://trailhead.salesforce.com/',
        external: true,
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/1DjJEJ0MTOYvtzAQSuINWN/dcd041088867b0c5d256b7087ba48f78/resources-tab1-trailhead.png',
          alt: 'An icon representing Trailhead',
          placement: 'side',
        },
      },
      {
        id: 'agentblazer',
        span: 1,
        theme: 'dark',
        bg: '#066afe',
        badge: 'Trailhead',
        title: 'Earn Agentblazer Status. Build the future.',
        href: 'https://trailhead.salesforce.com/agentblazer',
        external: true,
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/7fZtiui6YCNNnntISjGwzL/31fc2473736a2569accafed29a09382e/resources-tab1-agentblazer.png',
          alt: 'Three Agentblazer badge levels: Innovator, Champion and Legend',
          placement: 'stack',
        },
      },
      {
        id: 'trailblazer-community',
        span: 1,
        theme: 'cover',
        bg: '#7c3aed',
        badge: 'Trailblazer Community',
        title: 'Collaborate with Salesforce customers, partners, and product experts.',
        href: 'https://trailhead.salesforce.com/en/trailblazercommunity',
        external: true,
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/1UqWasuarW3gpuDi12Znbc/8ad1cca4db1e576b4f928feaa96afb7f/resources-tab1-trailhead-community.png',
          alt: 'Trailblazer Community illustration',
          placement: 'cover',
        },
      },
      {
        id: 'agentblazer-slack',
        span: 2,
        theme: 'light',
        bg: '#04e1cb',
        badge: 'Trailblazer Community',
        title: 'Join the #Agentblazer movement today in Slack.',
        ctaLabel: 'Learn more',
        href: 'https://sfdc.co/agentblazer',
        external: true,
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/10gAJTFJObTgzlUid7Vzrw/0a533e1414c404949eb8b822d43cf32d/resources-tab1-agentblazer-slack.png',
          alt: 'Three individual portraits of Trailblazer in hoodies representing Agentblazer badge levels: Innovator, Champion and Legend',
          placement: 'side',
        },
      },
    ],
  },
  {
    id: 'events',
    label: 'Attend an event',
    cards: [
      {
        id: 'dreamforce',
        span: 2,
        theme: 'dark',
        bg: '#7c3aed',
        badge: 'Dreamforce 2026',
        title: 'Stream sessions, industry and product keynotes, and more',
        ctaLabel: 'Watch now',
        href: '/preview/dreamforce',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/51PjLHSI9AyA4c2Qbgajvv/750c3314adf2179296c5d9d6e62642af/resources-tab2-dreamforce.png',
          alt: 'Three Dreamforce guests taking a selfie before a colorful Dreamforce entrance.',
          placement: 'side',
        },
      },
      {
        id: 'webinars',
        span: 1,
        theme: 'light',
        bg: '#04e1cb',
        badge: 'Webinars',
        title: 'Explore upcoming and on-demand webinars',
        href: '/preview/events/webinars',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/5MRT5nARYAIMKfnHT7nEQT/68847cb4a3eb0dcef1260384b6775dee/resources-tab2-webinar.png',
          alt: 'Portraits of two webinar leaders',
          placement: 'stack',
        },
      },
      {
        id: 'events-near-you',
        span: 1,
        theme: 'cover',
        bg: '#04e1cb',
        badge: 'Salesforce Events',
        title: 'Find an event near you',
        href: '/preview/events',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/1OpXZ54IIsM8hTDfSsVBn8/951d07a03199c397e8bf3e20513e51a7/agenticphp__resources-tab2-near-you-square.webp',
          alt: 'Salesforce event venue atmosphere',
          placement: 'cover',
        },
      },
      {
        id: 'salesforce-plus',
        span: 2,
        theme: 'dark',
        bg: '#066afe',
        badge: 'Salesforce+',
        title: 'Watch live and on-demand event streams',
        ctaLabel: 'Learn more',
        href: '/preview/plus',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/47KHZXGpnoXJEBJxH7VNba/ab7b64867e19479b3ed09ecdc7137f92/resources-tab2-sf_.png',
          alt: 'A video UI inside a frame showing audience members watching a live event.',
          placement: 'side',
        },
      },
    ],
  },
  {
    id: 'whats-new',
    label: "See what's new",
    cards: [
      {
        id: 'agentic-guide',
        span: 2,
        theme: 'dark',
        bg: '#044adf',
        badge: 'Get the guide',
        title: 'Become an Agentic Enterprise: A step-by-step guide',
        ctaLabel: 'Get the guide',
        href: '/preview/blog/playbook/agentic-ai',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/1i9FeFXb484oL3A5luMt1i/6aabb5567eb206734f9ae62d34772128/resources-tab3-become-and-agentic.png',
          alt: 'A simple drawing representing a woman communication with a robot',
          placement: 'side',
        },
      },
      {
        id: 'innovate-blog',
        span: 1,
        theme: 'light',
        bg: '#04e1cb',
        badge: 'Blog',
        title: 'Beyond efficiency: How to use AI to innovate and grow',
        href: '/preview/blog/innovating-with-ai',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/3EkZiZXWVqnsd4CFvoSpSz/2f2bef0a9b660410d9e663e8164e0848/resources-tab3-beyond-efficiency.png',
          alt: 'A man plugging a large light bulb into a socket depicted on a laptop screen',
          placement: 'stack',
        },
      },
      {
        id: 'practical-guide',
        span: 1,
        theme: 'cover',
        bg: '#04e1cb',
        badge: 'Guide',
        title: 'A practical guide to reliable AI agents that work',
        href: '/preview/blog/innovating-with-ai',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/2NXWNi0tMQMESPzUjAgC5A/d8b8231a3867600048c21c9861daaec4/resources-tab3-practical-guide.png',
          alt: 'Practical guide to reliable AI agents illustration',
          placement: 'cover',
        },
      },
      {
        id: 'newsletter',
        span: 2,
        theme: 'dark',
        bg: '#066afe',
        badge: 'Newsletter',
        title:
          'Get the latest research, industry insights, and product news delivered straight to your inbox',
        ctaLabel: 'Sign up now',
        href: '/preview/company/newsletter-subscribe',
        image: {
          src: 'https://images.ctfassets.net/ct4bxoykjwgb/2kZwzIQQyzCh4wnWSISoBz/488b2e441c3a0af589e4264e2a835797/resources-tab3-newsletter.png',
          alt: 'A customer reading the 360 Highlights newsletter on a tablet',
          placement: 'side',
        },
      },
    ],
  },
];
