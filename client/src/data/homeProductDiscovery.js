/**
 * Homepage product discovery / open-ecosystem section (Phase 4D).
 * Verified from salesforce.com after platform storytelling, before Values.
 * Image URLs are public Salesforce marketing CDN assets (Contentful).
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Temporary / preview links:
 * - Headless Toolkit → /preview/products/headless
 * - AgentExchange CTAs → /preview/products/agentexchange (live site is external)
 * - Partner integrations → /preview/products/integrations/{slug}
 * - BACA customer quote → /preview/customers/baca-systems
 */

export const openIntro = {
  heading: 'Salesforce is open to every human, agent, and platform',
  body: "When you build on Salesforce, you're connected to the apps your business depends on, the infrastructure you've invested in, and the partners who know how to bring it all together.",
};

export const headlessBlock = {
  eyebrow: 'Salesforce Headless Toolkit',
  heading: 'Bring Salesforce to every agent, app, and experience',
  body: 'Salesforce becomes available wherever users build and work, grounded in your business logic and governed everywhere.',
  cta: { label: 'Explore Headless Toolkit', href: '/preview/products/headless' },
  // Static poster substitute for the live Vidyard embed (approximate).
  media: {
    src: 'https://play.vidyard.com/zhGDsnr8pTAe2t5fTyuc9Q.jpg',
    alt: 'Headless Toolkit product video preview',
  },
};

export const aiIntegrations = {
  heading: 'Integrate with your AI of choice',
  logos: [
    {
      alt: 'Claude',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/2atJ7keEZszUW91gsAShLR/d3fb194e27a0753cd9aa45a359ab2078/agenticphp__headless-claude.webp',
    },
    {
      alt: 'ChatGPT',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/480ui78agfj8YtMDq0Miql/028a283a934185fb75a72478a2b21dde/agenticphp__headless-chatgpt.webp',
    },
    {
      alt: 'Cursor',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/78TFlBEhhbfUZL3vQnEASG/66fa2b00567ecbb99a74966e33dc721f/cursor.png',
    },
    {
      alt: 'Gemini',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/15DjEoudijBusQRpv6Kxoh/3291fad0e7cabddf1b5aaeef7b7965f5/gemini.png',
    },
    {
      alt: 'Perplexity',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/78MTx8KcuiCDvl2CsJa2Di/d6141f928b1b92af8626b4f6dac6fd00/agenticphp__headless-perplexity.webp',
    },
    {
      alt: 'Windsurf',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/4An1fj921wRRZcOFV1qezz/b572ee6b6b85d2c9042601cd280fb39e/agenticphp__headless-windsurf__1_.webp',
    },
    {
      alt: 'Notion',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/53GmUNhwjGqAQHfHfD03lO/3ac4820205f9ba984b13d01ede5cde01/agenticphp__headless-notion.webp',
    },
    {
      alt: 'Amazon Bedrock',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/W5UeR4s4k8OV51UUPtY17/87cb32efff2458b5dc18aa19dfcd3873/agenticphp__headless-amazon-bedrock.webp',
    },
  ],
};

export const capabilityCards = [
  {
    id: 'build',
    code: '/BUILD',
    title: 'Build with any coding agent',
    body: 'Connect tools like Cursor and Claude Code directly to Salesforce with native MCPs, APIs, Skills, and CLI commands.',
  },
  {
    id: 'deploy',
    code: '<DEPLOY>',
    title: 'Deploy anywhere users work',
    body: 'Deploy experiences across every surface. Build once and deliver to Slack, web, mobile, and third-party apps and agents without rebuilding for every channel.',
  },
  {
    id: 'govern',
    code: '{GOVERN}',
    title: 'Govern with inherited trust and security',
    body: 'Extend Salesforce with enterprise-grade trust built in. Every experience inherits identity, permissions, compliance, observability, and secure real-time data access.',
  },
];

export const headlessQuote = {
  quote:
    'With headless capabilities, our teams get the work done directly inside the tools they use everyday, while Salesforce powers the entire business seamlessly in the background.',
  attribution: 'Andrew Russo',
  role: 'VP of Business Systems, BACA Systems',
  cta: { label: 'Learn more', href: '/preview/customers/baca-systems' },
};

export const agentExchangeBlock = {
  eyebrow: 'AgentExchange Marketplace',
  heading: 'Everything your agents need in one place',
  body: 'AgentExchange is your unified marketplace to discover, buy, and deploy agents, apps, and capabilities from any surface. Bring first-party Salesforce skills and plugins into Claude, Codex, or Cursor. Or, connect third-party MCP servers directly into Agentforce or Slack.',
  cta: { label: 'Explore AgentExchange', href: '/preview/products/agentexchange' },
  media: {
    src: 'https://images.ctfassets.net/ct4bxoykjwgb/5AtYup9KqJQQLyrhjBBXVC/322883ebef40e641c9ada68aea374197/agenticphp__agentexchange-banner.webp',
    alt: "AgentExchange search results for 'Easy user adoption tracking' with agent listing cards.",
  },
};

export const partnerIntegrations = {
  heading: 'Connect and integrate the apps you already use with Salesforce',
  logos: [
    {
      alt: 'Google Workspace',
      href: '/preview/products/integrations/google',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/1xbWvew4LFMZOKbsCsSGmE/b4c7fe3b6666232b2b970e6277810502/agenticphp__agentexchange-google-workspace-full.webp',
    },
    {
      alt: 'Docusign',
      href: '/preview/products/integrations/docusign',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/PMzxSztDcUDOkxC4FCpfK/c567fb8b6877debc97452c360d2bbf0c/agenticphp__agentexchange-docusign-full.webp',
    },
    {
      alt: 'Quickbooks',
      href: '/preview/products/integrations/quickbooks',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/6IHvhIsDiwGZxHiVdIbmVG/00309d952d89c9e814ffeb2b3789c554/agenticphp__agentexchange-quickbooks-full.webp',
    },
    {
      alt: 'Jira',
      href: '/preview/products/integrations/jira',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/2dOV5BqZrhq0E4Otvp0wZL/736e7ca76e8602c455e601407b367f67/agenticphp__agentexchange-jira-full.webp',
    },
    {
      alt: 'LinkedIn',
      href: '/preview/products/integrations/linkedin',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/6YRmt4tLnJ9ZG96g7Y1if7/1bdeb7ae91acc303e91cf5ba6e70a083/agenticphp__agentexchange-linkedin-full.webp',
    },
    {
      alt: 'Slack',
      href: '/preview/products/integrations/slack',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/6lPxTFTRJQkuQEbmY0OhgI/08bf8fe77fcc94aafa68645a4eda52f7/agenticphp__agentexchange-slack-full.webp',
    },
    {
      alt: 'Dropbox',
      href: '/preview/products/integrations/dropbox',
      src: 'https://images.ctfassets.net/ct4bxoykjwgb/26d13roZGDAIZ7hiwjFepB/5d8ff5aafb7d8366e198594ba9239fb3/agenticphp__agentexchange-dropbox-full.webp',
    },
  ],
};

export const agentExchangeQuote = {
  quote:
    'Most enterprises don’t suffer from a lack of AI options; they suffer from a lack of coherence. AgentExchange brings that coherence to the vast Salesforce ecosystem by unifying apps, agents, and integrations in a single, enterprise-grade marketplace. That shift from fragmented experimentation to fully governed, ecosystem-wide deployment is what will separate AI leaders from laggards.',
  attribution: 'Frank Della Rosa',
  role: 'Research VP of SaaS, Business Platforms, and Industry Cloud, IDC',
  cta: { label: 'Explore AgentExchange', href: '/preview/products/agentexchange' },
};
