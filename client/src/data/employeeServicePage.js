/**
 * Content for /products/it-hr-service.
 * The public employee-service URL redirects to IT Service Cloud (December 2026).
 * Copy and prices follow that page. Images are public files on wp.sfdcdigital.com.
 */

const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

const demo = 'https://www.salesforce.com/service/demos/agentforce-it-service-demo/';
const contact = 'https://www.salesforce.com/form/service-cloud/introducing-agentforce-it-service/';

export const employeeHero = {
  eyebrow: 'IT Service Cloud',
  title: 'Deliver 24/7 agentic resolutions for every employee.',
  body: 'IT support should solve problems, not create them. IT Service Cloud unifies your services, assets, and workflows on a single platform, so AI agents can resolve IT incidents autonomously, 24/7, right where employees work. Experience a fundamentally better IT Service Management (ITSM) experience built on the #1 service platform.',
  image: {
    src: cdn('2025/04/marquee-service-product-background-1.webp'),
    alt: '',
  },
  primary: { label: 'Watch demo', href: demo },
  secondary: {
    label: 'Talk to an IT Specialist',
    href: 'https://www.salesforce.com/service/resources/introducing-agentforce-it-service/',
  },
};

export const employeeIntro = {
  title: 'What is IT Service Cloud?',
  body: 'IT Service Cloud is built for the way IT teams actually work, not bolted onto a legacy platform hoping something sticks. Orchestrated AI agents resolve incidents autonomously, using secure real-time data, so your team stops managing tickets and starts delivering outcomes. Agentforce delivers fast time-to-value on the world’s most trusted service platform. Native. Intelligent. Built to scale with your workforce from day one.',
  link: {
    label: 'Get the guide to Agentic IT Service',
    href: 'https://www.salesforce.com/service/resources/it-service-guide/',
    external: true,
  },
};

export const employeeHelpDemo = {
  label: 'Watch now',
  href: demo,
};

export const employeeHelp = [
  {
    id: 'resolutions',
    title: 'Reach resolutions faster',
    body: 'Equip every employee with an AI agent that solves IT issues instantly, wherever they work.',
    image: {
      src: cdn('2026/10/Autonomous-resolutions-for-Employees-DF26-1200x675-1.jpg'),
      alt: 'Reach resolutions faster',
    },
  },
  {
    id: 'escalate',
    title: 'Solve issues before they escalate',
    body: 'Proactively detect and resolve problems with an agentic Service Desk that takes action for your teams.',
    image: {
      src: cdn('2026/10/Proactive-assistance-for-IT-Teams-DF26-1200x675-1.jpg'),
      alt: 'Solve issues before they escalate',
    },
  },
  {
    id: 'leaders',
    title: 'Drive strategic value for leaders',
    body: 'Gain full visibility and drive down costs by consolidating IT Service onto a single platform.',
    image: {
      src: cdn('2026/10/Strategic-value-for-Leaders-DF26-1200x675-1.jpg'),
      alt: 'Drive strategic value for leaders',
    },
  },
  {
    id: 'setup',
    title: 'Get started quickly',
    body: 'Go live fast with out-of-the-box artifacts, then customize on top to fit your needs.',
    image: {
      src: cdn('2026/10/Easy-setup-for-Admins-DF26-1200x675-1.jpg'),
      alt: 'Get started quickly',
    },
  },
];

export const employeeKeynote = {
  label: 'Watch the full Dreamforce keynote',
  href: 'https://www.salesforce.com/plus/experience/dreamforce_2026/agentforce-it-service-keynote%3A-headless-it-_-agent-led-itsm-2',
  external: true,
};

export const employeeGroups = [
  {
    id: 'agents',
    title: 'Resolve issues instantly with AI agents',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/service/it-service-management/ai-agents/',
        external: true,
      },
    ],
    items: [
      {
        id: 'paige',
        name: 'Paige your Employee Service Agent',
        body: 'Stop bouncing employees between portals and chat windows. Paige meets them where they already work, understands their intent, and resolves incidents and requests autonomously, 24/7. From simple service catalog requests to complex, multi-step issues, Paige orchestrates specialized subagents behind the scenes. One secure interface for every IT and HR need.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-ai-agents-for-employees.webp'),
          alt: 'Paige your Employee Service Agent',
        },
      },
      {
        id: 'it-agents',
        name: 'AI Agents for IT Teams',
        body: 'Scale IT productivity with AI agents purpose-built for the full ITIL lifecycle, supporting your team right where they work in Slack or Teams. From managing routine incidents and major outages to generating knowledge articles, agents handle complex workflows in the flow of work.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-ai-agent-for-it-teams.webp'),
          alt: 'AI Agents for IT Teams',
        },
      },
      {
        id: 'proactive',
        name: 'Proactive Support',
        body: 'Detect and resolve performance issues before employees ever feel them. Out-of-the-box integrations connect to your IT stack, and AI agents resolve disruptions while keeping employees informed. When outages occur, instant briefings and automated updates support business continuity. The Agent Control Center gives IT teams observability, analytics, and real-time guardrail management.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-automated-incident-management.webp'),
          alt: 'Incident Analysis Agent updating cases in real time',
        },
      },
      {
        id: 'learning',
        name: 'Continuous Learning, Continuous Improvement',
        body: 'Every resolved incident makes your IT agents smarter. Agents capture resolutions as knowledge articles, spot recurring patterns across tickets, and recommend fixes before the same issue resurfaces elsewhere.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-multi-channel.webp'),
          alt: 'Continuous Learning, Continuous Improvement',
        },
      },
    ],
  },
  {
    id: 'desk',
    title: 'Amplify IT Service Desk productivity with agents',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/service/it-service-management/it-service-desk/',
        external: true,
      },
    ],
    items: [
      {
        id: 'desk',
        name: 'Complete IT Service Desk Solution',
        body: 'Give your team visibility and control across every incident, problem, and change request from a single service desk. AI agents detect, triage, and resolve routine incidents, uncover root causes before they escalate, and predictive risk modeling flags potential outages and release dependencies. Built on ITIL best practices.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-it-service-desk.webp'),
          alt: 'IT Service Desk console showing an agent helping to solve an IT incident',
        },
      },
      {
        id: 'coworker',
        name: 'Coworker for IT Teams',
        body: 'From routine incidents and major outages to knowledge articles, agents handle complex workflows in the flow of work. They combine deterministic ITIL logic with reasoning, orchestrating multi-step solutions so experts can focus on strategic projects.',
        image: {
          src: cdn('2026/09/svc-it-service-coworker-it-teams-1440x1440-2.webp'),
          alt: 'Coworker for IT Teams',
        },
      },
      {
        id: 'workflows',
        name: 'IT Workflows, Connectors, and Sub-Agents',
        body: 'Handle high-volume requests like software provisioning and password resets out of the box. Multi-agent orchestration across 100+ connectors lets specialized sub-agents coordinate complex workflows in real time.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-connections-and-integrations.webp'),
          alt: 'A workflow showing how to change a password',
        },
      },
      {
        id: 'itil',
        name: 'ITIL Processes and Agent Assist',
        body: 'Unify automated workflows across incident, problem, change, request, knowledge, and release management. Real-time AI suggestions and automated routine steps help the team resolve issues faster and deliver consistent service.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-itil-processes.webp'),
          alt: 'An AI agent helping to solve an IT incident',
        },
      },
    ],
  },
  {
    id: 'cmdb',
    title: 'Unify your CMDB and Service Graph with real-time visibility',
    items: [
      {
        id: 'graph',
        name: 'Service Graph',
        body: 'Get a single view of your organization and real-time connectivity between configuration items, with an enterprise graph of infrastructure, apps, and services. Detect, prevent, and predict service issues by prioritizing business impact.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-service-map.webp'),
          alt: 'A service graph of an IT outage',
        },
      },
      {
        id: 'cmdb',
        name: 'Configuration Management Database (CMDB)',
        body: 'Manage infrastructure with a dynamic system of record that updates in real time, with no manual entry. Use 200+ out-of-the-box and custom configuration items as a single source of truth for assets and dependencies.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-cmdb.webp'),
          alt: 'A dashboard showing CMDB details and configuration items',
        },
      },
      {
        id: 'discovery',
        name: 'Dynamic Discovery',
        body: 'Gain visibility of every asset across the IT landscape with real-time and batch discovery. Automation scans the environment, identifies new instances and databases, and populates the CMDB with configuration items and relationships.',
        image: {
          src: cdn('2025/10/svc-feature-itsm-discovery.webp'),
          alt: 'A dashboard showing visibility across the IT landscape',
        },
      },
    ],
  },
  {
    id: 'assets',
    title: 'Proactive Hardware Asset Management',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/service/it-service-management/hardware-asset-management/',
        external: true,
      },
      {
        label: 'Read the datasheet',
        href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/service-cloud/Agentforce-Hardware-Asset-Management-Datasheet.pdf',
        external: true,
      },
    ],
    items: [
      {
        id: 'lifecycle',
        name: 'Automatically Manage Assets from Sourcing to Disposal',
        body: 'Agents automate equipment reclamation and other manual workflows, unifying inventory and the CMDB on one data model. Use the out-of-the-box agent or your own, with human-approved recommendations keeping IT in control. Employees can request and track hardware in Slack or Teams, with policy enforced automatically.',
        image: {
          src: cdn('2026/09/svc-itsm-hardware-asset-mgmt-asset-lifecycle-mgmt-1-1440x1440-1.webp'),
          alt: 'Automatically manage assets from sourcing to disposal',
        },
      },
      {
        id: 'inventory',
        name: 'Automate Your Inventory Management',
        body: 'See the real-time state and location of every device, kept accurate through automated replenishment, audits, and status updates. Recover forgotten stock and reassign existing inventory. Auditable stockroom transfers replace manual spreadsheets.',
        image: {
          src: cdn('2026/09/svc-itsm-hardware-asset-mgmt-inventory-mgmt-1-1440x1440-1.webp'),
          alt: 'Automate your inventory management',
        },
      },
      {
        id: 'asset360',
        name: 'Asset 360, Analytics, and Integrations',
        body: 'Asset 360 keeps assets and the CMDB in bidirectional sync, with dashboards for inventory and fulfillment. Timelines and HAM Analytics surface aging devices and bottlenecks. Financials, warranties, and contracts stay current, and disposal decisions link to incidents and changes.',
        image: {
          src: cdn('2026/09/svc-itsm-hardware-asset-mgmt-analytics-integrations-1-1440x1440-1.webp'),
          alt: 'Asset 360, analytics, and integrations',
        },
      },
    ],
  },
  {
    id: 'trust',
    title: 'Deliver scalable, secure, and compliant IT Service — all the time',
    links: [
      {
        label: 'Learn more about IT Compliance',
        href: 'https://www.salesforce.com/service/it-service-management/it-compliance/',
        external: true,
      },
      {
        label: 'Read the datasheet',
        href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/service-cloud/Agentforce-IT-Compliance-Datasheet.pdf',
        external: true,
      },
    ],
    items: [
      {
        id: 'platform',
        name: 'Unified & Scalable Platform',
        body: 'Scale IT operations without adding complexity. Unifying data and agents on a single platform eliminates fragmented tools, keeps automated actions context-aware, and lowers total cost of ownership.',
        image: {
          src: cdn('2025/05/svc-feature-itsm-unified-scalable-platform.webp'),
          alt: 'A unified and scalable platform',
        },
      },
      {
        id: 'security',
        name: 'Security, Trust, and Guardrails',
        body: 'Implement AI without compromising control. Built-in data masking, clear guardrails, and a trusted framework for autonomous actions and human handoffs keep every agentic interaction within enterprise security standards.',
      },
      {
        id: 'compliance',
        name: 'IT Compliance',
        body: 'Put governance, risk, and audit readiness on autopilot with Agentforce IT Compliance. Connecting policies and regulatory controls to live assets and workflows replaces spreadsheet tracking with continuous risk visibility, collaborative policy authoring, and automated audit evidence.',
        image: {
          src: cdn('2026/09/svc-itsm-it-compliance-risk-mgmt-3-1440x1440-1.webp'),
          alt: 'IT Compliance',
        },
      },
      {
        id: 'aiforce',
        name: 'Easy to Configure with Salesforce Go and AIForce',
        body: 'Go from zero to a working agent in minutes. Salesforce Go and AIForce include specialized agents, catalog items, connectors, and integrations, with context already built in. The longer you run it, the lighter the admin burden becomes.',
        image: {
          src: cdn('2026/09/svc-itsm-ai-agents-for-itsm-config-4-1440x1440-1.webp'),
          alt: 'Easy to configure with Salesforce Go and AIForce',
        },
      },
    ],
  },
];

export const employeeQuotes = [
  {
    id: 'sunrun',
    company: 'Sunrun',
    quote: 'Our move to IT Service Cloud was a strategic decision to trade legacy complexity for modern, agentic AI.',
    name: 'Rohit Ayyagari',
    role: 'VP of Technology, Sunrun',
    image: { src: cdn('2026/06/Sunrun.png'), alt: 'Sunrun' },
  },
  {
    id: 'coolsys',
    company: 'CoolSys',
    quote: 'With Agentforce, CoolSys will improve operational efficiency while delivering a more seamless and scalable IT support experience.',
    name: 'Danny Rodriguez',
    role: 'CIO, CoolSys',
    image: { src: cdn('2026/06/CoolSys.png'), alt: 'CoolSys' },
  },
  {
    id: 'epb',
    company: 'EPB',
    quote: 'We see Agentic IT Service as an opportunity to further enhance efficiency and elevate the value IT delivers.',
    name: 'Rich Carpenter',
    role: 'VP of Communications and Operations, EPB',
    image: { src: cdn('2026/06/EPB.png'), alt: 'EPB' },
  },
];

export const employeeCurrencies = [
  { id: 'USD', label: 'US Dollar (USD)' },
  { id: 'AUD', label: 'Australian Dollar (AUD)' },
  { id: 'GBP', label: 'British Pound (GBP)' },
  { id: 'EUR', label: 'Euro (EUR)' },
  { id: 'JPY', label: 'Japanese Yen (JPY)' },
  { id: 'SEK', label: 'Swedish Krona (SEK)' },
];

export const employeePlans = [
  {
    id: 'agent',
    name: 'AI Agent for Employees',
    body: 'Action-oriented agents that deliver resolutions in the flow of work.',
    prices: {
      USD: '$15 USD/User/Month',
      AUD: 'AU$21 AUD/User/Month',
      GBP: '£12 GBP/User/Month',
      EUR: '15 € EUR/User/Month',
      JPY: '1,800 円 JPY/User/Month',
      SEK: '150 kr SEK/User/Month',
    },
    features: [
      'Unmetered Agentforce actions for employee usage',
      'Proactively resolve your IT & HR needs with AI-driven workflows',
      'Omnichannel support across Slack, Teams, Portal, and Chat',
      'Out-of-the-box agents for IT + HR with 50+ pre-built service catalog items',
    ],
    href: contact,
  },
  {
    id: 'enterprise',
    name: 'IT Service Desk - Enterprise Edition',
    body: 'The modern hub to unify IT services, processes, and assets on a single trusted platform.',
    prices: {
      USD: '$75 USD/User/Month',
      AUD: 'AU$105 AUD/User/Month',
      GBP: '£60 GBP/User/Month',
      EUR: '75 € EUR/User/Month',
      JPY: '9,000 円 JPY/User/Month',
      SEK: '750 kr SEK/User/Month',
    },
    features: [
      'End-to-end incident, problem, and change management',
      'Unified request and knowledge management',
      'CMDB, Discovery, and Service Graph for end-user devices',
    ],
    href: contact,
  },
  {
    id: 'unlimited',
    name: 'IT Service Desk - Unlimited Edition',
    body: 'An agent-first service desk with proactive AI and 24/7 lights-out automation.',
    prices: {
      USD: '$150 USD/User/Month',
      AUD: 'AU$210 AUD/User/Month',
      GBP: '£120 GBP/User/Month',
      EUR: '150 € EUR/User/Month',
      JPY: '18,000 円 JPY/User/Month',
      SEK: '1,500 kr SEK/User/Month',
    },
    features: [
      'Everything in Enterprise Edition, plus generative AI: automated incident creation from email and chat, AI-generated problem and knowledge articles, and intelligent incident assignment',
      'Predictive AI capabilities like SLA breach, major incident, and change risk score prediction',
      'Advanced Tableau Dashboards',
    ],
    href: contact,
  },
];

export const employeePricingNote =
  'This page is provided for informational purposes only and is subject to change. Contact a sales representative for detailed pricing information. Agentforce (flex credits) and Mule for Flow (workflows and connectors) are included in IT and HR Service products, and are unmetered.';

export const employeePricingLink = {
  label: 'View detailed pricing',
  href: 'https://www.salesforce.com/service/it-service-management/pricing/',
  external: true,
};

export const employeePartners = {
  title: 'Get the most out of IT Service Cloud with partner apps and experts.',
  logos: [
    { name: 'Box', src: cdn('2025/10/logo-box.jpg') },
    { name: 'CrowdStrike', src: cdn('2025/10/logo-crowdstrike.jpg') },
    { name: 'Google', src: cdn('2025/10/logo-google.jpg') },
    { name: 'IBM', src: cdn('2025/10/logo-ibm.jpg') },
    { name: 'Okta', src: cdn('2025/10/logo-okta.jpg') },
    { name: 'Oracle NetSuite', src: cdn('2025/10/logo-oracle-netsuite.jpg') },
    { name: 'Qualtrics', src: cdn('2025/10/logo-qualtrics.jpg') },
    { name: 'TeamViewer', src: cdn('2025/10/logo-teamviewer.jpg') },
    { name: 'Workday', src: cdn('2025/10/logo-workday.jpg') },
    { name: 'Zoom', src: cdn('2025/10/logo-zoom.jpg') },
  ],
};

export const employeeResourceFilters = [
  { id: 'content', label: 'Content' },
  { id: 'analyst', label: 'Analyst Reports & Coverage' },
  { id: 'events', label: 'Events' },
  { id: 'more', label: 'More' },
];

export const employeeResources = [
  {
    id: 'ham',
    filter: 'content',
    eyebrow: 'Datasheet',
    title: 'Hardware Asset Management: Proactive, real-time, asset lifecycle management',
    label: 'Read the Datasheet',
    href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/service-cloud/Agentforce-Hardware-Asset-Management-Datasheet.pdf',
    external: true,
    image: cdn('2026/07/Datasheet-Image.jpg'),
  },
  {
    id: 'datasheet',
    filter: 'content',
    eyebrow: 'Datasheet',
    title: 'IT Service: 24/7 agentic resolutions for every employee',
    label: 'Read the Datasheet',
    href: 'https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/service-cloud/Agentforce-IT-Service-Datasheet.pdf',
    external: true,
    image: cdn('2026/10/1200x675-it-service-datasheet.jpg'),
  },
  {
    id: 'guide',
    filter: 'content',
    eyebrow: 'Guide',
    title: 'Is your legacy ITSM holding you back?',
    label: 'Get the guide',
    href: 'https://www.salesforce.com/service/resources/it-service-guide/',
    external: true,
    image: cdn('2026/02/svc-fs-guide-white-paper-og-img-1200x675-1.jpg'),
  },
  {
    id: 'hr-webinar',
    filter: 'content',
    eyebrow: 'Webinar',
    title: 'How Salesforce Transformed Employee Experiences with HR Service',
    label: 'Watch now',
    href: 'https://www.salesforce.com/service/resources/how-salesforce-transformed-employee-experiences/',
    external: true,
    image: cdn('2026/08/svc-hr-exec-webinar-resource-card-1200x675-1.jpg'),
  },
  {
    id: 'wsj-path',
    filter: 'content',
    eyebrow: 'Article',
    title: 'Wall Street Journal: A New, Transformational Path – Agentic IT Service',
    label: 'Read now',
    href: 'https://partners.wsj.com/salesforce/reshaping-it-service/a-new-transformational-path-agentic-it-service/',
    external: true,
    image: cdn('2026/06/WSJ.jpg'),
  },
  {
    id: 'wsj-secure',
    filter: 'content',
    eyebrow: 'Article',
    title: 'Wall Street Journal: A Secure Path for Agentic IT Service',
    label: 'Read now',
    href: 'https://partners.wsj.com/salesforce/reshaping-it-service/a-secure-path-for-agentic-it-service/',
    external: true,
    image: cdn('2026/06/WSJ.jpg'),
  },
  {
    id: 'register',
    filter: 'content',
    eyebrow: 'Article',
    title: 'The Register: How Salesforce and ServiceNow are squaring off in the battle for the helpdesk',
    label: 'Read now',
    href: 'https://www.theregister.com/2026/04/11/salesforce_vs_servicenow_itsm_battle/',
    external: true,
    image: cdn('2026/06/The-Register.jpg'),
  },
  {
    id: 'techzine-leader',
    filter: 'content',
    eyebrow: 'Article',
    title: 'Techzine: Salesforce Wants to Be the Leader in ITSM',
    label: 'Read now',
    href: 'https://www.techzine.eu/blogs/infrastructure/140555/salesforce-wants-to-be-the-leader-in-itsm/',
    external: true,
    image: cdn('2026/06/Techzine.jpg'),
  },
  {
    id: 'fortune',
    filter: 'content',
    eyebrow: 'Article',
    title: 'Fortune: IT service is reaching its breaking point. At Salesforce, we see 3 tipping points',
    label: 'Read now',
    href: 'https://fortune.com/2025/12/18/salesforce-it-leader-model-at-breaking-point-ai-needs-to-be-reimagined/',
    external: true,
    image: cdn('2026/06/Fortune.jpg'),
  },
  {
    id: 'forbes',
    filter: 'content',
    eyebrow: 'Article',
    title: 'Forbes: Why IT Service Must Live Where Employees Work—Not In Another Portal',
    label: 'Read now',
    href: 'https://www.forbes.com/councils/forbestechcouncil/2025/12/29/why-it-service-must-live-where-employees-work-not-in-another-portal/',
    external: true,
    image: cdn('2026/06/Forbes.jpg'),
  },
  {
    id: 'cube',
    filter: 'content',
    eyebrow: 'Video',
    title: 'theCUBE: Unpacking IT Service Cloud with Muddu Sudhakar',
    label: 'Watch now',
    href: 'https://www.youtube.com/watch?v=PV9Ri5VDZaw',
    external: true,
    image: cdn('2026/06/The-CUBE.jpg'),
  },
  {
    id: 'inside',
    filter: 'content',
    eyebrow: 'Video',
    title: 'Inside IT Service Cloud: What Customers Really Think',
    label: 'Watch now',
    href: 'https://www.youtube.com/watch?v=p0r8ELkRmdI',
    external: true,
    image: cdn('2025/12/svc-epb_interview_resource-card_1200x675.jpg'),
  },
  {
    id: 'gartner',
    filter: 'analyst',
    eyebrow: 'Report',
    title: 'Salesforce Named a Leader in the 2026 Gartner® Magic Quadrant™ for AI Applications in IT Service Management',
    label: 'Get the report',
    href: 'https://www.salesforce.com/service/resources/gartner-mq-it-service/',
    external: true,
    image: cdn('2026/08/svc-gartner-it-mq-report-resource-card-1200x675-1.jpg'),
  },
  {
    id: 'isg',
    filter: 'analyst',
    eyebrow: 'Report',
    title: 'IT Service Cloud ranked as #2 global ITSM platform',
    label: 'Get the guide',
    href: 'https://www.salesforce.com/service/resources/isg-buyers-guide/',
    external: true,
    image: cdn('2026/08/svc-isg-buyers-guide-resource-card-1200x675-1.jpg'),
  },
  {
    id: 'earnings',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Salesforce Q4 FY 2026 Earnings Show Agentic AI Scaling, Guidance Steadies',
    label: 'Read now',
    href: 'https://futurumgroup.com/insights/salesforce-q4-fy-2026-earnings-show-agentic-ai-scaling-guidance-steadies/',
    external: true,
    image: cdn('2026/06/Futurum.jpg'),
  },
  {
    id: 'techaisle',
    filter: 'analyst',
    eyebrow: 'Blog',
    title: 'TechAisle: Salesforce IT Service Cloud – The Shift from Managing Tickets to Reasoning Resolutions',
    label: 'Read now',
    href: 'https://www.techaisle.com/blog/676-salesforce-agentforce-it-service-tickets-to-reasoning',
    external: true,
    image: cdn('2026/06/TechAisle.jpg'),
  },
  {
    id: 'idc',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'IDC: AI Agents in IT Service Management: Trends to Know',
    label: 'Read now',
    href: 'https://my.idc.com/getdoc.jsp',
    external: true,
    image: cdn('2026/06/IDC.jpg'),
  },
  {
    id: 'omdia',
    filter: 'analyst',
    eyebrow: 'Report',
    title: 'Drive employee productivity and IT speed with agentic AI.',
    label: 'Get the Report',
    href: 'https://www.salesforce.com/service/resources/omdia-itsm-report/',
    external: true,
    image: cdn('2026/03/1200x67-Resource-img-V3-Agent-Astro.jpg'),
  },
  {
    id: 'techzine-market',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Techzine: Salesforce enters ITSM market, will ServiceNow regret its CRM move?',
    label: 'Read now',
    href: 'https://www.techzine.eu/blogs/applications/135486/salesforce-enters-itsm-market-will-servicenow-regret-its-crm-move/',
    external: true,
    image: cdn('2026/06/Techzine.jpg'),
  },
  {
    id: 'techtarget',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'TechTarget: Salesforce rolls into ITSM with Slack-based agentic AI platform',
    label: 'Read now',
    href: 'https://www.techtarget.com/searchcustomerexperience/news/366632554/Salesforce-rolls-into-ITSM-with-Slack-based-agentic-AI-platform',
    external: true,
    image: cdn('2026/06/TechTarget.jpg'),
  },
  {
    id: 'futurum-df',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Futurum: Dreamforce Highlights Agentic Enterprise Messaging and Strategy for Salesforce',
    label: 'Read now',
    href: 'https://futurumgroup.com/insights/dreamforce-highlights-agentic-enterprise-messaging-and-strategy-for-salesforce/',
    external: true,
    image: cdn('2026/06/Futurum.jpg'),
  },
  {
    id: 'futurum-cio',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Futurum: Are CIOs Ready to Bet Their Agentic Operating Model on Salesforce?',
    label: 'Read now',
    href: 'https://futurumgroup.com/insights/are-cios-ready-to-bet-their-agentic-operating-model-on-salesforce/',
    external: true,
    image: cdn('2026/06/Futurum.jpg'),
  },
  {
    id: 'valoir',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Valoir: Salesforce IT Service Cloud',
    label: 'Read now',
    href: 'https://www.valoir.com/publishedresearch/salesforce-agentforce-it-service',
    external: true,
    image: cdn('2026/06/Valoir.jpg'),
  },
  {
    id: 'intellyx',
    filter: 'analyst',
    eyebrow: 'Article',
    title: 'Intellyx: Salesforce IT Service Cloud – Proactive Agentic ITSM with Automated CMDB',
    label: 'Read now',
    href: 'https://intellyx.com/2026/01/06/salesforce-agentforce-it-service-proactive-agentic-itsm-with-automated-cmdb/',
    external: true,
    image: cdn('2026/06/Intellyx.jpg'),
  },
  {
    id: 'dreamforce',
    filter: 'events',
    eyebrow: 'Video',
    title: 'Dreamforce 2026: IT and HR Service Cloud',
    label: 'Watch now',
    href: 'https://www.salesforce.com/plus/experience/dreamforce_2026/agentforce-it-service-keynote%3A-headless-it-_-agent-led-itsm-2',
    external: true,
    image: cdn('2026/10/IT-Service-Keynote-1200x675-1.jpg'),
  },
  {
    id: 'beyond',
    filter: 'events',
    eyebrow: 'Article',
    title: 'Go Beyond ITSM with IT Service Cloud',
    label: 'Watch now',
    href: 'https://www.salesforce.com/plus/experience/go_beyond_itsm_with_agentforce_it_service',
    external: true,
    image: cdn('2026/06/go-beyond-itsm.jpg'),
  },
  {
    id: 'slack-tips',
    filter: 'events',
    eyebrow: 'Webinar',
    title: '5 Tips to Deliver Agentic IT Service in Slack',
    label: 'Watch now',
    href: 'https://slack.com/events/5-tips-to-deliver-agentic-it-service-in-slack',
    external: true,
    image: cdn('2026/10/IT-Service-Keynote-1200x675-1.jpg'),
  },
  {
    id: 'headed',
    filter: 'events',
    eyebrow: 'Webinar',
    title: 'Where IT Service is Headed Next — and How to Get Ahead',
    label: 'Watch now',
    href: 'https://www.salesforce.com/ap/events/webinars/itserviceisheadednext/',
    external: true,
    image: cdn('2026/03/1200x67-Resource-img-V3-Agent-Astro.jpg'),
  },
];

export const employeeRelated = [
  {
    id: 'hr',
    name: 'HR Service',
    body: 'Deliver instant HR resolutions right where employees work.',
    label: 'Learn more',
    href: '/preview/products/it-hr-service/hr',
  },
  {
    id: 'service',
    name: 'Service Cloud',
    body: 'Drive productivity, reduce costs, and increase customer satisfaction at scale with Service Cloud.',
    label: 'Learn more',
    href: '/products/service',
  },
  {
    id: 'agentforce',
    name: 'Agentforce',
    body: 'Build and deploy AI agents at scale on the world’s #1 digital labor platform.',
    label: 'Learn more',
    href: '/products/agentforce',
  },
  {
    id: 'data',
    name: 'Data 360',
    body: 'Deliver proactive service with a single, dynamic view of every customer by unifying all your data across your business.',
    label: 'Learn more',
    href: '/products/data',
  },
];

export const employeeNextSteps = [
  {
    id: 'trial',
    title: 'Start your trial.',
    body: 'Try Service Cloud free for 30 days. No credit card, no installations.',
    label: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/freetrial-service-ee/',
    external: true,
  },
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out faster.',
    label: 'Request a call',
    href: 'https://www.salesforce.com/form/service-cloud/contact-me/',
    external: true,
  },
  {
    id: 'news',
    title: 'Stay up to date.',
    body: 'Get the latest research, industry insights, and product news delivered straight to your inbox.',
    label: 'Sign up for newsletter',
    href: 'https://www.salesforce.com/form/other/role-based-newsletter/',
    external: true,
  },
];

export const employeeFaq = [
  {
    id: 'what',
    question: 'What is IT Service Cloud?',
    answer:
      'IT Service Cloud is Salesforce’s conversational, AI-driven service desk for internal IT support and the employee experience. It moves ITSM away from tickets, forms, and long waits, and resolves issues in Slack, Microsoft Teams, and employee portals. Autonomous AI agents handle repetitive work so human IT teams can focus on higher-value work.',
  },
  {
    id: 'benefits',
    question: 'What are the top benefits & advantages of using IT Service Cloud?',
    answer:
      'Faster issue resolution comes from conversational support and automated actions. AI agents handle a high volume of routine requests, which deflects tickets and frees IT staff for complex incidents. Employees get instant IT and HR support in Slack and Microsoft Teams. Case deflection and efficiency help reduce the cost of running a legacy ITSM stack.',
  },
  {
    id: 'features',
    question: 'What are the key features of IT Service Cloud and how does it stand out from other solutions?',
    answer:
      'IT Service Cloud uses agentic AI that can reason and take action. The IT Service Desk is the workspace for human teams and ITIL processes such as incident, change, and problem management. AI agents for employees resolve requests like password resets and access, 24/7, in Slack, Microsoft Teams, and portals. AI agents for IT teams help with summaries, root-cause analysis, and resolution recommendations. An agentic CMDB and discovery map infrastructure, applications, and services. The partner ecosystem includes 100+ connectors, including Google, IBM, Microsoft, Oracle NetSuite, Workday, and Zoom.',
  },
  {
    id: 'how',
    question: 'How does IT Service Cloud work?',
    answer:
      'An employee asks a question in Slack or Teams, with no form required to start. The Atlas Reasoning Engine grounds the request in trusted knowledge in Data 360 and the agentic CMDB, then identifies the root cause. For routine requests the agent completes the fix, such as a reset, an access change, or a diagnostic script. Complex or physical issues transfer to a human with a summary of the conversation and the steps already taken, and the technician finishes the work in the IT Service Desk.',
  },
  {
    id: 'coexist',
    question: 'Can IT Service Cloud coexist alongside our existing ITSM solution?',
    answer:
      'Yes. Employee-facing agents can run in Slack, Microsoft Teams, WhatsApp, email, SMS, or voice while the current system of record stays in place. IT teams can keep working where they are comfortable. Over time, reliance on the legacy ITSM can shrink, and the organization can move to the agent-first IT Service Desk.',
  },
];
