/**
 * Homepage FAQ accordion (Phase 4J).
 * Verified from salesforce.com after Get Started CTA,
 * before the site footer (“New to Salesforce?” / About links).
 * Educational clone — not affiliated with Salesforce, Inc.
 *
 * Temporary / preview links map Salesforce.com destinations to
 * local /preview/... placeholders. External wp.salesforce.com
 * destinations also use preview routes for consistency.
 */

export const faqSection = {
  heading: 'Frequently Asked Questions',
};

/**
 * Answer blocks:
 * - paragraph.segments: text | link | strong
 * - list.items: { lead?, text } — lead is bold prefix when present
 */
export const faqItems = [
  {
    id: 'what-is-salesforce',
    question: 'What is Salesforce?',
    defaultOpen: true,
    answer: [
      {
        type: 'paragraph',
        segments: [
          { type: 'text', value: 'Salesforce is the ' },
          {
            type: 'link',
            value: '#1 AI CRM',
            href: '/preview/crm/worlds-number-one-crm',
          },
          {
            type: 'text',
            value:
              ' (customer relationship management) platform. We bring companies and customers together by providing a unified set of applications — powered by ',
          },
          {
            type: 'link',
            value: 'agentic AI',
            href: '/preview/agentforce/what-is-agentic-ai',
          },
          {
            type: 'text',
            value:
              ' and data — that help every department, including sales, service, marketing, commerce, and IT, work as one. You can learn more about ',
          },
          {
            type: 'link',
            value: 'what Salesforce is',
            href: '/preview/products/what-is-salesforce',
          },
          { type: 'text', value: ' and ' },
          {
            type: 'link',
            value: 'what Salesforce does',
            href: '/preview/blog/what-does-salesforce-do',
          },
          { type: 'text', value: ' by visiting ' },
          {
            type: 'link',
            value: 'our official resources',
            href: '/preview/company/our-story',
          },
          {
            type: 'text',
            value:
              '. Our cloud-based agentic solutions help you find more leads, close more deals, and provide better service to your customers, all on a single, integrated agentic platform.',
          },
        ],
      },
    ],
  },
  {
    id: 'what-is-crm',
    question: 'What is CRM and why do I need one?',
    defaultOpen: false,
    answer: [
      {
        type: 'paragraph',
        segments: [
          {
            type: 'link',
            value: 'CRM',
            href: '/preview/crm/what-is-crm',
            strong: true,
          },
          { type: 'text', value: ' stands for ' },
          { type: 'strong', value: 'customer relationship management.' },
          {
            type: 'text',
            value:
              ' It’s a technology for managing all your company’s relationships and interactions with customers and potential customers. A CRM system helps you:',
          },
        ],
      },
      {
        type: 'list',
        items: [
          {
            lead: 'Organize',
            text: ' contact information, leads, and customer service data',
          },
          {
            lead: 'Automate',
            text: ' tasks like logging calls and sending follow-up emails',
          },
          {
            lead: 'Analyze',
            text: ' data to understand customer behavior and business performance',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'A CRM, especially one powered by AI like Salesforce, is essential for growth because it gives you a ',
          },
          { type: 'strong', value: 'single' },
          { type: 'text', value: ', ' },
          {
            type: 'link',
            value: '360-degree view of every customer',
            href: '/preview/products/what-is-customer-360',
            strong: true,
          },
          {
            type: 'text',
            value:
              ', allowing you to build stronger, more profitable relationships at scale.',
          },
        ],
      },
    ],
  },
  {
    id: 'what-is-agentic-ai',
    question: 'What is agentic AI and how is it used in Salesforce?',
    defaultOpen: false,
    answer: [
      {
        type: 'paragraph',
        segments: [
          {
            type: 'link',
            value: 'Agentic AI',
            href: '/preview/agentforce/what-is-agentic-ai',
            strong: true,
          },
          {
            type: 'text',
            value: ' refers to advanced artificial intelligence systems that can act ',
          },
          {
            type: 'link',
            value: 'autonomously',
            href: '/preview/agentforce/ai-agents/autonomous-agents',
            strong: true,
          },
          {
            type: 'text',
            value:
              ' to achieve a specific goal with minimal human intervention. Unlike traditional ',
          },
          {
            type: 'link',
            value: 'AI',
            href: '/preview/artificial-intelligence/what-is-ai',
          },
          {
            type: 'text',
            value:
              ' that only generates content or analyzes data, agentic AI can reason, plan multistep actions, and execute tasks.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          { type: 'text', value: 'In Salesforce, agentic AI — part of our ' },
          {
            type: 'link',
            value: 'Agentforce',
            href: '/preview/agentforce',
            strong: true,
          },
          { type: 'text', value: ' technology — is used to:' },
        ],
      },
      {
        type: 'list',
        items: [
          {
            lead: 'Automate',
            text: ' complex workflows like lead qualification or service case resolution',
          },
          {
            lead: 'Predict',
            text: ' business outcomes, such as which deals are likely to close',
          },
          {
            lead: 'Personalize',
            text: ' every customer interaction across marketing, sales, and service channels',
          },
        ],
      },
    ],
  },
  {
    id: 'small-business',
    question: 'How does Salesforce CRM help my small business grow?',
    defaultOpen: false,
    answer: [
      {
        type: 'paragraph',
        segments: [
          {
            type: 'text',
            value:
              'Salesforce offers agentic CRM solutions tailored for companies of all sizes, from ',
          },
          {
            type: 'link',
            value: 'startups and small businesses',
            href: '/preview/small-business',
          },
          {
            type: 'text',
            value: ' to large global enterprises. Our Salesforce Platform is ',
          },
          { type: 'strong', value: 'flexible' },
          { type: 'text', value: ' and ' },
          { type: 'strong', value: 'scalable' },
          {
            type: 'text',
            value:
              ', allowing you to start with the essentials you need — like sales, service, commerce, or marketing — and easily add more functionality as your business grows. This ensures you only pay for what you use and have an ',
          },
          {
            type: 'link',
            value: 'AI and CRM',
            href: '/preview/crm/ai-crm',
          },
          {
            type: 'text',
            value: ' platform that can grow with your business.',
          },
        ],
      },
      {
        type: 'paragraph',
        segments: [
          {
            type: 'link',
            value: 'Salesforce Starter',
            href: '/preview/small-business/starter',
          },
          {
            type: 'text',
            value:
              ' helps you hit the ground running for free, providing an all-in-one suite of sales, service, and marketing tools designed specifically for small business needs. The setup process is simple so you can focus on building customer relationships immediately, with the peace of mind that the full power of the Salesforce ecosystem is ready whenever you are.',
          },
        ],
      },
    ],
  },
];
