/**
 * Content for /products/data.
 * Copy follows the public Data 360 page (December 2026), formerly Data Cloud.
 * Images are public files on wp.sfdcdigital.com.
 */

const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;
const contact = 'https://www.salesforce.com/data/contact/data-360/';

export const dataHero = {
  eyebrow: 'Data 360',
  title: 'Give every human and AI agent trusted enterprise context.',
  body: 'Having access to data isn’t enough. Data 360 turns your enterprise data into deep business context so your agents and teams truly understand your business, your customers, and the right outcomes to deliver.',
  image: {
    src: cdn('2026/09/video-thumbnail.png'),
    alt: 'Data 360 keynote',
  },
  primary: { label: 'Talk to Sales', href: contact },
  secondary: {
    label: 'Learn more',
    href: 'https://www.salesforce.com/data/demos/data-360-explainer/',
  },
};

export const dataAnnouncement = {
  body: 'Your trusted context, anywhere AI works. See Data 360 Headless in action.',
  label: 'Save your spot.',
  href: 'https://www.salesforce.com/events/webinars/data360-headless-trusted-context/',
};

export const dataGap = {
  title: 'Close the gap between data and action.',
  body: 'Data 360 understands and maps the meaning, history, and relationships of your data so your agents can reason accurately.',
};

export const dataGapCards = [
  {
    id: 'autonomous',
    eyebrow: 'Data 360',
    title: 'Autonomous intelligence',
    body: 'Do more than just store your data. Automatically surface patterns and embed predictive insights into your metadata, and generate hyper-personalized segmentation and consistent targeting across all Salesforce apps.',
    image: cdn('2026/09/unified-profile.png'),
    links: [
      { label: 'Read the guide', href: 'https://www.salesforce.com/data/guide/' },
      { label: 'Contact us', href: contact },
    ],
  },
  {
    id: 'cdp',
    eyebrow: 'Customer Data Platform',
    title: 'Connected customer experiences',
    body: 'Know your customer at every touchpoint. Data 360 unifies customer interactions across sales, service, marketing, and web into one living profile. Teams and AI agents know the customer’s history, preferences, and recent activity.',
    image: cdn('2026/09/cdp.png'),
    links: [
      { label: 'Learn more about CDP', href: 'https://www.salesforce.com/marketing/data/' },
      { label: 'Contact an expert', href: contact },
    ],
  },
  {
    id: 'ace',
    eyebrow: 'Agent Context Engine',
    title: 'Deep business understanding',
    body: 'Teach your AI how your business actually works. Data 360 takes structured records and unstructured files — PDFs, call logs, and wikis — and enriches them into structured context so agents execute tasks using your business rules.',
    image: cdn('2026/09/context-engine.png'),
    links: [
      { label: 'Experience ACE', href: 'https://www.salesforce.com/data/context-engine' },
      { label: 'Get activated now', href: contact },
    ],
  },
  {
    id: 'headless',
    eyebrow: 'Open Data Platform',
    title: 'Meet Data 360 Headless',
    body: 'Extend Data 360 trusted business context to any agent, app, or surface beyond Salesforce. Teams move faster, agents perform better, and data stays trusted anywhere you work.',
    image: cdn('2026/09/headless360.png'),
    links: [
      { label: 'Learn more about Headless', href: 'https://www.salesforce.com/data/headless/' },
      { label: 'Contact an expert', href: contact },
    ],
  },
  {
    id: 'coworker',
    eyebrow: 'AI',
    title: 'Introducing Agentforce Coworker',
    body: 'Your autonomous AI teammate is ready from day one. It understands your business, takes action on your behalf, and is built headless-first to work everywhere you do.',
    image: cdn('2026/09/agentforce-coworker_3f2a51.png'),
    links: [
      { label: 'Learn more about Coworker', href: 'https://www.salesforce.com/agentforce/coworker/' },
      { label: 'Contact an expert', href: contact },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Pricing',
    title: 'Scale your success with flexible, value-driven pricing',
    body: 'Grow your data capabilities alongside your business. With usage-based pricing, you pay for what you use, so it is simpler to scale as your needs evolve.',
    image: cdn('2026/09/pricing.png'),
    links: [
      { label: 'View pricing', href: 'https://www.salesforce.com/data/pricing/' },
      { label: 'Contact us', href: 'https://www.salesforce.com/data/contact/pricing-contact/' },
    ],
  },
  {
    id: 'apromore',
    eyebrow: 'Process Intelligence',
    title: 'Process transparency with Apromore',
    body: 'Turn operational data into end-to-end process visibility with Apromore, powered by Data 360. Monitor processes to support Agentforce, and keep agents process-aware.',
    image: cdn('2026/10/apromore.png'),
    links: [
      { label: 'Learn more', href: 'https://www.salesforce.com/data/resources/process-intelligence-for-ai-agents/' },
      { label: 'Contact us', href: contact },
    ],
  },
];

export const dataCapabilityIntro = 'Explore Data 360’s capabilities and features';

export const dataCapabilities = [
  {
    id: 'headless',
    label: 'Headless Data Platform',
    kicker: 'Headless Data Platform',
    title: 'An open platform to connect all your data',
    body: 'Integrate data with Salesforce, regardless of source. Data 360 unifies disconnected data without expensive pipelines.',
    image: cdn('2026/09/headless360.png'),
    items: [
      {
        name: 'Zero Copy Integration',
        body: 'Accurate, governed, and fully understood data across every system helps teams and agents make right-first-time decisions.',
      },
      {
        name: 'Structured & Unstructured Data',
        body: 'Connect directly to live data in Snowflake, Databricks, Google Cloud, and more without complex ETL or data duplication.',
      },
      {
        name: '200+ Connectors',
        body: 'Bring data in from Salesforce clouds, MuleSoft, databases, and popular third-party apps with a library of pre-built connectors.',
      },
      {
        name: 'Context Anywhere',
        body: 'Make enriched business context available to any surface, custom app, or third-party AI harness across your ecosystem.',
      },
    ],
  },
  {
    id: 'ace',
    label: 'Agent Context Engine',
    kicker: 'Agent Context Engine',
    title: 'Agent Context Engine (ACE)',
    body: 'Traditional data tools give AI access to raw files and leave it guessing. ACE continuously enriches structured records and unstructured documents into business knowledge, so agents understand your logic and deliver higher-quality outcomes.',
    image: cdn('2026/09/context-engine.png'),
    items: [
      {
        name: 'Unstructured Enrichment',
        body: 'Connect directly to live data in Snowflake, Databricks, Google Cloud, and more without complex ETL or data duplication, powering insights with up-to-the-moment data.',
      },
      {
        name: 'Trusted Grounding',
        body: 'Anchor Agentforce in verified business logic and real-time context to eliminate hallucinations and support accurate outcomes.',
      },
      {
        name: 'Cost Efficiency',
        body: 'Reduce latency and model processing costs by feeding models only the relevant context required for each prompt.',
      },
      {
        name: 'Persistent Agent Memory',
        body: 'Maintain session history and user activity so AI agents remember past tasks and operate with continuous context.',
      },
    ],
  },
  {
    id: 'cdp',
    label: 'CDP',
    kicker: 'Customer Data Platform',
    title: 'Connected customer experiences powered by real-time profiles.',
    body: 'Data 360 unifies customer touchpoints into real-time profiles that power personalized journeys. Human agents and autonomous agents act with customer history and intent.',
    image: cdn('2026/09/cdp.png'),
    items: [
      {
        name: 'Unified Profiles',
        body: 'Connect directly to live data in Snowflake, Databricks, Google Cloud, and more without complex ETL or data duplication, powering insights with up-to-the-moment data.',
      },
      {
        name: 'Personalized Journeys',
        body: 'Trigger automated, context-aware engagement across every channel based on real-time customer behavior and preferences.',
      },
      {
        name: 'Agent Ready',
        body: 'Equip service reps and Agentforce with interaction history so inquiries resolve with full customer context.',
      },
      {
        name: 'Identity Resolution',
        body: 'Match and resolve customer identities across devices, channels, and anonymous sessions into known profiles.',
      },
    ],
  },
];

export const dataLogos = [
  { name: 'Amazon Bedrock', src: cdn('2026/05/Amazon-Bedrock.svg') },
  { name: 'AgentExchange', src: cdn('2026/05/AgentExchange.svg') },
  { name: 'ChatGPT', src: cdn('2026/05/ChatGPT.svg') },
  { name: 'Claude', src: cdn('2026/05/Claude.svg') },
  { name: 'Cursor', src: cdn('2026/05/Cursor.svg') },
  { name: 'Gemini', src: cdn('2026/05/Gemini.svg') },
  { name: 'Jasper', src: cdn('2026/05/Jasper.svg') },
  { name: 'Notion', src: cdn('2026/05/Notion.svg') },
  { name: 'Perplexity', src: cdn('2026/05/Perplexity.svg') },
  { name: 'Microsoft Teams', src: cdn('2026/05/Teams.svg') },
  { name: 'WhatsApp', src: cdn('2026/05/WhatsApp.svg') },
  { name: 'Windsurf', src: cdn('2026/05/Windsurf.svg') },
];

export const dataStories = [
  {
    id: 'fedex',
    title: 'FedEx unlocks the power of unified customer data',
    image: cdn('2026/09/fedex.png'),
    label: 'Read the guide',
    href: 'https://www.salesforce.com/data/guide/',
  },
  {
    id: 'heathrow',
    title: 'Heathrow delivers first-class customer journeys powered by AI',
    image: cdn('2026/09/heathrow.png'),
    label: 'See how',
    href: 'https://www.salesforce.com/customer-stories/heathrow-airport/',
  },
  {
    id: 'pacers',
    title: 'Data 360 unites the Pacers Sports & Entertainment fanbase',
    image: cdn('2026/09/pacers.png'),
    label: 'See the success story',
    href: 'https://www.salesforce.com/customer-stories/pacers-sports-entertainment/',
  },
  {
    id: 'uchicago',
    title: 'UChicago scales care and access with Data 360',
    image: cdn('2026/09/uchicago.png'),
    label: 'Read the story',
    href: 'https://www.salesforce.com/customer-stories/uchicago-medicine/',
  },
  {
    id: 'mimit',
    title: 'MIMIT Health builds patient-centered connections',
    image: cdn('2026/09/mimint.png'),
    label: 'Read the story',
    href: 'https://www.salesforce.com/customer-stories/uchicago-medicine/',
  },
];

export const dataAnalyst = [
  {
    id: 'forrester',
    title: 'See why Forrester named Data 360 a Leader in CDPs for B2C',
    body: 'Data 360 is a Customer Data Platform Leader in an industry analyst market evaluation.',
    label: 'Read the report',
    href: 'https://www.salesforce.com/data/resources/forrester-cdp-2026/',
    image: cdn('2026/09/forrester-promoblade-flipped.png'),
  },
  {
    id: 'gartner',
    title: 'Gartner® names Salesforce a Leader in Customer Data Platforms for the second year in a row',
    body: 'Learn why Gartner named Salesforce a Leader.',
    label: 'Read the report',
    href: 'https://www.salesforce.com/data/resources/gartner-magic-quadrant-cdp-2026/',
    image: cdn('2026/09/gartner25-web-featimage.png'),
  },
];

export const dataCommunity = {
  title: 'Join the Datablazer community',
  body: 'Join other professionals to learn, connect, and innovate using data and AI across your enterprise. Grow your skills in a supportive community.',
  label: 'Join now',
  href: 'https://www.salesforce.com/blog/data/',
  image: cdn('2026/09/datablazer_720x720.png'),
};

export const dataZeroCopy = {
  title: 'All your enterprise data ready for action, no moving required',
  body: 'Zero-copy integrations in Data 360 connect directly to platforms like Snowflake and Databricks with no duplication and no delays. Use that data to power real-time customer profiles, trigger actions across apps, and personalize every interaction.',
  cards: [
    {
      id: 'snowflake',
      title: 'Use Zero-Copy to activate Snowflake data in Data 360.',
      label: 'Learn more',
      href: 'https://www.salesforce.com/data/partners/snowflake/',
      image: cdn('2026/09/snowflake-resource-16-1.png'),
    },
    {
      id: 'databricks',
      title: 'Activate your Databricks data via Zero-Copy Delta Sharing.',
      label: 'Learn more',
      href: 'https://www.salesforce.com/data/partners/databricks/',
      image: cdn('2026/09/databricks-resource-16-1.png'),
    },
    {
      id: 'bigquery',
      title: 'Connect Data 360 to your Google BigQuery warehouse via Zero-Copy.',
      label: 'Learn more',
      href: 'https://www.salesforce.com/data/partners/google-bigquery/',
      image: cdn('2026/09/google-resource-16-1.png'),
    },
    {
      id: 'aws',
      title: 'Activate diverse data from AWS (S3, Redshift) via Zero-Copy in Data 360.',
      label: 'Get the guide',
      href: 'https://www.salesforce.com/data/partners/aws/',
      image: cdn('2026/09/aws-resource-16-1.png'),
    },
  ],
};

export const dataResources = [
  {
    id: 'playbook',
    title: 'The New CDP Playbook: Campaigns Don’t Win Anymore. Context Does',
    label: 'Get the playbook',
    href: 'https://www.salesforce.com/data/resources/cdp-activation/',
    image: cdn('2026/03/CDP-Guide-Thumbnail.png'),
  },
  {
    id: 'executives',
    title: 'Insights on the Agentic AI Journey from 7 Executives',
    label: 'Get the report',
    href: 'https://www.salesforce.com/data/resources/agentic-ai-journey/',
    image: cdn('2026/03/Data-Chaos-to-AI-Clarity-thumbnail.png'),
  },
  {
    id: 'unstructured',
    title: 'Agentic AI Depends on Unstructured Data',
    label: 'Unstructured Data Guide',
    href: 'https://www.salesforce.com/form/data/unstructured-data-guide/',
    image: cdn('2026/03/form-agentic-ai-datacloud.png'),
  },
  {
    id: 'trailhead',
    title: 'Go from Beginner to Advanced with the Data 360 Trailhead Journey',
    label: 'Get started now',
    href: 'https://trailhead.salesforce.com/content/learn/trailhead-journey/data-360',
    image: cdn('2026/03/image_8ef2fc.png'),
  },
];

export const dataResourcesMore = {
  label: 'See more resources',
  href: 'https://www.salesforce.com/data/use-cases/',
};

export const dataNextSteps = [
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out faster.',
    label: 'Request a call',
    href: 'https://www.salesforce.com/data/free-trial/contact-data-360/',
  },
  {
    id: 'start',
    title: 'Get started.',
    body: 'Activate Data 360 for your team today.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/data/next-steps/',
  },
];

export const dataFaq = [
  {
    id: 'what',
    question: 'What is Data 360?',
    answer:
      'Salesforce Data 360 (formerly Data Cloud) is the real-time data engine for the Salesforce platform. It unifies fragmented data from lakes, websites, and legacy systems into a trusted Customer 360 profile. Zero-copy access lets teams act on that data without moving or duplicating it, and it is the data foundation for Agentforce.',
  },
  {
    id: 'name',
    question: 'What is the difference between Data Cloud and Data 360?',
    answer: 'Salesforce Data 360 is the official new name for what was previously called Data Cloud.',
  },
  {
    id: 'pricing-compare',
    question: 'How does Data Cloud pricing compare to the new Data 360 pricing?',
    answer:
      'Data 360 is the new name for the data platform formerly known as Data Cloud. Pricing stays consumption-based, centered on consumption credits, data storage, and premium add-ons. The credit system is meant to be more flexible and transparent.',
  },
  {
    id: 'contract',
    question: 'I have an existing contract for Data Cloud. Do the Data 360 pricing updates affect my current agreement?',
    answer:
      'An existing Data Cloud agreement and its pricing are honored through the end of the current term. The solution is now referred to as Data 360, and contracted capabilities remain. Renewal and transition options are discussed with an account executive.',
  },
  {
    id: 'benefits',
    question: 'What are the benefits of Data 360?',
    answer:
      'Data 360 lets you unify data on Salesforce without building complex pipelines, take action on that data across every Salesforce cloud, and enable trusted AI powered by your data.',
  },
  {
    id: 'sources',
    question: 'What data sources can I integrate with Data 360?',
    answer:
      'You can connect CRM apps such as Sales and Service Cloud with Salesforce connectors, use out-of-the-box connectors for sources including Amazon S3 and Google Cloud Storage, and use zero-copy integrations for lakes and warehouses such as Snowflake and Databricks. Other sources connect through SDKs and APIs.',
  },
  {
    id: 'different',
    question: 'How is Data 360 different from other data platforms, lakes, and warehouses?',
    answer:
      'Other platforms focus on managing and organizing data. Data 360 is built to take action on that data in applications such as Sales, Service, and Marketing. It sits in the Salesforce metadata framework, so teams can move faster with low-code tools like Flow and Agentforce.',
  },
  {
    id: 'modeling',
    question: 'Is Data 360 a data modeling tool?',
    answer:
      'Data 360 includes data modeling, and its focus is activating data. The Salesforce data model turns data from any source into objects and fields that Salesforce applications can use.',
  },
  {
    id: 'automate',
    question: 'How can Data 360 help me automate data-driven decision making?',
    answer:
      'With data in Data 360, teams can automate tasks and make decisions from company data. Sales teams can use purchase history or web engagement. Service teams can use product engagement and device telemetry.',
  },
  {
    id: 'insights',
    question: 'What types of insights can Data 360 help unlock for my organization?',
    answer:
      'Teams can use their own models or a low-code insights builder for metrics such as propensity to buy, customer lifetime value, and engagement scores.',
  },
  {
    id: 'pricing',
    question: 'How does Data 360 pricing work?',
    answer: 'Data 360 pricing is consumption-based, meaning you pay for the services you use.',
  },
  {
    id: 'try',
    question: 'Can I try Data 360 before buying?',
    answer: 'Existing Salesforce customers can get started with Data 360 from the public getting-started page.',
  },
  {
    id: 'start',
    question: 'How can I get started with Data 360?',
    answer: 'Existing Salesforce customers can follow the public Trailhead quick start for Data 360.',
  },
];
