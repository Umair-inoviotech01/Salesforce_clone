// Pre-built answers for Piper so the assistant stays useful even when the
// OpenAI API is not configured. Answers are matched locally in the browser.

const SUGGESTIONS = [
  'What is Agentforce?',
  'How much does Salesforce cost?',
  'Start a free trial',
  'Talk to sales',
];

const INTENTS = [
  {
    id: 'agentforce-pricing',
    patterns: [
      [/agentforce/, 2],
      [/price|pricing|cost|how much|budget|per user|credit/, 2],
    ],
    answer:
      'Agentforce pricing is flexible. The Agentforce 1 Edition bundles autonomous agents with Data 360, Slack, and Premier Support starting at $550/user/month, and usage-based Flex Credit options are available for teams that want to scale gradually. You can see the editions at /pricing/plans/agentforce or estimate credit usage with the calculator at /pricing/calculator. How many users and conversations are you planning for?',
  },
  {
    id: 'starter-pricing',
    patterns: [
      [/starter|pro suite|small business|small team|startup/, 2],
      [/price|pricing|cost|how much|budget|per user|month/, 2],
    ],
    answer:
      'For small teams, Starter Suite starts at $25/user/month and includes sales, service, and marketing essentials with guided onboarding. Pro Suite adds deeper automation and customization for growing teams - compare both at /small-business/starter and /small-business/pro, or see every edition at /pricing. Would you like help picking between Starter and Pro?',
  },
  {
    id: 'enterprise-pricing',
    patterns: [
      [/enterprise|unlimited|agentforce 1|max edition/, 2],
      [/price|pricing|cost|how much|budget|per user|edition/, 2],
    ],
    answer:
      'For individual clouds, Enterprise Edition starts at $165/user/month and Agentforce 1 Edition at $550/user/month, which adds autonomous agents, Data 360, Slack, and Premier Support. Industry editions run from roughly $300 to $650/user/month depending on the tier. You can compare exact editions and currencies at /pricing, or have a specialist build a quote at /contact.',
  },
  {
    id: 'pricing',
    patterns: [
      [/price|pricing|cost|how much|budget|subscription|license|per user|per month|fee|quote/, 3],
    ],
    answer:
      'Salesforce pricing depends on the products and edition you choose. Starter Suite starts at $25/user/month, product plans like Enterprise Edition from $165/user/month, and Agentforce 1 Edition from $550/user/month; industry editions range from about $300 to $650/user/month. Browse every tier at /pricing, estimate consumption at /pricing/calculator, or request a tailored quote at /contact. What team size and use case should I factor in?',
  },
  {
    id: 'free-trial',
    patterns: [
      [/free trial|trial|try (it|salesforce|for free)|free|demo|sandbox|test drive|get started|sign ?up/, 3],
    ],
    answer:
      'You can start a Starter Suite trial in minutes at /get-started - no credit card required. If you want the full Sales Enterprise experience, request the 30-day trial at /free-trial/sales. Both include guided onboarding, and a specialist can help you plan the rollout at /contact. Which team would be trying it first?',
  },
  {
    id: 'agentforce',
    patterns: [
      [/agentforce|ai agent|autonomous agent|agent builder|agentexchange|agent force|digital labor/, 4],
      [/\bai\b|einstein|artificial intelligence|agentic/, 1],
    ],
    answer:
      'Agentforce is Salesforce\'s platform for building and running autonomous AI agents that take action across sales, service, marketing, and commerce. Agents reason over trusted Data 360 context, follow your business rules, and hand off to humans when needed - with the Einstein Trust Layer for guardrails, testing, and zero data retention. Explore how it works at /products/agentforce or compare editions at /pricing/plans/agentforce. What workflow would you like an agent to handle?',
  },
  {
    id: 'data-360',
    patterns: [
      [/data 360|data cloud|customer 360|zero copy|unify (my |our )?data|cdp|data lake|harmoniz/, 4],
    ],
    answer:
      'Data 360 (formerly Data Cloud) unifies customer data from CRM, ERP, web, and warehouse sources into one real-time profile, then makes that trusted context available to every app and AI agent. It supports zero-copy federation, identity resolution, and built-in governance so teams can personalize without duplicating data. Learn more at /products/data or see pricing at /pricing/plans/data-360. Which systems would you need to connect first?',
  },
  {
    id: 'sales-cloud',
    patterns: [
      [/sales cloud|salesforce sales|pipeline|opportunit|forecast|quota|lead management|deal/, 3],
      [/^sales$|sales (team|rep|process|software|crm|cycle)/, 2],
    ],
    answer:
      'Sales Cloud brings leads, contacts, opportunities, forecasting, and pipeline management into one place, with Einstein and Agentforce helping reps prioritize the right accounts and automate follow-ups. Teams can start with Starter Suite and scale to Enterprise or Agentforce 1 as their process grows. See the full product tour at /products/sales or pricing at /pricing/plans/sales. How many sellers would you be onboarding?',
  },
  {
    id: 'service-cloud',
    patterns: [
      [/service cloud|customer service|case management|help ?desk|contact center|support agent|ticket/, 3],
    ],
    answer:
      'Service Cloud connects email, chat, phone, messaging, and self-service into one console so agents see full customer context and resolve cases faster. It also supports AI-powered case summaries, routing, and Agentforce service agents that handle routine requests end to end. Explore it at /products/service or compare editions at /pricing/plans/service. What channels does your support team use today?',
  },
  {
    id: 'field-service',
    patterns: [
      [/field service|technician|dispatch|work order|mobile worker|scheduling/, 3],
    ],
    answer:
      'Field Service helps you schedule the right technician, route them efficiently, and equip them with mobile work orders, checklists, and asset history - even offline. Dispatchers get real-time visibility, and AI can optimize scheduling and predict maintenance needs. Learn more at /products/field-service or talk through your operation at /contact. How large is your field team?',
  },
  {
    id: 'marketing-cloud',
    patterns: [
      [/marketing cloud|email marketing|campaign|journey|personaliz|audience|segmentation|advertising/, 3],
    ],
    answer:
      'Marketing Cloud helps you build segments, run multi-step journeys, personalize email and mobile messages, and measure engagement across channels. It connects to the same customer data as Sales and Service, so campaigns reflect real-time behavior instead of stale lists. See it at /products/marketing or pricing at /pricing/plans/marketing. Are you focused more on acquisition, retention, or both?',
  },
  {
    id: 'commerce-cloud',
    patterns: [
      [/commerce|e-?commerce|storefront|b2b commerce|checkout|shopping cart|online store/, 3],
    ],
    answer:
      'Commerce Cloud powers B2C and B2B storefronts, catalogs, pricing, checkout, and order management - connected to the same CRM data as your sales and service teams. That means personalized offers and consistent service across digital and in-store channels. Explore it at /products/commerce or see pricing at /pricing/plans/commerce. Are you selling direct-to-consumer, B2B, or both?',
  },
  {
    id: 'analytics',
    patterns: [
      [/tableau|analytics|dashboard|reports?|business intelligence|\bbi\b|insight|visuali[sz]/, 3],
    ],
    answer:
      'Tableau and Salesforce Analytics turn CRM and external data into dashboards and governed reports that business users can explore without waiting on IT. You can blend Data 360 profiles with warehouse data, embed insights in Salesforce, and share them securely with Slack. Learn more at /products/analytics or see pricing at /pricing/plans/analytics. What decisions are you trying to make with the data?',
  },
  {
    id: 'slack',
    patterns: [
      [/slack|collaboration|team chat|workspace/, 3],
    ],
    answer:
      'Slack connects your people, apps, and workflows in shared channels, with Salesforce records and alerts available right where teams already work. You can automate approvals, escalate cases, and bring Agentforce into conversations. Explore it at /products/slack or add it to a bundle - Slack is included in Agentforce 1 Edition. How is your team collaborating today?',
  },
  {
    id: 'mulesoft',
    patterns: [
      [/mulesoft|integrat|integration|api management|\bapi\b|middleware|erp|sap|connect (my|our|it)/, 3],
    ],
    answer:
      'MuleSoft connects Salesforce to ERP, legacy systems, databases, and third-party APIs with prebuilt connectors and centralized API management. It also feeds clean, governed data into Data 360 and Agentforce so agents act on complete context. Learn more at /products/platform/mulesoft or see pricing at /pricing/plans/mulesoft. Which system would you need to connect first?',
  },
  {
    id: 'platform',
    patterns: [
      [/platform|app dev|custom app|low-?code|no-?code|apex|developer|heroku|build (an )?app|automation|flow builder|workflow|approval/, 2],
    ],
    answer:
      'The Salesforce Platform gives you low-code tools like Flow and App Builder plus pro-code options such as Apex, Lightning Web Components, and Heroku when you need them. Teams use it to automate approvals, build internal apps, and extend CRM with custom objects and integrations. Explore it at /products/platform or start building with a free trial at /get-started. What process would you like to automate?',
  },
  {
    id: 'security',
    patterns: [
      [/security|secure|compliance|gdpr|hipaa|soc ?2|iso 27001|privacy|trust|data protection|governance/, 3],
    ],
    answer:
      'Salesforce runs on a trusted, audited platform with encryption, role-based access, field-level security, monitoring, and regional data residency options. Compliance details, certifications, and live service status are published at /company/trust, and the Einstein Trust Layer adds zero data retention and toxicity scoring for AI. Is a specific standard or regulation driving your review?',
  },
  {
    id: 'industries',
    patterns: [
      [/industr|manufactur|healthcare|life sciences|financial services|banking|retail|education|nonprofit|automotive|government|public sector|energy|utilit|communications|media|travel|hospitality|construction|consumer goods|technology/, 2],
    ],
    answer:
      'Salesforce has industry-specific data models, workflows, and AI agents for manufacturing, healthcare, financial services, retail, education, nonprofit, automotive, public sector, energy, communications, media, travel, consumer goods, and more. Each comes with tailored objects and prebuilt processes so you do not start from a blank CRM. Browse them at /industries or tell me your industry and I will point you to the right page.',
  },
  {
    id: 'customer-stories',
    patterns: [
      [/customer stor|success stor|case stud|testimonial|reference|who uses|examples?|proof|results/, 3],
    ],
    answer:
      'You can explore 24+ verified customer stories at /customer-stories and filter them by product, industry, business size, or topic. They cover results with Agentforce, Data 360, Sales, Service, Marketing, Slack, and Tableau across companies like Wiley, FedEx, Pandora, Genpact, and Indigo. Is there a particular industry or product you would like examples for?',
  },
  {
    id: 'events',
    patterns: [
      [/event|dreamforce|connections|world tour|webinar|conference|tdx|summit|meetup/, 3],
    ],
    answer:
      'There are 17+ featured events at /events, including Dreamforce, Connections, Agentforce World Tours, and on-demand Salesforce+ sessions. You can filter by location, product, or format and register directly from each event page. Are you looking for an in-person event or an on-demand session?',
  },
  {
    id: 'support',
    patterns: [
      [/support|customer success|success plan|ticket|issue|troubleshoot|help ?desk|premier|training for my team/, 2],
    ],
    answer:
      'Existing customers can get product help, open cases, and explore Success Plans at /support, while /customer-success explains the advisory and support tiers. For a direct conversation, call 1800-420-7332 or request a callback at /contact. Are you an existing customer or evaluating Salesforce?',
  },
  {
    id: 'contact',
    patterns: [
      [/contact|sales rep|sales specialist|talk to (someone|sales|a human)|speak (to|with)|call|phone|callback|meeting|book a demo|request a demo/, 4],
    ],
    answer:
      'You can reach the team at /contact to request a callback, book a demo, or get a tailored quote. If you prefer to talk now, call 1800-420-7332 during business hours. Tell me a little about your use case and I can point you to the right specialist.',
  },
  {
    id: 'login',
    patterns: [
      [/log ?in|sign ?in|password|forgot|account access|can'?t access|locked out|my account/, 3],
    ],
    answer:
      'Go to /login and enter your email and password - the same credentials you used at signup. If you do not have an account yet, create one free at /signup; if your password is not working, use "Forgot Your Password?" on the login page or contact support at /support. Are you trying to access Trailblazer, Marketing Cloud, or a custom domain?',
  },
  {
    id: 'implementation',
    patterns: [
      [/implement|migrat|switch|hubspot|zoho|dynamics|sap crm|onboard|setup|set up|rollout|partner|consult/, 2],
    ],
    answer:
      'A typical rollout starts with a free trial and a short discovery workshop, then data migration, configuration, testing, and training. Salesforce implementation partners at /partners can accelerate larger projects, and Trailhead guides at /learning/resources help your team ramp up. Are you migrating from another CRM or starting fresh?',
  },
  {
    id: 'value',
    patterns: [
      [/roi|value|worth|benefit|why salesforce|productivity|growth|save (time|money)|efficien|results/, 2],
    ],
    answer:
      'Teams usually see value in three places: one shared customer view instead of disconnected tools, automation that removes manual follow-up, and AI agents that handle repetitive work so people focus on higher-value conversations. The customer stories at /customer-stories show measured outcomes by industry, and /pricing helps size the investment. What outcome matters most to your team?',
  },
  {
    id: 'nonprofit',
    patterns: [
      [/nonprofit|non-profit|ngo|charity|foundation|education institution|university|school/, 2],
    ],
    answer:
      'Salesforce supports nonprofits and educational institutions with tailored data models for fundraising, programs, student engagement, and community outcomes. Explore /industries/nonprofit or /industries/education, and the team at /contact can confirm eligibility and current program pricing. Which programs would you be supporting?',
  },
  {
    id: 'learning',
    patterns: [
      [/learn|training|certif|trailhead|course|career|job|skill|resource/, 2],
    ],
    answer:
      'You can build skills with guided trails, modules, and certification prep at /learning/resources, and Trailhead connects you to hands-on projects in a free developer org. Teams often pair training with a free trial at /get-started so people learn on real workflows. Are you learning for a current role or hiring for Salesforce skills?',
  },
  {
    id: 'company',
    patterns: [
      [/what (is|does) salesforce|about salesforce|salesforce company|our story|who (is|are) salesforce|mission/, 3],
    ],
    answer:
      'Salesforce is the #1 Agentic CRM, bringing sales, service, marketing, commerce, data, and AI together on one trusted platform. The company story, values, and leadership are at /company/our-story, and the full product catalog is at /products. What would you like to explore first?',
  },
  {
    id: 'spring-release',
    patterns: [
      [/release|new feature|what'?s new|roadmap|update|winter|spring|summer/, 2],
    ],
    answer:
      'New product capabilities and release highlights are covered in the product pages at /products and in on-demand sessions at /events. If you are an existing customer, release notes and enablement are also available through /support. Which product are you interested in?',
  },
  {
    id: 'email-sync',
    patterns: [
      [/gmail|outlook|microsoft 365|google workspace|calendar sync|email sync|inbox/, 3],
    ],
    answer:
      'Salesforce integrates with Gmail, Outlook, and Microsoft 365 so reps can log emails, sync calendars, and see customer context without leaving their inbox. Those integrations are included in most Sales Cloud editions and connect cleanly to Data 360 for a unified profile. Details are on /products/sales - would you like help setting it up?',
  },
  {
    id: 'competitors',
    patterns: [
      [/hubspot|zoho|dynamics|pipedrive|freshsales|sap crm|versus|\bvs\b|compare|alternative/, 3],
    ],
    answer:
      'Salesforce differentiates with one connected platform: CRM apps share the same data model, Data 360 unifies external data, and Agentforce adds autonomous AI on top. That reduces the integration and governance work that grows when teams stitch multiple point tools together. You can compare editions at /pricing or have a specialist map your current stack at /contact. Which tools are you using today?',
  },
  {
    id: 'thanks',
    patterns: [
      [/thank|thanks|thx|appreciate|great|awesome|perfect/, 1],
    ],
    answer:
      'Happy to help! If you want a deeper walkthrough, the team at /contact can tailor a demo to your workflow, or you can start exploring with a free trial at /get-started.',
  },
  {
    id: 'identity',
    patterns: [
      [/who are you|what are you|are you (a )?(human|real|bot|ai)|what can you do|help me|your name/, 3],
    ],
    answer:
      'I am Piper, an AI SDR agent for Salesforce. I can explain products, compare editions and pricing, share customer stories, help you start a trial, and connect you with a specialist. Ask me anything about Agentforce, Data 360, Sales, Service, Marketing, Commerce, Slack, Tableau, or MuleSoft.',
  },
];

const PAGE_ANSWERS = {
  '/products/agentforce':
    'This is the Agentforce page - Salesforce\'s platform for autonomous AI agents that reason over trusted data and take action across the CRM. You can see how agents are built, tested, and governed, or compare editions at /pricing/plans/agentforce. Would you like a quick explanation of the Agentforce 1 Edition?',
  '/products/data':
    'This is Data 360, the layer that unifies customer data into real-time profiles for every Salesforce app and AI agent. It supports zero-copy integration, identity resolution, and governance. Are you evaluating it for personalization, analytics, or agent context?',
  '/pricing':
    'This page compares Salesforce editions by role and industry. Starter Suite starts at $25/user/month, Enterprise Edition from $165/user/month, and Agentforce 1 Edition from $550/user/month. Tell me your team size and I can suggest where to start.',
  '/customer-stories':
    'These are verified customer stories with filters for product, industry, business size, and topic. They are a good way to see measurable outcomes before a demo. Is there an industry or product you would like examples for?',
  '/events':
    'This page lists upcoming Salesforce events, including Dreamforce, Connections, World Tours, and on-demand sessions. You can register directly from any event card. Are you looking for in-person or on-demand?',
  '/get-started':
    'This is the Starter Suite free-trial signup - no credit card required. You will get guided onboarding and can invite your team once inside. If you need the full Sales Enterprise trial instead, visit /free-trial/sales.',
  '/contact':
    'You are on the contact page - share your details and the right specialist will follow up, or call 1800-420-7332. A short note about your team size and use case helps route you faster.',
};

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function scoreIntent(intent, question) {
  let score = 0;
  for (const [pattern, weight] of intent.patterns) {
    if (pattern.test(question)) score += weight;
  }
  return score;
}

export function buildPiperAnswer(text, { pagePath = '/' } = {}) {
  const question = normalize(text);
  if (!question) {
    return 'Ask me about Agentforce, Data 360, pricing, free trials, customer stories, or events - I will point you to the right page and next step.';
  }

  if (/^(hi|hello|hey|hiya|yo|good (morning|afternoon|evening))[!. ]*$/.test(question)) {
    return 'Hi! I am Piper, your Salesforce AI SDR. I can help with products like Agentforce, Data 360, Sales, Service, and Marketing, plus pricing, free trials, customer stories, and events. What are you hoping to improve first?';
  }

  let best = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const score = scoreIntent(intent, question);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }

  if (best && bestScore >= 1) return best.answer;

  const pageKey = Object.keys(PAGE_ANSWERS).find(
    (key) => pagePath === key || pagePath.startsWith(`${key}/`),
  );
  if (pageKey) return PAGE_ANSWERS[pageKey];

  return (
    'I can help with Salesforce products, pricing, free trials, integrations, customer stories, and events. ' +
    'For a tailored recommendation, tell me your team size and the workflow you want to improve - or start a free trial at /get-started and connect with a specialist at /contact.'
  );
}

export { SUGGESTIONS as PIPER_SUGGESTIONS };
