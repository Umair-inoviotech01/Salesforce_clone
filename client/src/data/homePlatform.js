/**
 * Homepage platform storytelling data (Phase 4C).
 * Verified from salesforce.com section after customer logos.
 * Image URLs are public Salesforce marketing CDN assets.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

export const platformIntro = {
  headingLead: 'Salesforce powers the',
  headingAccent: 'Agentic Enterprise',
  body: 'Agents handle the research, the validation, and the repetitive work — all within guardrails you control — so your people can focus on decisions only they can make.',
};

export const platformLayers = [
  {
    id: 'platform',
    brand: 'Salesforce',
    eyebrow: 'Platform',
    title: 'Enterprise intelligence runs on core systems',
    summary:
      'Everything your business runs on, your data, models, and workflows, are connected from the start with trust that is built-in, not bolted on. Transform your business with our step-by-step guide to becoming an Agentic Enterprise.',
    logo: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/logo-salesforce-no-type.svg?w=1024',
      alt: '',
    },
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/card-platform.webp?w=1024',
      alt: 'Stacked Salesforce layers for AIforce, Agentforce, and Customer 360 on the platform',
    },
    cta: {
      label: 'Get the guide',
      href: 'https://www.salesforce.com/blog/playbook/agentic-ai/',
      external: true,
    },
  },
  {
    id: 'aiforce',
    brand: 'AIforce',
    eyebrow: 'Intelligent Interface',
    title: 'Now Salesforce powers every interface',
    summary:
      'AIforce connects any AI agent to the context, rules, and workflows in Salesforce — so it can securely act on behalf of your business, governed by the same permissions that already run it.',
    logo: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/AIforce-icon.webp?w=200',
      alt: '',
    },
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/aiforce-card-hp.webp?w=1024',
      alt: 'AIforce connecting work interfaces to Salesforce',
    },
    cta: { label: 'Explore AIforce', href: '/products' },
  },
  {
    id: 'agentforce',
    brand: 'Agentforce',
    eyebrow: 'Digital Workforce',
    title: 'Deploy trusted agents that act with purpose',
    summary:
      'Deploy an infinitely scalable workforce that reasons, acts, and improves processes across every corner of your business, 24/7. One that’s trained on your data. Built for your industry. And governed by your rules.',
    details:
      'Agentforce is the AI agent platform that delivers 24/7 autonomous support at enterprise scale — on the web, on the phone, or in apps — with humans staying in control.',
    logo: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/astro.png?w=232',
      alt: '',
    },
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__agentforce-product-screen.png?w=988',
      alt: 'Agentforce UI screenshot depicting an AI-powered chat conversation',
    },
    stat: {
      value: '16x',
      caption: 'faster delivery of agents',
      source: 'Source: Valoir independent analyst report',
    },
    cta: { label: 'Explore Agentforce', href: '/products/agentforce' },
  },
  {
    id: 'customer360',
    brand: 'Customer 360',
    eyebrow: 'Application & Semantic Intelligence',
    title: 'Ground agents with built-in rules, workflows, and data',
    summary:
      'Customer 360 knows how your business runs. Its proven business logic, workflows, and processes mean every action an agent takes is one your business already trusts.',
    details:
      'Customer 360 apps help agents and humans drive end-to-end value across sales, service, marketing, commerce, and operations on one connected platform.',
    logo: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__salescloud-logo.png?w=512',
      alt: '',
    },
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__customer360-product-screen.png?w=970',
      alt: 'Customer 360 account dashboard with metrics and a real-time notification',
    },
    stat: {
      value: '33%',
      caption: 'increase in employee productivity',
      source: 'Source: 2025 Salesforce Success Metrics Global Highlights',
    },
    cta: { label: 'Explore Customer 360', href: '/products' },
  },
  {
    id: 'data360',
    brand: 'Data 360',
    eyebrow: 'Data Platform, Harmonization, Integration',
    title: 'Give every agent complete business context',
    summary:
      'Data 360 connects your systems, manages your data, and unifies customer context — creating trusted business context for every human and every AI agent.',
    details:
      'Data 360 turns fragmented enterprise data into trusted context so agents and teams understand your business, your customers, and the right outcomes to deliver.',
    logo: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__datacloud-logo.png?w=254',
      alt: '',
    },
    image: {
      src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/l2-campaign__data360-ui-2.webp?w=862',
      alt: 'Data 360 dashboard showing data integration metrics and connected sources',
    },
    stat: {
      value: '30%',
      caption: 'reduction in call handling time',
      source: 'Source: Volkswagen customer story',
    },
    cta: { label: 'Explore Data 360', href: '/products/data' },
  },
];
