/**
 * Homepage platform storytelling data (Phase 4C).
 * Verified from salesforce.com section after customer logos.
 * Image URLs are public Salesforce marketing CDN assets.
 * Educational clone — not affiliated with Salesforce, Inc.
 */

export const platformIntro = {
  heading: 'Salesforce powers the Agentic Enterprise',
  body: 'Agents handle the research, the validation, and the repetitive work — all within guardrails you control — so your people can focus on decisions only they can make.',
};

export const platformLayers = [
  {
    id: 'platform',
    brand: 'Salesforce',
    eyebrow: 'Platform',
    title: 'Enterprise intelligence runs on core systems',
    summary:
      'Everything your business runs on, your data, models, and workflows, are connected from the start with trust that is built-in, not bolted on.',
    details:
      'Experience the full power of the Salesforce Platform to build apps, connect data, and create AI agents—all on one trusted, open foundation.',
    image: {
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/7n5lRPJW29KMf7tulEo1gd/2b889c89cbe327f365d9f0de1c54f7ec/card-platform.webp',
      alt: 'Infographic describing Salesforce Platform architecture with data, AI, workflows, and security layers',
    },
    cta: { label: 'Explore Platform', href: '/preview/products/platform' },
  },
  {
    id: 'aiforce',
    brand: 'AIforce',
    eyebrow: 'Live Interface',
    title: 'An agentic coworker anywhere you work',
    summary:
      'Powered by Headless Toolkit, AIforce brings Salesforce to any interface, with the trusted context, semantics, and workflows that run your business — whatever AI you use, wherever you work, whether Claude, Coworker, Slack, or Teams.',
    details:
      'AIforce transforms the Salesforce you already have into a live, intelligent interface — dynamically bringing together your data, apps, workflows, and business context for the work at hand.',
    image: {
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/1vANpxhwSPjUDmDNHmXbnt/0f61f7577cf2a7f7bb26202de6901d9b/Card2-AIforce__1_.webp',
      alt: 'Infographic of AIforce connecting Slack, OpenAI, Anthropic, and Teams',
    },
    cta: { label: 'Explore AIforce', href: '/preview/products/platform' },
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
    image: {
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/bvTqvVa1DulPKsWFX8lJi/712c822119e965728895b446ef9a3881/q2ckohp__agentforce-product-screen.png',
      alt: 'Agentforce UI screenshot depicting an AI-powered chat conversation',
    },
    cta: { label: 'Explore Agentforce', href: '/preview/products/agentforce' },
  },
  {
    id: 'customer360',
    brand: 'Customer 360',
    eyebrow: 'Apps, Semantics & Workflow Intelligence',
    title: 'Ground agents with built-in rules, workflows, and data',
    summary:
      'Customer 360 knows how your business runs. Its proven business logic, workflows, and processes mean every action an agent takes is one your business already trusts.',
    details:
      'Customer 360 apps help agents and humans drive end-to-end value across sales, service, marketing, commerce, and operations on one connected platform.',
    image: {
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/1l70dDyKw34y02XF0fZStd/9556b2766d79c71b3a132aa76b808624/q2ckohp__customer360-product-screen.png',
      alt: 'Customer 360 account dashboard with metrics and a real-time notification',
    },
    cta: { label: 'Explore Customer 360', href: '/preview/products' },
  },
  {
    id: 'data360',
    brand: 'Data 360',
    eyebrow: 'Integration, Federation, and Harmonization',
    title: 'Give every agent complete business context',
    summary:
      'Data 360 connects your systems, manages your data, and unifies customer context — creating trusted business context for every human and every AI agent.',
    details:
      'Data 360 turns fragmented enterprise data into trusted context so agents and teams understand your business, your customers, and the right outcomes to deliver.',
    image: {
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/2o9w9BKRfLnQ2ySQNDyaii/bcbfb6b5ab0d32c87ada328a7f058505/l2-campaign__data360-ui-2.webp',
      alt: 'Data 360 dashboard showing data integration metrics and connected sources',
    },
    cta: { label: 'Explore Data 360', href: '/preview/products/data' },
  },
];
