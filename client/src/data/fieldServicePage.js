/**
 * Content for /products/field-service.
 * Copy and prices follow the public Field Service and Operations page (December 2026).
 * Images are public files on wp.sfdcdigital.com.
 */

const cdn = (path) => `https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/${path}`;

export const fieldHero = {
  eyebrow: 'Field Service and Operations',
  icon: { src: cdn('2025/04/field-service-icon.svg'), alt: '' },
  title: 'Unleash human expertise in the AI era',
  body: 'Strengthen the whole field service team. Scheduling Agent captures every opportunity. Humans, assets, and AI agents all count as resources. Felix, the Field Agent, connects every team member. Humans do what they do best. AI agents handle the rest.',
  primary: {
    label: 'Watch demo',
    href: 'https://www.salesforce.com/service/demos/field-service-demo/',
  },
  secondary: {
    label: 'Take a guided tour',
    href: 'https://www.salesforce.com/service/resources/field-service-guided-tour/',
  },
};

export const fieldLogos = [
  { name: 'G2', src: cdn('2025/02/G2_Logo_DarkBlue_RGB.png') },
  { name: 'Axis Water Technologies', src: cdn('2025/11/logo-axis-water-technologies.jpg') },
  { name: 'Pella', src: cdn('2025/11/logo-pella.jpg') },
  { name: 'Bouygues', src: cdn('2026/05/logo-bouygues.jpg') },
  { name: 'TOMRA', src: cdn('2025/11/logo-tomra.jpg') },
  { name: 'CPI', src: cdn('2025/11/logo-CPI.jpg') },
  { name: 'Fisher & Paykel', src: cdn('2024/12/02-partner-logo-fisher-paykel.jpg') },
];

export const fieldReport = {
  label: 'Read the State of Field Service Report',
  href: 'https://www.salesforce.com/service/resources/state-of-field-service/',
  external: true,
};

export const fieldIntro = {
  title: 'What is Field Service and Operations?',
  body: 'A complete, agentic platform for frontline operations. It orchestrates field work — from break-fix to inspections to on-site services — and connects customer and asset data so skilled workers can deliver proactive service and unlock revenue.',
};

export const fieldStats = [
  { id: 'resolution', value: '35%', label: 'faster resolution time' },
  { id: 'mobile', value: '36%', label: 'increase in mobile worker productivity' },
  { id: 'csat', value: '38%', label: 'improvement in customer satisfaction' },
  { id: 'employee', value: '35%', label: 'increase in employee productivity' },
];

export const fieldHelp = [
  {
    id: 'scheduling',
    title: 'Elevate scheduling',
    body: 'Scheduling Agent 2.0 brings determinism and multi-channel support to every scenario.',
    image: {
      src: cdn('2026/10/Elevate-scheduling-DF26-1200x675-2.jpg'),
      alt: 'Elevate scheduling',
    },
  },
  {
    id: 'dispatchers',
    title: 'Empower dispatchers',
    body: 'Provide clear insights and immediate answers to improve organizational efficiency.',
    image: {
      src: cdn('2026/10/Empower-Dispatchers-DF26-1200x675-2.jpg'),
      alt: 'Empower dispatchers',
    },
  },
  {
    id: 'teams',
    title: 'Augment teams',
    body: 'Turn every mobile worker into a seasoned pro with Felix and Guided Experience.',
    image: {
      src: cdn('2026/10/Augment-Teams-DF26-1200x675-1.jpg'),
      alt: 'Augment teams',
    },
  },
  {
    id: 'aiforce',
    title: 'Set up features with AIforce',
    body: 'Use pre-built AI skills to set up features, such as forms in the mobile app, and innovate faster.',
    image: {
      src: cdn('2026/10/Set-up-features-with-AIForce-DF26-1200x675-1.jpg'),
      alt: 'Set up features with AIforce',
    },
  },
];

export const fieldHelpDemo = {
  label: 'Watch now',
  href: 'https://www.salesforce.com/service/demos/field-service-demo/',
  external: true,
};

const shot = (file, alt) => ({ src: cdn(file), alt });

export const fieldGroups = [
  {
    id: 'agentforce',
    title: 'Elevate your teams with Agentforce.',
    links: [
      {
        label: 'Learn about Agentforce for Field Service',
        href: 'https://www.salesforce.com/events/webinars/next-gen-mobile-worker-agentforce-field-service/',
        external: true,
      },
    ],
    items: [
      {
        id: 'autonomous',
        name: 'Autonomous & Proactive Scheduling',
        body: 'Customers can book, change, or cancel appointments on any channel, around the clock. Agentforce also schedules maintenance and reshuffles work when something unexpected happens.',
        image: shot('2025/10/Autonomous-Scheduling-Image.webp', 'Autonomous and proactive scheduling across multiple channels.'),
      },
      {
        id: 'mobile-workers',
        name: 'Agentforce for Mobile Workers',
        body: 'Pre-work briefs, knowledge answers, image capture, and step-by-step guidance live in the mobile app. A post-work summary can be generated when the job is done.',
      },
      {
        id: 'dispatch-agent',
        name: 'Agentforce for Dispatchers',
        body: 'Dispatchers ask in natural language for appointments that need attention, then fill a gap or handle an absence or a vehicle breakdown.',
      },
      {
        id: 'monitoring',
        name: 'AI Agent Monitoring',
        body: 'See every customer conversation with Agentforce in one place, and watch an interaction in real time.',
        image: shot(
          '2025/10/Agentforce-Conversation-Monitoring-Image.webp',
          'A screen for monitoring AI agent conversations.',
        ),
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Boost mobile worker productivity.',
    links: [
      {
        label: 'Watch guided demo',
        href: 'https://www.salesforce.com/service/demos/field-service-mobile-app-consensus/',
        external: true,
      },
      {
        label: 'Get the guide',
        href: 'https://www.salesforce.com/form/service-cloud/mobile-worker-research-guide/',
        external: true,
      },
    ],
    items: [
      {
        id: 'offline',
        name: 'Offline-first Mobile Experience',
        body: 'The Android and iOS app is offline-first, so a crew can open thousands of records without a connection and pick up delta-sync updates when they are back online.',
        image: shot(
          '2023/12/product-features-pdpplus-mobile-app-extensibility.jpg',
          'A customizable mobile app dashboard.',
        ),
      },
      {
        id: 'extensibility',
        name: 'Mobile App Extensibility',
        body: 'Build offline-capable screens with Lightning Web Components, using standard pieces or custom ones that match how the crew works.',
        image: shot(
          '2023/12/product-features-pdpplus-mobile-app-extensibility.jpg',
          'A customizable mobile app dashboard.',
        ),
      },
      {
        id: 'forms',
        name: 'Dynamic Forms and Maps',
        body: 'A low-code builder creates forms, workflows, and GIS map layers that still work offline, so field data turns into the next action.',
        image: shot('2024/09/data-capture-1440x1440-1.webp', 'Automatic capture of customer information.'),
      },
      {
        id: 'revenue',
        name: 'Revenue Generation',
        body: 'Spot upsell and cross-sell on site, create a lead, quote, or estimate, capture a signature, and collect payment from the quote or right after the visit.',
        image: shot('2025/10/Revenue-Generation-Image.webp', 'Creating a quote in the Field Service mobile app.'),
      },
    ],
  },
  {
    id: 'dispatch',
    title: 'Optimize scheduling and dispatch.',
    links: [
      {
        label: 'Watch guided demo',
        href: 'https://www.salesforce.com/service/demos/field-service-scheduling-consensus/',
        external: true,
      },
      {
        label: 'Read the White Paper',
        href: 'https://www.salesforce.com/service/resources/achieve-operational-excellence-with-scheduling-and-optimization/',
        external: true,
      },
    ],
    items: [
      {
        id: 'resources',
        name: 'Dispatch & Resource Management',
        body: 'One console organizes employees, contractors, and robotic resources by availability or skill, filters appointments, updates absences, and coordinates crews across territories.',
      },
      {
        id: 'optimization',
        name: 'Scheduling and Optimization',
        body: 'Enhanced Scheduling and Optimization automates the schedule, cuts travel time, and respects service-level agreements. Intelligent clustering can optimize thousands of jobs in one run.',
        image: shot(
          '2023/12/products-features-pdpdplus-scheduling-optimization.jpg',
          'A window showing the order a field team’s tasks must be completed.',
        ),
      },
      {
        id: 'forecast',
        name: 'Forecasting and Planning',
        body: 'See how a global or in-day optimization changes travel time and utilization, and check KPI movement while you refine a scheduling policy.',
        image: shot(
          '2023/12/product-features-pdpplus-forecasting-planning-1.jpg',
          'A graph showing worker productivity up 20% in Q1.',
        ),
      },
    ],
  },
  {
    id: 'assets',
    title: 'Intelligently manage work and assets.',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/service/field-service-management/asset-management/',
        external: true,
      },
      {
        label: 'Watch demo',
        href: 'https://www.salesforce.com/form/service-cloud/asset-service-lifecycle-management-demo/',
        external: true,
      },
    ],
    items: [
      {
        id: 'asset-mgmt',
        name: 'Asset Service Management',
        body: 'Track assets in real time and build preventive plans from use, condition, and rules, such as scheduling service when a temperature crosses a threshold.',
      },
      {
        id: 'prediction',
        name: 'Asset Service Prediction',
        body: 'An out-of-the-box model uses current asset data and similar service history to predict when and why an asset may fail.',
        image: shot(
          '2024/09/asset-service-prediction-1440x1440-1.webp',
          'Asset Service Prediction showing upcoming service needs.',
        ),
      },
      {
        id: 'work-orders',
        name: 'Work Order Management',
        body: 'Create, assign, execute, and debrief work orders without the paper trail, so the team can stay agile from the first request to closeout.',
        image: shot(
          '2023/12/product-features-pdpplus-work-order-mgmt.jpg',
          'A chart of a mobile worker’s tasks.',
        ),
      },
    ],
  },
  {
    id: 'decisions',
    title: 'Make data-first decisions in one place.',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/events/webinars/how-real-time-insights-conversational-analytics-power/',
        external: true,
      },
    ],
    items: [
      {
        id: 'home',
        name: 'Operations Home',
        body: 'Tableau Next puts the important field KPIs in one place. Ask a question in natural language to find a root cause, a chart, and a recommended action.',
        image: shot('2025/10/Operations-Home-Image.webp', 'Operations Home command center with alerts.'),
      },
      {
        id: 'intelligence',
        name: 'Field Service and Operations Intelligence',
        body: 'Watch first-time fix rate, technician utilization, and asset availability. Data 360 unifies ERP, CRM, and asset data so anyone can act without a data specialist.',
        image: shot(
          '2025/10/Field-Service-Intelligence-Work-Order-Dashboard.webp',
          'Field service intelligence dashboard for work orders and appointments.',
        ),
      },
      {
        id: 'capacity',
        name: 'Capacity Planning',
        body: 'Ask where the team is understaffed or overbooked, move resources, and forecast demand from history, including seasonality.',
        image: shot(
          '2025/10/Capacity-Planning-Image.webp',
          'Capacity planning dashboard with technician availability and forecasted demand.',
        ),
      },
    ],
  },
  {
    id: 'experience',
    title: 'Provide seamless customer experiences.',
    links: [
      {
        label: 'Learn more',
        href: 'https://www.salesforce.com/service/visual-remote-assistant/',
        external: true,
      },
    ],
    items: [
      {
        id: 'remote',
        name: 'Visual Remote Assistant',
        body: 'Real-time video lets an expert guide a customer on screen, which raises first-time fix rates and cuts truck rolls.',
      },
      {
        id: 'appointment',
        name: 'Appointment Assistant',
        body: 'Customers schedule themselves, get real-time updates, and stay informed about the on-site visit.',
        image: shot(
          '2023/12/products-features-pdpdplus-appointment-assistant.jpg',
          'Appointment details with arrival time options.',
        ),
      },
    ],
  },
];

export const fieldStories = [
  {
    id: 'axis',
    company: 'Axis Water Technologies',
    quote:
      'Our dream is to not do any more paperwork. Post-Work Summary with Dynamic Data Capture and Multi-Modal will get us there.',
    name: 'Aaron (AJ) Bagwell',
    role: 'Chief Technology Officer, Axis Water Technologies',
    image: {
      src: cdn('2025/04/axis-water-technologies-headshot.webp'),
      alt: 'Aaron (AJ) Bagwell, CTO at Axis Water.',
    },
    label: 'Read the case study',
    href: 'https://www.salesforce.com/form/service-cloud/valoir-roi-case-study-axis-water/',
    external: true,
  },
  {
    id: 'pella',
    company: 'Pella',
    quote:
      'Our ability to deliver proactive service rather than firefighting ensures customers and employees stay with Pella. AI-first field service makes our work faster, safer, and helps get installs right the first time.',
    name: 'Nick Mraz',
    role: 'Strategic National Installation Manager, Pella',
    image: {
      src: cdn('2023/06/customer-service-pella.webp'),
      alt: 'Nick Mraz, Strategic National Installation Manager',
    },
    label: 'Get the report',
    href: 'https://www.salesforce.com/form/service-cloud/valoir_roi_pella/',
    external: true,
  },
];

export const fieldCases = [
  {
    id: 'bouygues',
    title: 'Bouygues Telecom plans agentic field support for 10,000 technicians.',
    body: 'Field Service and Operations will give 10,000 technicians the context to arrive prepared, resolve issues faster, and complete more jobs per day.',
    image: {
      src: cdn('2026/05/customer-logo-bouygues.jpg'),
      alt: 'Bouygues logo',
    },
    label: 'See their story',
    href: 'https://www.salesforce.com/customer-stories/bouygues-telecom/agentic-field-service-operations/',
    external: true,
  },
  {
    id: 'tomra',
    title: 'See why TOMRA chose Salesforce to power their field operations.',
    body: 'TOMRA used AI-powered scheduling and optimization to improve technician response times by 20%.',
    image: {
      src: cdn('2025/04/tomra-customer-story-img-1200x675-1.jpg'),
      alt: 'TOMRA logo',
    },
    label: 'See their story',
    href: 'https://www.salesforce.com/blog/tomra-field-service-management/',
    external: true,
  },
  {
    id: 'cpi',
    title: 'Learn how CPI Security created more efficient operations through scheduling.',
    body: 'CPI Security uses Agentforce to streamline scheduling and reduce calls by 30%.',
    image: {
      src: cdn('2025/04/cpi-customer-story-img-1200x675-1.jpg'),
      alt: 'CPI logo',
    },
    label: 'See their story',
    href: 'https://www.salesforce.com/plus/experience/world_tour/series/best_of_agentforce_world_tour_washington_dc_2025/episode/episode-s1e27',
    external: true,
  },
];

export const fieldRelated = [
  {
    id: 'agentforce',
    name: 'Agentforce for Field Service and Operations',
    body: 'Empower teams with agentic AI in the flow of work to automate tasks and boost productivity.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/form/service-cloud/agentforce-for-field-service-demo/',
    external: true,
  },
  {
    id: 'assets',
    name: 'Asset Service Lifecycle Management',
    body: 'Maximize asset uptime and revenue by bringing customer and asset data together on one platform.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/service/field-service-management/asset-management/',
    external: true,
  },
  {
    id: 'appointment',
    name: 'Appointment Assistant',
    body: 'Empower customers with self-service to manage appointments and stay connected with technicians.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/form/service-cloud/appointment-assistant-real-time/',
    external: true,
  },
  {
    id: 'remote',
    name: 'Visual Remote Assistant',
    body: 'Improve first-time fix rates with real-time remote service and access to expert assistance.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/service/visual-remote-assistant/',
    external: true,
  },
  {
    id: 'service',
    name: 'Service Cloud',
    body: 'Drive productivity, reduce costs, and increase customer satisfaction at scale with Service Cloud.',
    label: 'Learn more',
    href: '/products/service',
  },
  {
    id: 'knowledge',
    name: 'Knowledge Management',
    body: 'Empower agents and customers to find the best answers and solve cases faster.',
    label: 'Learn more',
    href: '/preview/products/field-service/knowledge',
  },
  {
    id: 'incidents',
    name: 'Customer Service Incident Management',
    body: 'Resolve disruptions faster and deliver customer experiences with proven workflows.',
    label: 'Learn more',
    href: 'https://www.salesforce.com/service/customer-service-incident-management/',
    external: true,
  },
];

export const fieldCurrencies = [
  { id: 'USD', label: 'US Dollar (USD)' },
  { id: 'AUD', label: 'Australian Dollar (AUD)' },
  { id: 'GBP', label: 'British Pound (GBP)' },
  { id: 'EUR', label: 'Euro (EUR)' },
  { id: 'JPY', label: 'Japanese Yen (JPY)' },
  { id: 'SEK', label: 'Swedish Krona (SEK)' },
];

const contact = 'https://www.salesforce.com/form/service-cloud/contact-me/';
const contactMax = 'https://www.salesforce.com/form/service-cloud/agentforce-1-field-service-contact/';

export const fieldPlans = [
  {
    id: 'frontline',
    name: 'Frontline Workforce Management',
    body: 'Plan, schedule, manage, and empower any type of shift worker.',
    features: [
      'Moirai-powered Demand Forecasting',
      'Capacity Planning',
      'Shift Scheduling Agent',
      'Slack Frontline and Shift Management App',
    ],
    prices: {
      USD: '$30 USD/User/Month',
      AUD: 'AU$42 AUD/User/Month',
      GBP: '£24 GBP/User/Month',
      EUR: '30 € EUR/User/Month',
      JPY: '3,600 円 JPY/User/Month',
      SEK: '300 kr SEK/User/Month',
    },
    href: contact,
  },
  {
    id: 'dispatcher',
    name: 'Dispatcher',
    body: 'Intelligent Dispatch Console built directly in CRM.',
    features: [
      'AI-powered scheduling and route optimization',
      'Real-time visibility into field operations',
      'Intelligent job assignment and reallocation',
    ],
    prices: {
      USD: '$175 USD/User/Month',
      AUD: 'AU$245 AUD/User/Month',
      GBP: '£140 GBP/User/Month',
      EUR: '175 € EUR/User/Month',
      JPY: '21,000 円 JPY/User/Month',
      SEK: '1,750 kr SEK/User/Month',
    },
    href: contact,
  },
  {
    id: 'technician',
    name: 'Technician',
    body: 'Boost productivity with the #1 field service mobile app.',
    features: [
      'View and update work orders, even when offline',
      'Create quotes and collect payment in the field',
      'Build custom, scalable mobile experiences',
    ],
    prices: {
      USD: '$175 USD/User/Month',
      AUD: 'AU$245 AUD/User/Month',
      GBP: '£140 GBP/User/Month',
      EUR: '175 € EUR/User/Month',
      JPY: '21,000 円 JPY/User/Month',
      SEK: '1,750 kr SEK/User/Month',
    },
    href: contact,
  },
  {
    id: 'contractor',
    name: 'Contractor Plus',
    body: 'Empower contractors to serve and generate revenue.',
    features: [
      'Secure contractor portal and mobile app access',
      'Cross-sell and upsell for revenue generation',
      'Track and monitor performance',
    ],
    prices: {
      USD: '$80 user/month or $32/login',
      AUD: 'AU$112 user/month or AU$47/login',
      GBP: '£64 user/month or £28/login',
      EUR: '80€ user/month or 32€/login',
      JPY: '¥9,600 user/month or ¥4,160/login',
      SEK: '800kr user/month or 320kr/login',
    },
    billed: false,
    href: contact,
  },
  {
    id: 'core',
    name: 'Field Service+ Core',
    body: 'Combine Dispatcher, Technician, Service Cloud, and Sales Cloud.',
    features: [
      'Complete selling and service solution',
      'Slack Business+ with Slackbot',
      'Everything in Dispatcher and Technician',
    ],
    prices: {
      USD: '$250 USD/User/Month',
      AUD: 'AU$350 AUD/User/Month',
      GBP: '£200 GBP/User/Month',
      EUR: '250 € EUR/User/Month',
      JPY: '30,000 円 JPY/User/Month',
      SEK: '2,500 kr SEK/User/Month',
    },
    href: contact,
  },
  {
    id: 'advanced',
    name: 'Field Service+ Advanced',
    body: 'The CRM for field service with AI-powered channels, protected data, and smarter customer insights.',
    features: [
      'Everything in Field Service+ Core',
      'Field Service Intelligence and Customer Signals Intelligence',
      'Data Detect and Security Center',
    ],
    prices: {
      USD: '$450 USD/User/Month',
      AUD: 'AU$630 AUD/User/Month',
      GBP: '£360 GBP/User/Month',
      EUR: '450 € EUR/User/Month',
      JPY: '54,000 円 JPY/User/Month',
      SEK: '4,500 kr SEK/User/Month',
    },
    href: contact,
  },
  {
    id: 'max',
    name: 'Field Service Max',
    body: 'The complete field service solution with built-in AI and unified data.',
    features: [
      'Everything in Field Service+ Advanced, plus the full AI suite',
      'Agentforce for Field Service, Agentforce for Service, and Agentforce Coworker (unmetered)',
      'Visual Remote Assistant, and Slack Enterprise+ with Slackbot',
      'Asset Service Lifecycle Management and Connected Assets',
      'Contact Center digital channels and quality management',
      '2.75M Flex Credits per org per year',
    ],
    prices: {
      USD: '$650 USD/User/Month',
      AUD: 'AU$910 AUD/User/Month',
      GBP: '£520 GBP/User/Month',
      EUR: '650 € EUR/User/Month',
      JPY: '78,000 円 JPY/User/Month',
      SEK: '6,500 kr SEK/User/Month',
    },
    href: contactMax,
  },
];

export const fieldPricingLink = {
  label: 'View detailed pricing',
  href: 'https://www.salesforce.com/service/field-service-management/pricing/',
  external: true,
};

export const fieldPartners = {
  title: 'Get the most out of field service with thousands of partner apps and experts.',
  body: 'From support and expert guidance to partners on AgentExchange, the success ecosystem helps unlock the investment.',
  label: 'Learn more',
  href: 'https://www.salesforce.com/services/',
  external: true,
  logos: [
    { name: 'Bolt', src: cdn('2024/01/logo-bolt-data.png') },
    { name: 'Deloitte', src: cdn('2023/04/logowall-sales-deloitte-logo.png') },
    { name: 'Prontoforms', src: cdn('2023/05/prontoforms.png') },
    { name: 'SightCall', src: cdn('2023/05/sightcall-1.png') },
    { name: 'Youreka', src: cdn('2023/05/youreka.png') },
  ],
};

export const fieldCommunity = {
  title: 'Join the Serviceblazer Community.',
  body: 'Learn, connect, and grow with fellow service and field service professionals. Network and get answers in real time.',
  label: 'Join on Slack',
  href: 'https://join.serviceblazer.com/',
  external: true,
};

export const fieldLearning = [
  {
    id: 'basics',
    title: 'Field Service Basics',
    href: 'https://trailhead.salesforce.com/content/learn/modules/field_service_basics',
  },
  {
    id: 'dispatcher',
    title: 'Field Service Dispatcher Console for Dispatchers',
    href: 'https://trailhead.salesforce.com/content/learn/modules/field-service-dispatcher-console-for-dispatchers',
  },
  {
    id: 'mobile',
    title: 'Field Service Mobile',
    href: 'https://trailhead.salesforce.com/content/learn/modules/field-service-mobile',
  },
];

export const fieldResources = [
  {
    id: 'report',
    eyebrow: 'Report',
    title: 'See how to turn your field operations into a revenue generator',
    label: 'Get the State of Field Service Report',
    href: 'https://www.salesforce.com/service/resources/state-of-field-service/',
    image: cdn('2026/07/svc-state-of-fs-og-1200x675-1.jpg'),
    external: true,
  },
  {
    id: 'study',
    eyebrow: 'Study',
    title: 'Learn how Field Service and Operations customers saw a 195% ROI.',
    label: 'Get the study',
    href: 'https://www.salesforce.com/service/resources/forrester-tei-report-field-service/',
    image: cdn('2026/01/svc-forrester-tei-report-og-img-1200x675-1.jpg'),
    external: true,
  },
  {
    id: 'guide',
    eyebrow: 'Guide',
    title: 'See the top challenges of mobile workers — and how AI agents can help.',
    label: 'Get the guide',
    href: 'https://www.salesforce.com/form/service-cloud/mobile-worker-research-guide/',
    image: cdn('2025/09/SVC_Field-Field-Service-Mobile-Worker-Research-Guide_Promo_OG-Image_1200x675.jpg'),
    external: true,
  },
  {
    id: 'paper',
    eyebrow: 'White Paper',
    title: 'Drive efficient field service with Salesforce’s scheduling and optimization engine.',
    label: 'Get the white paper',
    href: 'https://www.salesforce.com/form/service-cloud/achieve-operational-excellence-with-scheduling-and-optimization/',
    image: cdn('2025/04/SVC_Field-Service-Scheduling-and-Optimization-Whitepaper_Promo_OG-Image_1440x810.jpg'),
    external: true,
  },
];

export const fieldNextSteps = [
  {
    id: 'trial',
    title: 'Start your trial.',
    body: 'Try Service Cloud free for 30 days. No credit card and no installation.',
    label: 'Try for free',
    href: 'https://www.salesforce.com/form/signup/freetrial-service-ee/',
    external: true,
  },
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out.',
    label: 'Request a call',
    href: contact,
    external: true,
  },
  {
    id: 'newsletter',
    title: 'Stay up to date.',
    body: 'Get the latest research, industry insights, and product news.',
    label: 'Sign up for newsletter',
    href: 'https://www.salesforce.com/form/other/role-based-newsletter/',
    external: true,
  },
];

export const fieldFaq = [
  {
    id: 'software',
    question: 'What is field service management software?',
    answer:
      'It gets the right workers to the right place at the right time, with the tools and data to complete the on-site steps.',
  },
  {
    id: 'product',
    question: 'What is Field Service and Operations?',
    answer:
      'It is an AI-powered platform for frontline work, from repairs and inspections to on-site services. Customer, asset, and operational data sit with scheduling, dispatch, mobile tools, and automation.',
  },
  {
    id: 'need',
    question: 'Why does my business need field service management software?',
    answer:
      'It makes on-site work more productive. CRM, data, and AI streamline the process, improve communication, and support loyalty.',
  },
  {
    id: 'features',
    question: 'What features should field service management software have?',
    answer:
      'Real-time scheduling and dispatch, an offline mobile app, inventory so the right parts are on the truck, customer updates, and reporting.',
  },
  {
    id: 'automation',
    question: 'What is field service automation?',
    answer:
      'Software that streamlines on-site work, including scheduling, dispatching, and the tasks a technician completes.',
  },
  {
    id: 'ai',
    question: 'How does AI improve field service management software?',
    answer:
      'AI schedules workers, predicts equipment failures, guides diagnosis on site, and supports proactive maintenance.',
  },
  {
    id: 'wfm',
    question: 'What is workforce management?',
    answer:
      'It is how a service organization lines up the right people, skills, and resources for requests, efficiently and at a sustainable cost.',
  },
  {
    id: 'mobile-workforce',
    question: 'What is a mobile workforce?',
    answer: 'Employees and contractors who do the work away from a traditional office.',
  },
  {
    id: 'dispatch',
    question: 'What is dispatch management?',
    answer:
      'Scheduling, planning, and tracking resources so field work — repairs, installs, maintenance, and emergency response — arrives on time.',
  },
  {
    id: 'routes',
    question: 'What is Route Optimization?',
    answer:
      'Planning the fastest, most cost-effective path between appointments so mobile workers spend less time driving.',
  },
  {
    id: 'work-orders',
    question: 'What is work order management?',
    answer: 'Organizing a maintenance or field task from the request through completion.',
  },
  {
    id: 'benefits',
    question: 'What are the key benefits of implementing field service management software?',
    answer:
      'Clear assignments, the right information on site, fewer manual tasks, and visibility for the people who run the operation.',
  },
  {
    id: 'satisfaction',
    question: 'How does field service management software improve customer satisfaction?',
    answer: 'Workers arrive prepared and on time. Issues get resolved faster, and more of them are fixed on the first visit.',
  },
  {
    id: 'customize',
    question: 'Can field service management software be customized for specific industry needs?',
    answer:
      'Yes. Workflows, compliance, and role-specific processes can be set up on one platform for the way an industry works.',
  },
  {
    id: 'industries',
    question: 'What industries use field service management software?',
    answer:
      'Telecommunications, utilities and energy, manufacturing, and healthcare are among the industries that dispatch crews and track field work with it.',
  },
  {
    id: 'cost',
    question: 'How much does field service management software cost?',
    answer:
      'Editions cover dispatchers, technicians, and contractors. The prices on this page are the public USD, AUD, GBP, EUR, JPY, and SEK amounts, billed annually.',
  },
  {
    id: 'roi',
    question: 'What is the ROI of field service management software?',
    answer:
      'An independent Forrester study reported that organizations using Field Service and Operations saw a 195% ROI, with gains from routing, scheduling, and less manual work.',
  },
  {
    id: 'scale',
    question: 'What are some key considerations for choosing a scalable field service management solution?',
    answer:
      'Look for software that can grow with volume and geography, connect to the systems you already run, and stay usable as the work changes.',
  },
  {
    id: 'integrations',
    question: 'What integrations are crucial for a comprehensive field service management solution?',
    answer: 'Customer data, scheduling, inventory, billing, and support. Those connections give the crew context and let leaders coordinate across teams.',
  },
  {
    id: 'implement',
    question: 'How do you implement field service management software?',
    answer:
      'Define the service goals, map the current workflow, pick a platform that connects to CRM and billing, pilot with a small team, then roll out from that feedback.',
  },
];
