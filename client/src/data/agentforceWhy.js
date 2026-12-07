const media = 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4';

export const whyMedia = {
  hero: `${media}/2025/12/af-marquee-bg.webp`,
  stars: `${media}/2025/12/script-marquee-stars.webp`,
  poster: `${media}/2026/03/why-wp.webp`,
  videoWebm: `${media}/2026/03/260316-S-AC-Why-Agentforce-Web-Animation-V03.webm`,
  videoMp4: `${media}/2026/03/260316-S-AC-Why-Agentforce-Web-Animation-V03.mp4`,
  promo: `${media}/2025/12/script-promo-img_2914c0.webp`,
  play: `${media}/2024/08/play.svg`,
  groups: `${media}/2024/08/groups.svg`,
  call: `${media}/2024/08/call.svg`,
};

export const whyHero = {
  title: 'Why Agentforce?',
  body: 'Agentforce is the only agentic platform that brings together everything your business needs to deploy AI that works. Grounded in your enterprise context, Agentforce operates within your business rules, engaging customers across every channel. See how it all comes together.',
  cta: { label: 'Talk to an expert', href: '/contact' },
};

export const whyHeroVideo = {
  title: 'Why Agentforce',
  thumbnail: 'https://cdn.vidyard.com/thumbnails/50574889/zWaSiifXrr85eMFQqtl13w_play_button.png',
  embed: 'https://play.vidyard.com/76KL6JE9mB5DChqxVXb7Di.html?autoplay=1',
};

export const whyIntro = {
  title: 'You need more than a model for AI to do work reliably.',
  body: 'Agentforce turns raw intelligence into real work. A Large Language Model alone is not enough. AI requires many systems to make it accurate, secure, and capable of taking action in your business. Agentforce provides those missing systems so you don’t have to build them to turn raw intelligence into real work.',
};

export const whyStages = [
  {
    id: 'context',
    title: 'Ground agents in your enterprise context',
    body: 'Connect agents to the full context of your business to act with accuracy and confidence. With rich context and business logic at their core, agents can respond accurately, act reliably, and scale to the most complex enterprise use cases. Combined with Salesforce metadata, every action is informed, explainable, and aligned with your enterprise logic.',
    image: `${media}/2026/03/Feature_2_Ground_Agents.webp`,
    alt: 'Agent grounded in enterprise customer context',
    side: 'left',
  },
  {
    id: 'governance',
    title: 'Operate agents safely with governance you can trust',
    body: 'Agentforce is built on Salesforce’s secure and compliant foundation, ensuring every agent action is governed, observable, and aligned with enterprise policies. With security and compliance embedded at every layer, from reasoning and retrieval to action, Agentforce delivers accurate, governed outcomes enterprises can trust. Monitor, measure, and optimise every agent’s performance with real-time visibility.',
    image: `${media}/2026/03/Feature_3_Operate_With_Governance.webp`,
    alt: 'Agent governance and observability view',
    side: 'right',
  },
  {
    id: 'control',
    title: 'Control agent behaviour within your business rules',
    body: 'Build, manage, and optimise agents from a unified workspace. Configure reasoning, actions, and integrations all in one place. Deeply control agent logic, orchestration, and reasoning to deploy with confidence, knowing Agentforce is ready to deliver exceptional experiences.',
    image: `${media}/2026/03/Feature_4a_Control_Agent_Behavior.webp`,
    alt: 'Agentforce workspace for controlling agent behaviour',
    side: 'left',
  },
  {
    id: 'channels',
    title: 'Connect agents across every channel',
    body: 'Tailor agents to reflect your unique brand voice across every channel — Slack, web, mobile, and voice — with seamless handoffs and collaboration. Deploy once and scale across channels to offer consistent experiences that feel natural and responsive.',
    image: `${media}/2026/03/Feature_5_Connect_Across_Channel.webp`,
    alt: 'Agents connected across Slack, web, mobile, and voice',
    side: 'right',
  },
];

export const whyLibrary = {
  title: 'Get started with code samples from our agent library.',
  body: 'Use a collection of easy-to-digest code examples demonstrating Agentforce Script best practices. Each recipe shows you how to code a specific agent while adhering to best practices.',
  cta: 'Find out more',
  href: 'https://developer.salesforce.com/sample-apps/agent-script-recipes',
  external: true,
};

export const whyNextSteps = [
  {
    id: 'build',
    title: 'Build agents fast.',
    body: 'Take a closer look at how agent building works in our library.',
    cta: 'Watch Demo',
    href: 'https://www.salesforce.com/agentforce/demos/overview/',
    external: true,
    icon: whyMedia.play,
  },
  {
    id: 'guidance',
    title: 'Get expert guidance.',
    body: 'Launch Agentforce with speed, confidence, and ROI you can measure.',
    cta: 'See how',
    href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/datasheets/agentforce-phase-0-datasheet.pdf',
    external: true,
    icon: whyMedia.groups,
  },
  {
    id: 'rep',
    title: 'Talk to a rep.',
    body: 'Tell us about your business needs and we’ll help you to find answers.',
    cta: 'Contact us',
    href: '/contact',
    icon: whyMedia.call,
  },
];

export const whyFaq = [
  {
    id: 'unique',
    question: 'What makes Agentforce unique?',
    answer:
      'Agentforce empowers businesses with autonomous AI agents that operate independently, adapt to real-time data and seamlessly collaborate with human teams. Built on a low-code/no-code platform, Agentforce is adaptable to various industries and uses advanced AI capabilities to deliver accurate, efficient and creative solutions.',
  },
  {
    id: 'secure',
    question: 'Is Agentforce secure?',
    answer:
      "Agentforce utilises Salesforce's robust security infrastructure, including the Einstein Trust Layer. This ensures data privacy and limits access to authorised personnel. Advanced security measures, like data encryption and strict access controls, further safeguard sensitive information. Salesforce also conducts regular security audits and adheres to industry standards to maintain a high level of security for Agentforce and its users.",
  },
  {
    id: 'code',
    question: 'Do you need to know how to code to use Agentforce?',
    answer:
      "No, you don't need to know how to code to use Agentforce. It's designed with a low-code/no-code approach, making it accessible to users with varying technical backgrounds. With its user-friendly interface, you can build and customise AI agents without writing complex code. That gives you the power to quickly deploy agents and use AI to automate tasks and improve efficiency.",
  },
  {
    id: 'uses',
    question: 'What are the practical applications of Agentforce?',
    answer:
      'There are so many ways you can use Agentforce to streamline operations, boost productivity and improve customer experiences. Some Agentforce use cases include:',
    points: [
      'Automating customer support',
      'Simplifying sales processes',
      'Generating marketing content',
      'Optimising internal workflows',
    ],
  },
  {
    id: 'cost',
    question: 'How much does Agentforce cost?',
    answer:
      'Agentforce for Service and Agentforce are now generally available. Agentforce for Service pricing starts at $2 USD per conversation; standard volume discounts apply.',
  },
  {
    id: 'chatbot',
    question: "What's the difference between Agentforce and Copilot/chatbots?",
    answer:
      'While copilots and chatbots are valuable tools, Agentforce offers a more advanced level of AI. It empowers agents with greater autonomy, enabling them to handle a wider range of tasks independently. With advanced AI capabilities, Agentforce agents can provide more accurate, efficient and creative solutions, ultimately delivering greater value to businesses.',
  },
  {
    id: 'integrated',
    question: 'Is Agentforce fully integrated with Salesforce?',
    answer:
      'Agentforce is deeply integrated with the Salesforce Platform, allowing AI agents to seamlessly access and interact with data across various Salesforce applications. This integration enables agents to use customer data, trigger workflows and update records, making them a powerful tool within the Salesforce ecosystem.',
  },
];
