export const howHero = {
  title: 'How Agentforce Works',
  body: 'Build agents that work for your business. Agentforce is the comprehensive AI agent platform that drives real business results in one unified workspace. Teams can manage the complete agent development lifecycle with a robust set of tools to build, test, deploy, manage, and orchestrate AI agents at scale.',
  cta: { label: 'Contact us', href: '/contact' },
};

export const howStages = [
  {
    id: 'build',
    title: 'Build reliable, powerful AI agents',
    body: 'Teams can create and customise agents for any industry or use case. Build trusted agents with a low-code AI agent builder. Use natural language and Agentforce assistance to get started quickly, then apply advanced logic and controls to deliver agents you can trust in production.',
    cta: 'Read more',
    href: 'https://www.salesforce.com/eu/blog/vibe-code/',
    external: true,
    image: 'left',
    scene: 'builder',
  },
  {
    id: 'test',
    title: 'Test AI agents thoroughly and deploy with confidence',
    body: "Ensure your agents perform flawlessly with Agentforce's comprehensive testing capabilities. Generate test cases, inspect potential responses, and understand how guardrails are being adhered to. Deploy with confidence, knowing Agentforce is ready to deliver exceptional experiences.",
    cta: 'Read more',
    href: 'https://www.salesforce.com/eu/blog/agentforce-testing-center/',
    external: true,
    image: 'right',
    scene: 'test',
  },
  {
    id: 'monitor',
    title: 'Monitor, analyse, and optimise AI agents',
    body: 'The journey doesn’t end with deployment. Agentforce provides powerful analytics tools to monitor and optimise agent performance. Visualise and analyse how your agents are performing, how to optimise configurations, and detailed session data to debug individual interactions. Use these insights to refine your strategies, debug issues, and ensure your agents are consistently delivering exceptional results.',
    cta: 'Read more',
    href: 'https://www.salesforce.com/eu/blog/command-center/',
    external: true,
    image: 'left',
    scene: 'monitor',
  },
];

export const howTrust = {
  title: 'Trusted AI, built-in',
  body: 'Agentforce contains a powerful set of low-code guardrails and security tools that keep data secure, prevent abuse and reduce hallucinated and biased responses.',
  cta: 'Learn more',
  href: 'https://www.trust-map.com/',
  external: true,
  items: [
    {
      id: 'guardrails',
      title: 'Agent Guardrails',
      body: 'Agentforce Guardrails combine user-defined safeguards and Salesforce managed protections to foster trust and maintain control over agent behaviour. Key mechanisms work in concert to prevent deviations from core instructions, block off-topic or inappropriate conversations and mitigate risks such as hallucination, bias or the dissemination of incorrect information.',
    },
    {
      id: 'protection',
      title: 'Data Protection',
      body: 'The Einstein Trust Layer is a robust set of features and guardrails that protect the privacy and security of your data, improve the safety and accuracy of your AI results and promote the responsible use of AI across the Salesforce ecosystem. With features like dynamic grounding, zero data retention and toxicity detection, the Einstein Trust Layer is designed to help you unleash the power of generative AI without compromising your safety or security standards.',
    },
    {
      id: 'governance',
      title: 'Data Governance and Security',
      body: 'The Salesforce Platform is built on a foundation of trust, including security testing, site reliability, disaster recovery, least privileged access and core access controls embedded into our deeply unified platform. Our shared responsibility model allows customers to establish a robust governance foundation with built-in security controls while offering additional solutions to customise and strengthen data security, compliance and resilience, including products to encrypt, audit, monitor, mask, protect, manage, backup and archive data.',
    },
  ],
};

export const howPromos = [
  {
    id: 'demos',
    title: 'Real Agents. Real Brands. Real Results.',
    body: 'Explore interactive demos of the AI agents driving live results for global brands, and see how they were configured in Agentforce.',
    cta: 'See the demos',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
    scene: 'brands',
  },
  {
    id: 'labs',
    title: 'Agentforce Labs',
    body: 'Explore experimental features, test new ideas, and build the future alongside Agentforce Product and Engineering teams.',
    cta: 'Learn more',
    href: 'https://www.salesforce.com/eu/agentforce/labs/',
    external: true,
    scene: 'labs',
  },
];

export const howNextSteps = [
  {
    id: 'build',
    title: 'Build agents fast.',
    body: 'Take a closer look at how agent building works in our library.',
    cta: 'Watch Demo',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
  },
  {
    id: 'guidance',
    title: 'Get expert guidance.',
    body: 'Launch Agentforce with speed, confidence, and ROI you can measure.',
    cta: 'See how',
    href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/datasheets/agentforce-phase-0-datasheet.pdf',
    external: true,
  },
  {
    id: 'rep',
    title: 'Talk to a rep.',
    body: 'Tell us about your business needs and we’ll help you to find answers.',
    cta: 'Contact us',
    href: '/contact',
  },
];

export const howFaq = [
  {
    id: 'what',
    question: 'What is an AI agent?',
    answer:
      "An AI agent is an intelligent system that can get work done proactively and autonomously, meaning it doesn't require human input. Agents can be triggered by changes in data and automations. They can understand and respond to human conversation dynamically. And they rely on machine learning and natural language processing (NLP) to reason and handle a wide range of tasks, from answering simple questions to resolving complex issues.",
  },
  {
    id: 'chatbot',
    question: 'How is an AI agent different from a chatbot?',
    answer:
      'Traditional chatbots require pre-determined conversation trees to respond to enquiries. In contrast, agents are dynamic. They can adapt to human language and conversation and they have the ability to reason. They make sense of the conversation, build a plan to address it, understand the tools available to them and then take the best course of action.',
  },
  {
    id: 'uses',
    question: 'What can an AI agent be used for?',
    answer:
      'There are many AI agent use cases. You can customise an AI agent to fit any use case and any industry. Salesforce offers a range of out-of-the-box agents for service, sales, marketing and commerce, so you can get started in minutes. These are just some examples of how agents can support your business:',
    points: [
      'Service agents can automatically help a customer troubleshoot an issue with personalised, branded advice based on their purchase history and company knowledge documents',
      'SDR agents can send a personalised introductory email to a lead, respond to a question on pricing and access an account executive’s calendar to schedule a follow-up call',
      "Marketing agents can generate campaigns, briefs, audience segments, emails and end-to-end journeys based on your company's goals",
      'Ecommerce agents can manage your websites and generate personalised promotions',
    ],
  },
  {
    id: 'secure',
    question: 'How secure is Agentforce?',
    answer:
      'The Einstein Trust Layer protects customer data through robust security features and guardrails, like zero data retention, toxicity detection, secure data retrieval and dynamic grounding. It improves the safety and accuracy of outputs while ensuring the responsible use of AI agents across the Salesforce ecosystem. For example, the Audit Trail feature provides the data you need to track AI agent actions and outputs, ensuring AI usage complies with your organisation’s security, privacy, regulatory and AI governance policies.',
  },
  {
    id: 'customise',
    question: 'Can I customise Agentforce workflows?',
    answer:
      'While other agent platforms require complex data integration and customised automation builds, Agentforce is already built into the Salesforce Platform. You can instantly turn your existing workflows, prompt templates, Apex and APIs into agent actions — with the added power of native tools, like Data 360, Slack and MuleSoft. Agent Builder enables Salesforce admins and developers to use natural language to create jobs to be done, instructions, actions and guardrails for their agents.',
  },
  {
    id: 'platforms',
    question: 'What platforms does Agentforce integrate with?',
    answer:
      "Agentforce is deeply integrated with the Salesforce Platform, which brings together all the data and context agents need from internal and external sources, with the Einstein Trust Layer built in. This enables agents to take accurate, relevant actions, which are faster to implement thanks to our low-code framework. You can reuse Platform tools like flows and Apex and build your agent on top of them. Agentforce also connects to all the channels where your employees and customers already interact, including CRM, WhatsApp, Messenger and your website. There’s no need to go to another application to talk to an agent because they're bringing value to the existing flow of work.",
  },
  {
    id: 'small',
    question: 'Is Agentforce suitable for small businesses?',
    answer:
      'Agentforce is suitable for businesses of any size. Salesforce customers can now try Agentforce for free with Salesforce Foundations, a $0 add-on for Enterprise Edition and higher. Foundations helps businesses get ready for AI by extending their CRM with additional key features from Agentforce, Sales Cloud, Service Cloud, Marketing Cloud, Commerce Cloud and Data 360. Foundations now includes credits to power the first 1,000 conversations with Agentforce for Service, allowing your company to try its capabilities before buying.',
  },
];
